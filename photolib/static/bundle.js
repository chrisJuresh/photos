var il = Array.isArray, _f = Array.prototype.indexOf, Yo = Array.prototype.includes, cl = Array.from, bf = Object.defineProperty, zr = Object.getOwnPropertyDescriptor, yf = Object.getOwnPropertyDescriptors, Eu = Object.prototype, xf = Array.prototype, _i = Object.getPrototypeOf, Zi = Object.isExtensible;
function Ss(n) {
  return typeof n == "function";
}
const Zt = () => {
};
function kf(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function Tu() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function bi(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function cs(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Kn = 2, Cs = 4, ul = 8, Au = 1 << 24, Oa = 16, Ca = 32, _r = 64, Wl = 128, La = 512, Dn = 1024, jn = 2048, Ua = 4096, ca = 8192, xa = 16384, ps = 32768, Yl = 1 << 25, br = 65536, Ko = 1 << 17, Sf = 1 << 18, qs = 1 << 19, Mf = 1 << 20, Qa = 1 << 25, vs = 65536, Go = 1 << 21, Rs = 1 << 22, Or = 1 << 23, Lr = Symbol("$state"), Ru = Symbol("legacy props"), Ef = Symbol(""), Pu = Symbol("attributes"), Kl = Symbol("class"), Gl = Symbol("style"), Xl = Symbol("text"), Do = Symbol("form reset"), _o = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Tf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function zu(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Af() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Rf(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Pf(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function zf() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Of(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Lf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Cf(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Nf() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function If() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Df() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function jf() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Ff = 1, Bf = 2, Ou = 4, Hf = 8, qf = 16, Uf = 1, Wf = 4, Yf = 8, Kf = 16, Gf = 1, Xf = 2, Vf = 4, Lu = 1, Jf = 2, In = Symbol("uninitialized"), Zf = "http://www.w3.org/1999/xhtml";
function Qf() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function $f() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function ev() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Cu(n) {
  return n === this.v;
}
function tv(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Nu(n) {
  return !tv(n, this.v);
}
const nv = [];
function Qi(n, t = !1, a = !1) {
  return jo(n, /* @__PURE__ */ new Map(), "", nv, null, a);
}
function jo(n, t, a, r, s = null, o = !1) {
  if (typeof n == "object" && n !== null) {
    var l = t.get(n);
    if (l !== void 0) return l;
    if (n instanceof Map) return (
      /** @type {Snapshot<T>} */
      new Map(n)
    );
    if (n instanceof Set) return (
      /** @type {Snapshot<T>} */
      new Set(n)
    );
    if (il(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = jo(u, t, a, r, null, o));
      }
      return i;
    }
    if (_i(n) === Eu) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = jo(
          // @ts-expect-error
          n[d],
          t,
          a,
          r,
          null,
          o
        );
      return i;
    }
    if (n instanceof Date)
      return (
        /** @type {Snapshot<T>} */
        structuredClone(n)
      );
    if (typeof /** @type {T & { toJSON?: any } } */
    n.toJSON == "function" && !o)
      return jo(
        /** @type {T & { toJSON(): any } } */
        n.toJSON(),
        t,
        a,
        r,
        // Associate the instance with the toJSON clone
        n
      );
  }
  if (n instanceof EventTarget)
    return (
      /** @type {Snapshot<T>} */
      n
    );
  try {
    return (
      /** @type {Snapshot<T>} */
      structuredClone(n)
    );
  } catch {
    return (
      /** @type {Snapshot<T>} */
      n
    );
  }
}
let Jn = null;
function Ns(n) {
  Jn = n;
}
function It(n, t = !1, a) {
  Jn = {
    p: Jn,
    i: !1,
    c: null,
    e: null,
    s: n,
    x: null,
    r: (
      /** @type {Effect} */
      Gt
    ),
    l: null
  };
}
function Dt(n) {
  var t = (
    /** @type {ComponentContext} */
    Jn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      nd(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Jn = t.p, n ?? /** @type {T} */
  {};
}
function Iu() {
  return !0;
}
let ss = [];
function Du() {
  var n = ss;
  ss = [], kf(n);
}
function Ba(n) {
  if (ss.length === 0 && !co) {
    var t = ss;
    queueMicrotask(() => {
      t === ss && Du();
    });
  }
  ss.push(n);
}
function av() {
  for (; ss.length > 0; )
    Du();
}
function ju(n) {
  var t = Gt;
  if (t === null)
    return Qt.f |= Or, n;
  if ((t.f & ps) === 0 && (t.f & Cs) === 0)
    throw n;
  Pr(n, t);
}
function Pr(n, t) {
  if (!(t !== null && (t.f & xa) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Wl) !== 0) {
        if ((t.f & ps) === 0)
          throw n;
        try {
          t.b.error(n);
          return;
        } catch (a) {
          n = a;
        }
      }
      t = t.parent;
    }
    throw n;
  }
}
const rv = -7169;
function An(n, t) {
  n.f = n.f & rv | t;
}
function yi(n) {
  (n.f & La) !== 0 || n.deps === null ? An(n, Dn) : An(n, Ua);
}
function Fu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Kn) === 0 || (t.f & vs) === 0 || (t.f ^= vs, Fu(
        /** @type {Derived} */
        t.deps
      ));
}
function Bu(n, t, a) {
  (n.f & jn) !== 0 ? t.add(n) : (n.f & Ua) !== 0 && a.add(n), Fu(n.deps), An(n, Dn);
}
let Ao = !1;
function sv(n) {
  var t = Ao;
  try {
    return Ao = !1, [n(), Ao];
  } finally {
    Ao = t;
  }
}
function dl(n, t) {
  if (t) {
    const a = document.body;
    n.autofocus = !0, Ba(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let $i = !1;
function ov() {
  $i || ($i = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[Do]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function lv(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  xo(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function nr(n) {
  var t = Qt, a = Gt;
  Na(null), tr(null);
  try {
    return n();
  } finally {
    Na(t), tr(a);
  }
}
function Hu(n, t, a, r = a) {
  n.addEventListener(t, () => nr(a));
  const s = (
    /** @type {any} */
    n[Do]
  );
  s ? n[Do] = () => {
    s(), r(!0);
  } : n[Do] = () => r(!0), ov();
}
function qu(n) {
  let t = 0, a = hs(0), r;
  return () => {
    Ei() && (e(a), ko(() => (t === 0 && (r = wn(() => n(() => uo(a)))), t += 1, () => {
      Ba(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, uo(a));
      });
    })));
  };
}
var iv = br | qs;
function cv(n, t, a, r) {
  new uv(n, t, a, r);
}
class uv {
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
  #r;
  /** @type {Effect | null} */
  #o = null;
  /** @type {Effect | null} */
  #a = null;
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
  #w = qu(() => (this.#d = hs(this.#g), () => {
    this.#d = null;
  }));
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, a, r, s) {
    this.#e = t, this.#t = a, this.#l = (o) => {
      var l = (
        /** @type {Effect} */
        Gt
      );
      l.b = this, l.f |= Wl, r(o);
    }, this.parent = /** @type {Effect} */
    Gt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Ws(() => {
      this.#v();
    }, iv);
  }
  #m() {
    try {
      this.#o = Pa(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#_(t);
    Ba(s), a && (this.#i = Pa(() => {
      a(
        this.#e,
        () => t,
        () => r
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
    var a = !1, r = !1;
    const s = () => {
      if (a) {
        ev();
        return;
      }
      a = !0, r && jf(), this.#i !== null && ds(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Pr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Pa(() => t(this.#e)), Ba(() => {
      var a = this.#s = document.createDocumentFragment(), r = pr();
      a.append(r), this.#o = this.#h(() => Pa(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, ds(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#b(
        /** @type {Batch} */
        Kt
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Pa(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Ai(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Pa(() => a(this.#e));
      } else
        this.#b(
          /** @type {Batch} */
          Kt
        );
    } catch (a) {
      this.error(a);
    }
  }
  /**
   * @param {Batch} batch
   */
  #b(t) {
    this.is_pending = !1, t.transfer_effects(this.#f, this.#p);
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    Bu(t, this.#f, this.#p);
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
    var a = Gt, r = Qt, s = Jn;
    tr(this.#r), Na(this.#r), Ns(this.#r.ctx);
    try {
      return Cr.ensure(), t();
    } catch (o) {
      return ju(o), null;
    } finally {
      tr(a), Na(r), Ns(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #k(t, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#k(t, a);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#b(a), this.#a && ds(this.#a, () => {
      this.#a = null;
    }), this.#s && (this.#e.before(this.#s), this.#s = null));
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary,
   * and controls when the current `pending` snippet (if any) is removed.
   * Do not call from inside the class
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  update_pending_count(t, a) {
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Ba(() => {
      this.#u = !1, this.#d && Is(this.#d, this.#g);
    }));
  }
  get_effect_pending() {
    return this.#w(), e(
      /** @type {Source<number>} */
      this.#d
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (!this.#t.onerror && !this.#t.failed)
      throw t;
    Kt?.is_fork ? (this.#o && Kt.skip_effect(this.#o), this.#a && Kt.skip_effect(this.#a), this.#i && Kt.skip_effect(this.#i), Kt.oncommit(() => {
      this.#S(t);
    })) : this.#S(t);
  }
  /**
   * @param {unknown} error
   */
  #S(t) {
    this.#o && (ma(this.#o), this.#o = null), this.#a && (ma(this.#a), this.#a = null), this.#i && (ma(this.#i), this.#i = null);
    let a = this.#t.failed;
    const r = (s) => {
      const { reset: o, invoke_onerror: l } = this.#_(s);
      l(), a && (this.#i = this.#h(() => {
        try {
          return Pa(() => {
            var i = (
              /** @type {Effect} */
              Gt
            );
            i.b = this, i.f |= Wl, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return Pr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    Ba(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Pr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Pr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function dv(n, t, a, r) {
  const s = ho;
  var o = n.filter((w) => !w.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Gt
  ), c = fv(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((w) => w.promise)) : null;
  function d(w) {
    if ((i.f & xa) === 0) {
      c();
      try {
        r([...l, ...w]);
      } catch (k) {
        Pr(k, i);
      }
      Xo();
    }
  }
  var g = Uu();
  if (a.length === 0) {
    u.then(() => d([])).finally(g);
    return;
  }
  function h() {
    Promise.all(a.map((w) => /* @__PURE__ */ vv(w))).then(d).catch((w) => Pr(w, i)).finally(g);
  }
  u ? u.then(() => {
    c(), h(), Xo();
  }) : h();
}
function fv() {
  var n = (
    /** @type {Effect} */
    Gt
  ), t = Qt, a = Jn, r = (
    /** @type {Batch} */
    Kt
  );
  return function(o = !0) {
    tr(n), Na(t), Ns(a), o && (n.f & xa) === 0 && (r?.activate(), r?.apply());
  };
}
function Xo(n = !0) {
  tr(null), Na(null), Ns(null), n && Kt?.deactivate();
}
function Uu() {
  var n = (
    /** @type {Effect} */
    Gt
  ), t = n.b, a = (
    /** @type {Batch} */
    Kt
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function ho(n) {
  var t = Kn | jn;
  return Gt !== null && (Gt.f |= qs), {
    ctx: Jn,
    deps: null,
    effects: null,
    equals: Cu,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      In
    ),
    wv: 0,
    parent: Gt,
    ac: null
  };
}
const no = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function vv(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Gt
  );
  r === null && Af();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = hs(
    /** @type {V} */
    In
  ), l = !Qt, i = /* @__PURE__ */ new Set();
  return Av(() => {
    var c = (
      /** @type {Effect} */
      Gt
    ), u = Tu();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (w) => {
        w !== _o && u.reject(w);
      }).finally(Xo);
    } catch (w) {
      u.reject(w), Xo();
    }
    var d = (
      /** @type {Batch} */
      Kt
    );
    if (l) {
      if ((c.f & ps) !== 0)
        var g = Uu();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(no);
      else
        for (const w of i.values())
          w.reject(no);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (w, k = void 0) => {
      g?.(), i.delete(u), k !== no && (d.activate(), k ? (o.f |= Or, Is(o, k)) : ((o.f & Or) !== 0 && (o.f ^= Or), Is(o, w)), d.deactivate());
    };
    u.promise.then(h, (w) => h(null, w || "unknown"));
  }), xo(() => {
    for (const c of i)
      c.reject(no);
  }), new Promise((c) => {
    function u(d) {
      function g() {
        d === s ? c(o) : u(s);
      }
      d.then(g, g);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function q(n) {
  const t = /* @__PURE__ */ ho(n);
  return ld(t), t;
}
// @__NO_SIDE_EFFECTS__
function bo(n) {
  const t = /* @__PURE__ */ ho(n);
  return t.equals = Nu, t;
}
function hv(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      ma(
        /** @type {Effect} */
        t[a]
      );
  }
}
function xi(n) {
  var t, a = Gt, r = n.parent;
  if (!yr && r !== null && n.v !== In && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (xa | ca)) !== 0)
    return Qf(), n.v;
  tr(r);
  try {
    n.f &= ~vs, hv(n), t = dd(n);
  } finally {
    tr(a);
  }
  return t;
}
function Wu(n) {
  var t = xi(n);
  if (!n.equals(t) && (n.wv = cd(), (!Kt?.is_fork || n.deps === null) && (Kt !== null ? (Kt.capture(n, t, !0), Vl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    An(n, Dn);
    return;
  }
  yr || (Ha !== null ? (Ei() || Kt?.is_fork) && Ha.set(n, t) : yi(n));
}
function gv(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && nr(() => {
        t.ac.abort(_o), t.ac = null;
      }), t.fn !== null && (t.teardown = Zt), go(t, 0), Ti(t));
}
function Yu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Ds(t);
}
let bl = null, ws = null, Kt = null, Vl = null, Ha = null, Jl = null, co = !1, yl = !1, Ms = null, Fo = null;
var ec = 0;
let pv = 1;
class Cr {
  id = pv++;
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
  #r = /* @__PURE__ */ new Set();
  /**
   * The number of async effects that are currently in flight
   */
  #o = 0;
  /**
   * Async effects that are currently in flight, _not_ inside a pending boundary
   * @type {Map<Effect, number>}
   */
  #a = /* @__PURE__ */ new Map();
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
    ws === null ? bl = ws = this : (ws.#t = this, this.#n = ws), ws = this;
  }
  #w() {
    if (this.is_fork) return !0;
    for (const r of this.#a.keys()) {
      for (var t = r, a = !1; t.parent !== null; ) {
        if (this.#f.has(t)) {
          a = !0;
          break;
        }
        t = t.parent;
      }
      if (!a)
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
  unskip_effect(t, a = (r) => this.schedule(r)) {
    var r = this.#f.get(t);
    if (r) {
      this.#f.delete(t);
      for (var s of r.d)
        An(s, jn), a(s);
      for (s of r.m)
        An(s, Ua), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, ec++ > 1e3 && (this.#h(), wv());
    for (const c of this.#c)
      this.#u.delete(c), An(c, jn), this.schedule(c);
    for (const c of this.#u)
      An(c, Ua), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = Ms = [], r = [], s = Fo = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Xu(c), this.#w() || this.discard(), u;
      }
    if (Kt = null, s.length > 0) {
      var o = Cr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Ms = null, Fo = null, this.#w()) {
      this.#v(r), this.#v(a);
      for (const [c, u] of this.#f)
        Gu(c, u);
      s.length > 0 && /** @type {unknown} */
      Kt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#v(r), this.#v(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Vl = this, tc(r), tc(a), Vl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Kt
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
  #y(t, a, r) {
    t.f ^= Dn;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Ca | _r)) !== 0, i = l && (o & Dn) !== 0, c = i || (o & ca) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Dn : (o & Cs) !== 0 ? a.push(s) : So(s) && ((o & Oa) !== 0 && this.#u.add(s), Ds(s));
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
        for (const [a, [, r]] of this.current)
          if (t.current.has(a) && !r)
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
    for (const [r, s] of t.current)
      !this.previous.has(r) && t.previous.has(r) && this.previous.set(r, t.previous.get(r)), this.current.set(r, s);
    for (const [r, s] of t.async_deriveds) {
      const o = this.async_deriveds.get(r);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const a = (r) => {
      var s = r.reactions;
      if (s !== null && !((r.f & Kn) !== 0 && (r.f & (jn | Ua)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Kn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Rs | Oa) && !this.async_deriveds.has(l) && (this.#u.delete(l), An(l, jn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#h(), Kt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var a = 0; a < t.length; a += 1)
      Bu(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== In && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Or) === 0 && (this.current.set(t, [a, r]), Ha?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Kt = this;
  }
  deactivate() {
    Kt = null, Ha = null;
  }
  flush() {
    try {
      yl = !0, Kt = this, this.#m();
    } finally {
      ec = 0, Jl = null, Ms = null, Fo = null, yl = !1, Kt = null, Ha = null, us.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(no);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #b() {
    for (let g = bl; g !== null; g = g.#t) {
      var t = g.id < this.id, a = [];
      for (const [h, [w, k]] of this.current) {
        if (g.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            g.current.get(h)[0]
          );
          if (t && w !== r)
            g.current.set(h, [w, k]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, w] of this.async_deriveds) {
          const k = g.async_deriveds.get(h);
          k && w.promise.then(k.resolve).catch(k.reject);
        }
      var s = [...g.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        g.current.get(h)[1]
      );
      if (!(!g.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && g.discard();
        else if (a.length > 0) {
          if (t)
            for (const h of this.#p)
              g.unskip_effect(h, (w) => {
                (w.f & (Oa | Rs)) !== 0 ? g.schedule(w) : g.#v([w]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Ku(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([h, w]) => {
            const k = this.current.get(h);
            return k ? k[0] !== w[0] || k[1] !== w[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (xa | ca | Ko)) === 0 && ki(h, u, i) && ((h.f & (Rs | Oa)) !== 0 ? (An(h, jn), g.schedule(h)) : g.#c.add(h));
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
  increment(t, a) {
    if (this.#o += 1, t) {
      let r = this.#a.get(a) ?? 0;
      this.#a.set(a, r + 1);
    }
  }
  /**
   * @param {boolean} blocking
   * @param {Effect} effect
   */
  decrement(t, a) {
    if (this.#o -= 1, t) {
      let r = this.#a.get(a) ?? 0;
      r === 1 ? this.#a.delete(a) : this.#a.set(a, r - 1);
    }
    this.#d || (this.#d = !0, Ba(() => {
      this.#d = !1, this.linked && this.flush();
    }));
  }
  /**
   * @param {Set<Effect>} dirty_effects
   * @param {Set<Effect>} maybe_dirty_effects
   */
  transfer_effects(t, a) {
    for (const r of t)
      this.#c.add(r);
    for (const r of a)
      this.#u.add(r);
    t.clear(), a.clear();
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    this.#l.add(t);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    this.#r.add(t);
  }
  settled() {
    return (this.#i ??= Tu()).promise;
  }
  static ensure() {
    if (Kt === null) {
      const t = Kt = new Cr();
      !yl && !co && Ba(() => {
        t.#e || t.flush();
      });
    }
    return Kt;
  }
  apply() {
    {
      Ha = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Jl = t, t.b?.is_pending && (t.f & (Cs | ul | Au)) !== 0 && (t.f & ps) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Ms !== null && a === Gt && (Qt === null || (Qt.f & Kn) === 0))
        return;
      if ((r & (_r | Ca)) !== 0) {
        if ((r & Dn) === 0)
          return;
        a.f ^= Dn;
      }
    }
    this.#s.push(a);
  }
  #h() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? bl = a : t.#t = a, a === null ? ws = t : a.#n = t, this.linked = !1;
    }
  }
}
function mv(n) {
  var t = co;
  co = !0;
  try {
    for (var a; ; ) {
      if (av(), Kt === null)
        return (
          /** @type {T} */
          a
        );
      Kt.flush();
    }
  } finally {
    co = t;
  }
}
function wv() {
  try {
    Lf();
  } catch (n) {
    Pr(n, Jl);
  }
}
let dr = null;
function tc(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (xa | ca)) === 0 && So(r) && (dr = /* @__PURE__ */ new Set(), Ds(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && rd(r), dr?.size > 0)) {
        us.clear();
        for (const s of dr) {
          if ((s.f & (xa | ca)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            dr.has(l) && (dr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (xa | ca)) === 0 && Ds(c);
          }
        }
        dr.clear();
      }
    }
    dr = null;
  }
}
function Ku(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Kn) !== 0 ? Ku(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Rs | Oa)) !== 0 && (o & jn) === 0 && ki(s, t, r) && (An(s, jn), Si(
        /** @type {Effect} */
        s
      ));
    }
}
function ki(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Yo.call(t, s))
        return !0;
      if ((s.f & Kn) !== 0 && ki(
        /** @type {Derived} */
        s,
        t,
        a
      ))
        return a.set(
          /** @type {Derived} */
          s,
          !0
        ), !0;
    }
  return a.set(n, !1), !1;
}
function Si(n) {
  Kt.schedule(n);
}
function Gu(n, t) {
  if (!((n.f & Ca) !== 0 && (n.f & Dn) !== 0)) {
    (n.f & jn) !== 0 ? t.d.push(n) : (n.f & Ua) !== 0 && t.m.push(n), An(n, Dn);
    for (var a = n.first; a !== null; )
      Gu(a, t), a = a.next;
  }
}
function Xu(n) {
  An(n, Dn);
  for (var t = n.first; t !== null; )
    Xu(t), t = t.next;
}
let Vo = /* @__PURE__ */ new Set();
const us = /* @__PURE__ */ new Map();
let Vu = !1;
function hs(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: Cu,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function J(n, t) {
  const a = hs(n);
  return ld(a), a;
}
// @__NO_SIDE_EFFECTS__
function _v(n, t = !1, a = !0) {
  const r = hs(n);
  return t || (r.equals = Nu), r;
}
function m(n, t, a = !1) {
  Qt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!qa || (Qt.f & Ko) !== 0) && Iu() && (Qt.f & (Kn | Oa | Rs | Ko)) !== 0 && (er === null || !er.has(n)) && Df();
  let r = a ? qt(t) : t;
  return Is(n, r, Fo);
}
function Is(n, t, a = null) {
  if (!n.equals(t)) {
    us.set(n, yr ? t : n.v);
    var r = Cr.ensure();
    if (r.capture(n, t), (n.f & Kn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & jn) !== 0 && xi(s), Ha === null && yi(s);
    }
    n.wv = cd(), Ju(n, jn, a), Gt !== null && (Gt.f & Dn) !== 0 && (Gt.f & (Ca | _r)) === 0 && (Aa === null ? zv([n]) : Aa.push(n)), !r.is_fork && Vo.size > 0 && !Vu && bv();
  }
  return t;
}
function bv() {
  Vu = !1;
  for (const n of Vo) {
    (n.f & Dn) !== 0 && An(n, Ua);
    let t;
    try {
      t = So(n);
    } catch {
      t = !0;
    }
    t && Ds(n);
  }
  Vo.clear();
}
function Mi(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return m(n, a), r;
}
function uo(n) {
  m(n, n.v + 1);
}
function Ju(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & jn) === 0;
      if (c && An(l, t), (i & Ko) !== 0)
        Vo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Kn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Ha?.delete(u), (i & vs) === 0 && (i & La && (Gt === null || (Gt.f & Go) === 0) && (l.f |= vs), Ju(u, Ua, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Oa) !== 0 && dr !== null && dr.add(d), a !== null ? a.push(d) : Si(d);
      }
    }
}
function qt(n) {
  if (typeof n != "object" || n === null || Lr in n)
    return n;
  const t = _i(n);
  if (t !== Eu && t !== xf)
    return n;
  var a = /* @__PURE__ */ new Map(), r = il(n), s = /* @__PURE__ */ J(0), o = fs, l = (i) => {
    if (fs === o)
      return i();
    var c = Qt, u = fs;
    Na(null), rc(o);
    var d = i();
    return Na(c), rc(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ J(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Nf();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var g = /* @__PURE__ */ J(u.value);
          return a.set(c, g), g;
        }) : m(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ J(In));
            a.set(c, d), uo(s);
          }
        } else
          m(u, In), uo(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Lr)
          return n;
        var d = a.get(c), g = c in i;
        if (d === void 0 && (!g || zr(i, c)?.writable) && (d = l(() => {
          var w = qt(g ? i[c] : In), k = /* @__PURE__ */ J(w);
          return k;
        }), a.set(c, d)), d !== void 0) {
          var h = e(d);
          return h === In ? void 0 : h;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var g = a.get(c), h = g?.v;
          if (g !== void 0 && h !== In)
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
        if (c === Lr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== In || Reflect.has(i, c);
        if (u !== void 0 || Gt !== null && (!d || zr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? qt(i[c]) : In, w = /* @__PURE__ */ J(h);
            return w;
          }), a.set(c, u));
          var g = e(u);
          if (g === In)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var g = a.get(c), h = c in i;
        if (r && c === "length")
          for (var w = u; w < /** @type {Source<number>} */
          g.v; w += 1) {
            var k = a.get(w + "");
            k !== void 0 ? m(k, In) : w in i && (k = l(() => /* @__PURE__ */ J(In)), a.set(w + "", k));
          }
        if (g === void 0)
          (!h || zr(i, c)?.writable) && (g = l(() => /* @__PURE__ */ J(void 0)), m(g, qt(u)), a.set(c, g));
        else {
          h = g.v !== In;
          var b = l(() => qt(u));
          m(g, b);
        }
        var p = Reflect.getOwnPropertyDescriptor(i, c);
        if (p?.set && p.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var y = (
              /** @type {Source<number>} */
              a.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= y.v && m(y, S + 1);
          }
          uo(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((g) => {
          var h = a.get(g);
          return h === void 0 || h.v !== In;
        });
        for (var [u, d] of a)
          d.v !== In && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        If();
      }
    }
  );
}
function nc(n) {
  try {
    if (n !== null && typeof n == "object" && Lr in n)
      return n[Lr];
  } catch {
  }
  return n;
}
function yv(n, t) {
  return Object.is(nc(n), nc(t));
}
var _n, Zu, Qu, $u, ed;
function xv() {
  if (_n === void 0) {
    _n = window, Zu = document, Qu = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    $u = zr(t, "firstChild").get, ed = zr(t, "nextSibling").get, Zi(n) && (n[Kl] = void 0, n[Pu] = null, n[Gl] = void 0, n.__e = void 0), Zi(a) && (a[Xl] = void 0);
  }
}
function pr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function fr(n) {
  return (
    /** @type {TemplateNode | null} */
    $u.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function yo(n) {
  return (
    /** @type {TemplateNode | null} */
    ed.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ fr(n);
}
function Ge(n, t = !1) {
  {
    var a = /* @__PURE__ */ fr(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ yo(a) : a;
  }
}
function v(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ yo(r);
  return r;
}
function kv(n) {
  n.textContent = "";
}
function td() {
  return !1;
}
function Sv(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function Mv(n) {
  Gt === null && (Qt === null && Of(), zf()), yr && Pf();
}
function Ev(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function xr(n, t) {
  var a = Gt;
  a !== null && (a.f & ca) !== 0 && (n |= ca);
  var r = {
    ctx: Jn,
    deps: null,
    nodes: null,
    f: n | jn | La,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: a,
    b: a && a.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null
  };
  Kt?.register_created_effect(r);
  var s = r;
  if ((n & Cs) !== 0)
    Ms !== null ? Ms.push(r) : Cr.ensure().schedule(r);
  else if (t !== null) {
    try {
      Ds(r);
    } catch (l) {
      throw ma(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & qs) === 0 && (s = s.first, (n & Oa) !== 0 && (n & br) !== 0 && s !== null && (s.f |= br));
  }
  if (s !== null && (s.parent = a, a !== null && Ev(s, a), Qt !== null && (Qt.f & Kn) !== 0 && (n & _r) === 0)) {
    var o = (
      /** @type {Derived} */
      Qt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Ei() {
  return Qt !== null && !qa;
}
function xo(n) {
  const t = xr(ul, null);
  return An(t, Dn), t.teardown = n, t;
}
function zt(n) {
  Mv();
  var t = (
    /** @type {Effect} */
    Gt.f
  ), a = !Qt && (t & Ca) !== 0 && Jn !== null && !Jn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Jn
    );
    (r.e ??= []).push(n);
  } else
    return nd(n);
}
function nd(n) {
  return xr(Cs | Mf, n);
}
function Tv(n) {
  Cr.ensure();
  const t = xr(_r | qs, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? ds(t, () => {
      ma(t), r(void 0);
    }) : (ma(t), r(void 0));
  });
}
function Us(n) {
  return xr(Cs, n);
}
function Av(n) {
  return xr(Rs | qs, n);
}
function ko(n, t = 0) {
  return xr(ul | t, n);
}
function I(n, t = [], a = [], r = []) {
  dv(r, t, a, (s) => {
    xr(ul, () => {
      n(...s.map(e));
    });
  });
}
function Ws(n, t = 0) {
  var a = xr(Oa | t, n);
  return a;
}
function Pa(n) {
  return xr(Ca | qs, n);
}
function ad(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = yr, r = Qt;
    ac(!0), Na(null);
    try {
      t.call(null);
    } finally {
      ac(a), Na(r);
    }
  }
}
function Ti(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && nr(() => {
      s.abort(_o);
    });
    var r = a.next;
    (a.f & _r) !== 0 ? a.parent = null : ma(a, t), a = r;
  }
}
function Rv(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Ca) === 0 && ma(t), t = a;
  }
}
function ma(n, t = !0) {
  var a = !1;
  (t || (n.f & Sf) !== 0) && n.nodes !== null && n.nodes.end !== null && (Pv(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Yl, Ti(n, t && !a), go(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  ad(n), n.f ^= Yl, n.f |= xa;
  var s = n.parent;
  s !== null && s.first !== null && rd(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function Pv(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ yo(n);
    n.remove(), n = a;
  }
}
function rd(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function ds(n, t, a = !0) {
  var r = [];
  sd(n, r, !0);
  var s = () => {
    a && ma(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function sd(n, t, a) {
  if ((n.f & ca) === 0) {
    n.f ^= ca;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & _r) === 0) {
        var l = (s.f & br) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Ca) !== 0 && (n.f & Oa) !== 0;
        sd(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function Jo(n) {
  od(n, !0);
}
function od(n, t) {
  if ((n.f & ca) !== 0) {
    n.f ^= ca, (n.f & Dn) === 0 && (An(n, jn), Cr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & br) !== 0 || (a.f & Ca) !== 0;
      od(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Ai(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ yo(a);
      t.append(a), a = s;
    }
}
let Bo = !1, yr = !1;
function ac(n) {
  yr = n;
}
let Qt = null, qa = !1;
function Na(n) {
  Qt = n;
}
let Gt = null;
function tr(n) {
  Gt = n;
}
let er = null;
function ld(n) {
  Qt !== null && (er ??= /* @__PURE__ */ new Set()).add(n);
}
let pa = null, ya = 0, Aa = null;
function zv(n) {
  Aa = n;
}
let id = 1, os = 0, fs = os;
function rc(n) {
  fs = n;
}
function cd() {
  return ++id;
}
function So(n) {
  var t = n.f;
  if ((t & jn) !== 0)
    return !0;
  if (t & Kn && (n.f &= ~vs), (t & Ua) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (So(
        /** @type {Derived} */
        o
      ) && Wu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & La) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Ha === null && An(n, Dn);
  }
  return !1;
}
function ud(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(er !== null && er.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Kn) !== 0 ? ud(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? An(o, jn) : (o.f & Dn) !== 0 && An(o, Ua), Si(
        /** @type {Effect} */
        o
      ));
    }
}
function dd(n) {
  var t = pa, a = ya, r = Aa, s = Qt, o = er, l = Jn, i = qa, c = fs, u = n.f;
  pa = /** @type {null | Value[]} */
  null, ya = 0, Aa = null, Qt = (u & (Ca | _r)) === 0 ? n : null, er = null, Ns(n.ctx), qa = !1, fs = ++os, n.ac !== null && (nr(() => {
    n.ac.abort(_o);
  }), n.ac = null);
  try {
    n.f |= Go;
    var d = (
      /** @type {Function} */
      n.fn
    ), g = d();
    n.f |= ps;
    var h = n.deps, w = Kt?.is_fork;
    if (pa !== null) {
      var k;
      if (w || go(n, ya), h !== null && ya > 0)
        for (h.length = ya + pa.length, k = 0; k < pa.length; k++)
          h[ya + k] = pa[k];
      else
        n.deps = h = pa;
      if (Ei() && (n.f & La) !== 0)
        for (k = ya; k < h.length; k++)
          (h[k].reactions ??= []).push(n);
    } else !w && h !== null && ya < h.length && (go(n, ya), h.length = ya);
    if (Iu() && Aa !== null && !qa && h !== null && (n.f & (Kn | Ua | jn)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Aa.length; k++)
        ud(
          Aa[k],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (os++, s.deps !== null)
        for (let b = 0; b < a; b += 1)
          s.deps[b].rv = os;
      if (t !== null)
        for (const b of t)
          b.rv = os;
      Aa !== null && (r === null ? r = Aa : r.push(.../** @type {Source[]} */
      Aa));
    }
    return (n.f & Or) !== 0 && (n.f ^= Or), g;
  } catch (b) {
    return ju(b);
  } finally {
    n.f ^= Go, pa = t, ya = a, Aa = r, Qt = s, er = o, Ns(l), qa = i, fs = c;
  }
}
function Ov(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = _f.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Kn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (pa === null || !Yo.call(pa, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & La) !== 0 && (o.f ^= La, o.f &= ~vs), o.v !== In && yi(o), o.ac !== null && nr(() => {
      o.ac.abort(_o), o.ac = null, An(o, jn);
    }), gv(o), go(o, 0);
  }
}
function go(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      Ov(n, a[r]);
}
function Ds(n) {
  var t = n.f;
  if ((t & xa) === 0) {
    An(n, Dn);
    var a = Gt, r = Bo;
    Gt = n, Bo = (t & (Ca | _r)) === 0;
    try {
      (t & (Oa | Au)) !== 0 ? Rv(n) : Ti(n), ad(n);
      var s = dd(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = id;
      var o;
    } finally {
      Bo = r, Gt = a;
    }
  }
}
async function Nr() {
  await Promise.resolve(), mv();
}
function e(n) {
  var t = n.f, a = (t & Kn) !== 0;
  if (Qt !== null && !qa) {
    var r = Gt !== null && (Gt.f & xa) !== 0;
    if (!r && (er === null || !er.has(n))) {
      var s = Qt.deps;
      if ((Qt.f & Go) !== 0)
        n.rv < os && (n.rv = os, pa === null && s !== null && s[ya] === n ? ya++ : pa === null ? pa = [n] : pa.push(n));
      else {
        Qt.deps ??= [], Yo.call(Qt.deps, n) || Qt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Qt] : Yo.call(o, Qt) || o.push(Qt);
      }
    }
  }
  if (yr && us.has(n))
    return us.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (yr) {
      var i = l.v;
      return ((l.f & Dn) === 0 && l.reactions !== null || vd(l)) && (i = xi(l)), us.set(l, i), i;
    }
    var c = (l.f & La) === 0 && !qa && Qt !== null && (Bo || (Qt.f & La) !== 0), u = (l.f & ps) === 0;
    So(l) && (c && (l.f |= La), Wu(l)), c && !u && (Yu(l), fd(l));
  }
  if (Ha?.has(n))
    return Ha.get(n);
  if ((n.f & Or) !== 0)
    throw n.v;
  return n.v;
}
function fd(n) {
  if (n.f |= La, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Kn) !== 0 && (t.f & La) === 0 && (Yu(
        /** @type {Derived} */
        t
      ), fd(
        /** @type {Derived} */
        t
      ));
}
function vd(n) {
  if (n.v === In) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (us.has(t) || (t.f & Kn) !== 0 && vd(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function wn(n) {
  var t = qa;
  try {
    return qa = !0, n();
  } finally {
    qa = t;
  }
}
const Lv = ["touchstart", "touchmove"];
function Cv(n) {
  return Lv.includes(n);
}
const ao = Symbol("events"), hd = /* @__PURE__ */ new Set(), Zl = /* @__PURE__ */ new Set();
function gd(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Ql.call(t, o), !o.cancelBubble)
      return nr(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Ba(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function Nv(n, t, a, r = {}) {
  var s = gd(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Lt(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = gd(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && xo(() => {
    t.removeEventListener(n, l, o);
  });
}
function V(n, t, a) {
  (t[ao] ??= {})[n] = a;
}
function Bt(n) {
  for (var t = 0; t < n.length; t++)
    hd.add(n[t]);
  for (var a of Zl)
    a(n);
}
let sc = null;
function Ql(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  sc = n;
  var l = 0, i = sc === n && n[ao];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[ao] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    bf(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Qt, g = Gt;
    Na(null), tr(null);
    try {
      for (var h, w = []; o !== null && o !== t; ) {
        try {
          var k = o[ao]?.[r];
          k != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && k.call(o, n);
        } catch (b) {
          h ? w.push(b) : h = b;
        }
        if (n.cancelBubble) break;
        l++, o = l < s.length ? (
          /** @type {Element} */
          s[l]
        ) : null;
      }
      if (h) {
        for (let b of w)
          queueMicrotask(() => {
            throw b;
          });
        throw h;
      }
    } finally {
      n[ao] = t, delete n.currentTarget, Na(d), tr(g);
    }
  }
}
const Iv = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function Dv(n) {
  return (
    /** @type {string} */
    Iv?.createHTML(n) ?? n
  );
}
function pd(n) {
  var t = Sv("template");
  return t.innerHTML = Dv(n.replaceAll("<!>", "<!---->")), t.content;
}
function js(n, t) {
  var a = (
    /** @type {Effect} */
    Gt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(n, t) {
  var a = (t & Lu) !== 0, r = (t & Jf) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = pd(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ fr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || Qu ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ fr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      js(i, c);
    } else
      js(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function jv(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & Lu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        pd(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ fr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ fr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ fr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ fr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ fr(u)
      ), g = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      js(d, g);
    } else
      js(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Zn(n, t) {
  return /* @__PURE__ */ jv(n, t, "svg");
}
function fn(n = "") {
  {
    var t = pr(n + "");
    return js(t, t), t;
  }
}
function ta() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = pr();
  return n.append(t, a), js(t, a), n;
}
function _(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let $l = !0;
function C(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[Xl] ??= n.nodeValue) && (n[Xl] = a, n.nodeValue = `${a}`);
}
function Fv(n, t) {
  return Bv(n, t);
}
const Ro = /* @__PURE__ */ new Map();
function Bv(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  xv();
  var c = void 0, u = Tv(() => {
    var d = a ?? t.appendChild(pr());
    cv(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (w) => {
        It({});
        var k = (
          /** @type {ComponentContext} */
          Jn
        );
        o && (k.c = o), s && (r.$$events = s), $l = l, c = n(w, r) || {}, $l = !0, Dt();
      },
      i
    );
    var g = /* @__PURE__ */ new Set(), h = (w) => {
      for (var k = 0; k < w.length; k++) {
        var b = w[k];
        if (!g.has(b)) {
          g.add(b);
          var p = Cv(b);
          for (const E of [t, document]) {
            var y = Ro.get(E);
            y === void 0 && (y = /* @__PURE__ */ new Map(), Ro.set(E, y));
            var S = y.get(b);
            S === void 0 ? (E.addEventListener(b, Ql, { passive: p }), y.set(b, 1)) : y.set(b, S + 1);
          }
        }
      }
    };
    return h(cl(hd)), Zl.add(h), () => {
      for (var w of g)
        for (const p of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            Ro.get(p)
          ), b = (
            /** @type {number} */
            k.get(w)
          );
          --b == 0 ? (p.removeEventListener(w, Ql), k.delete(w), k.size === 0 && Ro.delete(p)) : k.set(w, b);
        }
      Zl.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Hv.set(c, u), c;
}
let Hv = /* @__PURE__ */ new WeakMap();
class fl {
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
  #r = !0;
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, a = !0) {
    this.anchor = t, this.#r = a;
  }
  /**
   * @param {Batch} batch
   */
  #o = (t) => {
    if (this.#e.has(t)) {
      var a = (
        /** @type {Key} */
        this.#e.get(t)
      ), r = this.#n.get(a);
      if (r)
        Jo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Jo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (ma(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Ai(l, u), u.append(pr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            ma(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), ds(l, i, !1)) : i();
      }
    }
  };
  /**
   * @param {Batch} batch
   */
  #a = (t) => {
    this.#e.delete(t);
    const a = Array.from(this.#e.values());
    for (const [r, s] of this.#t)
      a.includes(r) || (ma(s.effect), this.#t.delete(r));
  };
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, a) {
    var r = (
      /** @type {Batch} */
      Kt
    ), s = td();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = pr();
        o.append(l), this.#t.set(t, {
          effect: Pa(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Pa(() => a(this.anchor))
        );
    if (this.#e.set(r, t), s) {
      for (const [i, c] of this.#n)
        i === t ? r.unskip_effect(c) : r.skip_effect(c);
      for (const [i, c] of this.#t)
        i === t ? r.unskip_effect(c.effect) : r.skip_effect(c.effect);
      r.oncommit(this.#o), r.ondiscard(this.#a);
    } else
      this.#o(r);
  }
}
function W(n, t, a = !1) {
  var r = new fl(n), s = a ? br : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Ws(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const qv = Symbol("NaN");
function po(n, t, a) {
  var r = new fl(n);
  Ws(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    qv), r.ensure(s, a);
  });
}
function Fa(n, t) {
  return t;
}
function Uv(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let g = t[i];
    ds(
      g,
      () => {
        if (o) {
          if (o.pending.delete(g), o.done.add(g), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            ei(n, cl(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
          }
        } else
          l -= 1;
      },
      !1
    );
  }
  if (l === 0) {
    var c = r.length === 0 && a !== null;
    if (c) {
      var u = (
        /** @type {Element} */
        a
      ), d = (
        /** @type {Element} */
        u.parentNode
      );
      kv(d), d.append(u), n.items.clear();
    }
    ei(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ei(n, t, a = !0) {
  var r;
  if (n.pending.size > 0) {
    r = /* @__PURE__ */ new Set();
    for (const l of n.pending.values())
      for (const i of l)
        r.add(
          /** @type {EachItem} */
          n.items.get(i).e
        );
  }
  for (var s = 0; s < t.length; s++) {
    var o = t[s];
    if (r?.has(o)) {
      o.f |= Qa;
      const l = document.createDocumentFragment();
      Ai(o, l);
    } else
      ma(t[s], a);
  }
}
var oc;
function _t(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & Ou) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(pr());
  }
  var d = null, g = /* @__PURE__ */ bo(() => {
    var E = a();
    return (
      /** @type {V[]} */
      il(E) ? E : E == null ? [] : cl(E)
    );
  }), h, w = /* @__PURE__ */ new Map(), k = !0;
  function b(E) {
    (S.effect.f & xa) === 0 && (S.pending.delete(E), S.fallback = d, Wv(S, h, l, t, r), d !== null && (h.length === 0 ? (d.f & Qa) === 0 ? Jo(d) : (d.f ^= Qa, ro(d, null, l)) : ds(d, () => {
      d = null;
    })));
  }
  function p(E) {
    S.pending.delete(E);
  }
  var y = Ws(() => {
    h = /** @type {V[]} */
    e(g);
    for (var E = h.length, R = /* @__PURE__ */ new Set(), L = (
      /** @type {Batch} */
      Kt
    ), T = td(), z = 0; z < E; z += 1) {
      var j = h[z], D = r(j, z), A = k ? null : i.get(D);
      A ? (A.v && Is(A.v, j), A.i && Is(A.i, z), T && L.unskip_effect(A.e)) : (A = Yv(
        i,
        k ? l : oc ??= pr(),
        j,
        D,
        z,
        s,
        t,
        a
      ), k || (A.e.f |= Qa), i.set(D, A)), R.add(D);
    }
    if (E === 0 && o && !d && (k ? d = Pa(() => o(l)) : (d = Pa(() => o(oc ??= pr())), d.f |= Qa)), E > R.size && Rf(), !k)
      if (w.set(L, R), T) {
        for (const [U, N] of i)
          R.has(U) || L.skip_effect(N.e);
        L.oncommit(b), L.ondiscard(p);
      } else
        b(L);
    e(g);
  }), S = { effect: y, items: i, pending: w, outrogroups: null, fallback: d };
  k = !1;
}
function $s(n) {
  for (; n !== null && (n.f & Ca) === 0; )
    n = n.next;
  return n;
}
function Wv(n, t, a, r, s) {
  var o = (r & Hf) !== 0, l = t.length, i = n.items, c = $s(n.effect.first), u, d = null, g, h = [], w = [], k, b, p, y;
  if (o)
    for (y = 0; y < l; y += 1)
      k = t[y], b = s(k, y), p = /** @type {EachItem} */
      i.get(b).e, (p.f & Qa) === 0 && (p.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(p));
  for (y = 0; y < l; y += 1) {
    if (k = t[y], b = s(k, y), p = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const A of n.outrogroups)
        A.pending.delete(p), A.done.delete(p);
    if ((p.f & ca) !== 0 && (Jo(p), o && (p.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & Qa) !== 0)
      if (p.f ^= Qa, p === c)
        ro(p, null, a);
      else {
        var S = d ? d.next : c;
        p === n.effect.last && (n.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Tr(n, d, p), Tr(n, p, S), ro(p, S, a), d = p, h = [], w = [], c = $s(d.next);
        continue;
      }
    if (p !== c) {
      if (u !== void 0 && u.has(p)) {
        if (h.length < w.length) {
          var E = w[0], R;
          d = E.prev;
          var L = h[0], T = h[h.length - 1];
          for (R = 0; R < h.length; R += 1)
            ro(h[R], E, a);
          for (R = 0; R < w.length; R += 1)
            u.delete(w[R]);
          Tr(n, L.prev, T.next), Tr(n, d, L), Tr(n, T, E), c = E, d = T, y -= 1, h = [], w = [];
        } else
          u.delete(p), ro(p, c, a), Tr(n, p.prev, p.next), Tr(n, p, d === null ? n.effect.first : d.next), Tr(n, d, p), d = p;
        continue;
      }
      for (h = [], w = []; c !== null && c !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(c), w.push(c), c = $s(c.next);
      if (c === null)
        continue;
    }
    (p.f & Qa) === 0 && h.push(p), d = p, c = $s(p.next);
  }
  if (n.outrogroups !== null) {
    for (const A of n.outrogroups)
      A.pending.size === 0 && (ei(n, cl(A.done)), n.outrogroups?.delete(A));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var z = [];
    if (u !== void 0)
      for (p of u)
        (p.f & ca) === 0 && z.push(p);
    for (; c !== null; )
      (c.f & ca) === 0 && c !== n.fallback && z.push(c), c = $s(c.next);
    var j = z.length;
    if (j > 0) {
      var D = (r & Ou) !== 0 && l === 0 ? a : null;
      if (o) {
        for (y = 0; y < j; y += 1)
          z[y].nodes?.a?.measure();
        for (y = 0; y < j; y += 1)
          z[y].nodes?.a?.fix();
      }
      Uv(n, z, D);
    }
  }
  o && Ba(() => {
    if (g !== void 0)
      for (p of g)
        p.nodes?.a?.apply();
  });
}
function Yv(n, t, a, r, s, o, l, i) {
  var c = (l & Ff) !== 0 ? (l & qf) === 0 ? /* @__PURE__ */ _v(a, !1, !1) : hs(a) : null, u = (l & Bf) !== 0 ? hs(s) : null;
  return {
    v: c,
    i: u,
    e: Pa(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function ro(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & Qa) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ yo(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Tr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function Mo(n, t, ...a) {
  var r = new fl(n);
  Ws(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, br);
}
function Kv(n, t, a) {
  var r = new fl(n);
  Ws(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, br);
}
const Gv = () => performance.now(), vr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Gv(),
  tasks: /* @__PURE__ */ new Set()
};
function md() {
  const n = vr.now();
  vr.tasks.forEach((t) => {
    t.c(n) || (vr.tasks.delete(t), t.f());
  }), vr.tasks.size !== 0 && vr.tick(md);
}
function Xv(n) {
  let t;
  return vr.tasks.size === 0 && vr.tick(md), {
    promise: new Promise((a) => {
      vr.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      vr.tasks.delete(t);
    }
  };
}
function Po(n, t) {
  nr(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function Vv(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function lc(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Vv(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Jv = (n) => n;
function Zv(n, t, a) {
  var r = (
    /** @type {Effect} */
    Gt
  ), s = (
    /** @type {EffectNodes} */
    r.nodes
  ), o, l, i, c = null;
  s.a ??= {
    element: n,
    measure() {
      o = this.element.getBoundingClientRect();
    },
    apply() {
      if (i?.abort(), l = this.element.getBoundingClientRect(), o.left !== l.left || o.right !== l.right || o.top !== l.top || o.bottom !== l.bottom) {
        const u = t()(this.element, { from: o, to: l }, a?.());
        i = Zo(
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
      if (!n.getAnimations().length) {
        var { position: u, width: d, height: g } = getComputedStyle(n);
        if (u !== "absolute" && u !== "fixed") {
          var h = (
            /** @type {HTMLElement | SVGElement} */
            n.style
          );
          c = {
            position: h.position,
            width: h.width,
            height: h.height,
            transform: h.transform
          }, h.position = "absolute", h.width = d, h.height = g;
          var w = n.getBoundingClientRect();
          if (o.left !== w.left || o.top !== w.top) {
            var k = `translate(${o.left - w.left}px, ${o.top - w.top}px)`;
            h.transform = h.transform ? `${h.transform} ${k}` : k;
          }
        }
      }
    },
    unfix() {
      if (c) {
        var u = (
          /** @type {HTMLElement | SVGElement} */
          n.style
        );
        u.position = c.position, u.width = c.width, u.height = c.height, u.transform = c.transform;
      }
    }
  }, s.a.element = n;
}
function ka(n, t, a, r) {
  var s = (n & Gf) !== 0, o = (n & Xf) !== 0, l = s && o, i = (n & Vf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, g = t.style.overflow, h, w;
  function k() {
    return nr(() => u ??= a()(t, r?.() ?? /** @type {P} */
    {}, {
      direction: c
    }));
  }
  var b = {
    is_global: i,
    in() {
      if (t.inert = d, !s) {
        w?.abort(), w?.reset?.();
        return;
      }
      o || h?.abort(), h = Zo(
        t,
        k(),
        w,
        1,
        () => {
          Po(t, "introstart");
        },
        () => {
          Po(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = g;
        }
      );
    },
    out(E) {
      if (!o) {
        E?.(), u = void 0;
        return;
      }
      t.inert = !0, w = Zo(
        t,
        k(),
        h,
        0,
        () => {
          Po(t, "outrostart");
        },
        () => {
          Po(t, "outroend"), E?.();
        }
      );
    },
    stop: () => {
      h?.abort(), w?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Gt
  );
  if ((p.nodes.t ??= []).push(b), s && $l) {
    var y = i;
    if (!y) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & br) !== 0; )
        for (; (S = S.parent) && (S.f & Oa) === 0; )
          ;
      y = !S || (S.f & ps) !== 0;
    }
    y && Us(() => {
      wn(() => b.in());
    });
  }
}
function Zo(n, t, a, r, s, o) {
  var l = r === 1;
  if (Ss(t)) {
    var i, c = !1;
    return Ba(() => {
      if (!c) {
        var y = t({ direction: l ? "in" : "out" });
        i = Zo(n, y, a, r, s, o);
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
  if (a?.deactivate(), !t?.duration && !t?.delay)
    return s(), o(), {
      abort: Zt,
      deactivate: Zt,
      reset: Zt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: g, easing: h = Jv } = t;
  var w = [];
  if (l && a === void 0 && (g && g(0, 1), d)) {
    var k = lc(d(0, 1));
    w.push(k, k);
  }
  var b = () => 1 - r, p = n.animate(w, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var y = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - y, E = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), R = [];
    if (E > 0) {
      var L = !1;
      if (d)
        for (var T = Math.ceil(E / 16.666666666666668), z = 0; z <= T; z += 1) {
          var j = y + S * h(z / T), D = lc(d(j, 1 - j));
          R.push(D), L ||= D.overflow === "hidden";
        }
      L && (n.style.overflow = "hidden"), b = () => {
        var A = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return y + S * h(A / E);
      }, g && Xv(() => {
        if (p.playState !== "running") return !1;
        var A = b();
        return g(A, 1 - A), !0;
      });
    }
    p = n.animate(R, { duration: E, fill: "forwards" }), p.onfinish = () => {
      b = () => r, g?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = Zt);
    },
    deactivate: () => {
      o = Zt;
    },
    reset: () => {
      r === 0 && g?.(1, 0);
    },
    t: () => b()
  };
}
function Rn(n, t, a) {
  Us(() => {
    var r = wn(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function wd(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = wd(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function Qv() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = wd(n)) && (r && (r += " "), r += t);
  return r;
}
function vl(n) {
  return typeof n == "object" ? Qv(n) : n ?? "";
}
const ic = [...` 	
\r\f \v\uFEFF`];
function $v(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || ic.includes(r[l - 1])) && (i === r.length || ic.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function cc(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function eh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += cc(r)), s && (a += cc(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Xe(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Kl]
  );
  if (l !== a || l === void 0) {
    var i = $v(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Kl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function xl(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Jt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[Gl]
  );
  if (s !== t) {
    var o = eh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Gl] = t;
  } else r && (Array.isArray(r) ? (xl(n, a?.[0], r[0]), xl(n, a?.[1], r[1], "important")) : xl(n, a, r));
  return r;
}
function so(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!il(t))
      return $f();
    for (var r of n.options)
      r.selected = t.includes(uc(r));
    return;
  }
  for (r of n.options) {
    var s = uc(r);
    if (yv(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function zo(n) {
  var t = new MutationObserver(() => {
    "__value" in n && so(n, n.__value);
  });
  t.observe(n, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), xo(() => {
    t.disconnect();
  });
}
function uc(n) {
  return "__value" in n ? n.__value : n.value;
}
const th = Symbol("is custom element"), nh = Symbol("is html"), ah = Tf ? "progress" : "PROGRESS";
function hr(n, t) {
  var a = Ri(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== ah) || (n.value = t ?? "");
}
function rh(n, t) {
  var a = Ri(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ve(n, t, a, r) {
  var s = Ri(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Ef] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && sh(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function Ri(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[Pu] ??= {
      [th]: n.nodeName.includes("-"),
      [nh]: n.namespaceURI === Zf
    }
  );
}
var dc = /* @__PURE__ */ new Map();
function sh(n) {
  var t = n.getAttribute("is") || n.nodeName, a = dc.get(t);
  if (a) return a;
  dc.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = yf(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = _i(s);
  }
  return a;
}
function gs(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Hu(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = kl(n) ? Sl(o) : o, a(o), Kt !== null && r.add(Kt), await Nr(), o !== (o = t())) {
      var l = n.selectionStart, i = n.selectionEnd, c = n.value.length;
      if (n.value = o ?? "", i !== null) {
        var u = n.value.length;
        l === i && i === c && u > c ? (n.selectionStart = u, n.selectionEnd = u) : (n.selectionStart = l, n.selectionEnd = Math.min(i, u));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  wn(t) == null && n.value && (a(kl(n) ? Sl(n.value) : n.value), Kt !== null && r.add(Kt)), ko(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Kt
      );
      if (r.has(o))
        return;
    }
    kl(n) && s === Sl(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function oh(n, t, a = t) {
  Hu(n, "change", (r) => {
    var s = r ? n.defaultChecked : n.checked;
    a(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  wn(t) == null && a(n.checked), ko(() => {
    var r = t();
    n.checked = !!r;
  });
}
function kl(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function Sl(n) {
  return n === "" ? null : +n;
}
class Pi {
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
  observe(t, a) {
    var r = this.#e.get(t) || /* @__PURE__ */ new Set();
    return r.add(a), this.#e.set(t, r), this.#l().observe(t, this.#t), () => {
      var s = this.#e.get(t);
      s.delete(a), s.size === 0 && (this.#e.delete(t), this.#n.unobserve(t));
    };
  }
  #l() {
    return this.#n ?? (this.#n = new ResizeObserver(
      /** @param {any} entries */
      (t) => {
        for (var a of t) {
          Pi.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var lh = /* @__PURE__ */ new Pi({
  box: "border-box"
});
function Ir(n, t, a) {
  var r = lh.observe(n, () => a(n[t]));
  Us(() => (wn(() => a(n[t])), r));
}
function Ml(n, t) {
  return n === t || n?.[Lr] === t;
}
function Gn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Jn.r
  ), o = (
    /** @type {Effect} */
    Gt
  );
  return Us(() => {
    var l, i;
    return ko(() => {
      l = i, i = [], wn(() => {
        Ml(a(...i), n) || (t(n, ...i), l && Ml(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Yl; )
        c = c.parent;
      const u = () => {
        i && Ml(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function ih(n, t, a = t) {
  var r = n === "x", s = () => nr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  ko(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Us(s), xo(() => {
    removeEventListener("scroll", s);
  });
}
function _d(n, t) {
  lv(window, ["resize"], () => nr(() => t(window[n])));
}
const ch = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ss(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      Ss(s) && (s = s());
      const o = zr(s, t);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ss(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = zr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Lr || t === Ru) return !1;
    for (let a of n.props)
      if (Ss(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (Ss(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function uh(...n) {
  return new Proxy({ props: n }, ch);
}
function re(n, t, a, r) {
  var s = !0, o = (a & Yf) !== 0, l = (a & Kf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ ho(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? wn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let g;
  if (o) {
    var h = Lr in n || Ru in n;
    g = zr(n, t)?.set ?? (h && t in n ? (R) => n[t] = R : void 0);
  }
  var w, k = !1;
  o ? [w, k] = sv(() => (
    /** @type {V} */
    n[t]
  )) : w = /** @type {V} */
  n[t], w === void 0 && r !== void 0 && (w = d(), g && (Cf(), g(w)));
  var b;
  if (b = () => {
    var R = (
      /** @type {V} */
      n[t]
    );
    return R === void 0 ? d() : (c = !0, R);
  }, (a & Wf) === 0)
    return b;
  if (g) {
    var p = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(R, L) {
        return arguments.length > 0 ? ((!L || p || k) && g(L ? b() : R), R) : b();
      })
    );
  }
  var y = !1, S = ((a & Uf) !== 0 ? ho : bo)(() => (y = !1, b()));
  o && e(S);
  var E = (
    /** @type {Effect} */
    Gt
  );
  return (
    /** @type {() => V} */
    (function(R, L) {
      if (arguments.length > 0) {
        const T = L ? e(S) : o ? qt(R) : R;
        return m(S, T), y = !0, i !== void 0 && (i = T), R;
      }
      return yr && y || (E.f & xa) !== 0 ? S.v : e(S);
    })
  );
}
function bn(n) {
  Jn === null && zu(), zt(() => {
    const t = wn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function dh(n) {
  Jn === null && zu(), bn(() => () => wn(n));
}
const fh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(fh);
const ti = "http://www.w3.org/2000/svg", ts = {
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
}, gr = {
  ...ts,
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
}, vh = [
  { dark: "tint", light: "tintLight", base: ts },
  { dark: "sheet", light: "sheetLight", base: gr },
  { dark: "control", light: "controlLight", base: gr },
  { dark: "ink", light: "inkLight", base: gr },
  { dark: "tally", light: "tallyLight", base: gr },
  { dark: "tallyInk", light: "tallyInkLight", base: gr }
], ni = /* @__PURE__ */ new Set();
let za = { ...gr };
function hh() {
  return za;
}
function El(n) {
  za = mh(n), zi();
  for (const t of ni) t(za);
  return za;
}
function gh(n) {
  return ni.add(n), () => ni.delete(n);
}
function oo(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function ph(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Wn(oo(n.r, t.r), 0, 255),
    g: Wn(oo(n.g, t.g), 0, 255),
    b: Wn(oo(n.b, t.b), 0, 255),
    a: Wn(oo(n.a, t.a), 0, 1)
  };
}
function mh(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(gr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = ph(t[r], s) : a[r] = oo(t[r], s);
  return a;
}
function Ta({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Tn(r, 3)})`;
}
function Tn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function fc(n, t) {
  const a = 0.4 + Wn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Wn(t, 0, 100) / 100) };
}
function vc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Wn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Wn(o ** (0.1 + Wn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const wh = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function _h(n, t, a) {
  const r = Wn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let w = 0; w <= u; w++) {
    const k = w / u * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const g = [], h = (w, k, b, p) => {
    let y = Math.atan2(w, -k);
    y < 0 && (y += Math.PI * 2);
    let S = Math.atan2(p, b);
    S < 0 && (S += Math.PI * 2);
    const E = Tn(vc(S, a), 3);
    g.push(`rgba(255, 255, 255, ${E}) ${Tn(y / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [w, k, b] of wh)
    for (let p = 0; p <= u; p++) {
      const [y, S] = d[b ? u - p : p];
      h(w * (i + y), k * (c + S), w * y ** (r - 1), -k * S ** (r - 1));
    }
  return g.push(`rgba(255, 255, 255, ${Tn(vc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
}
function zi() {
  const n = za, t = document.documentElement.style, a = fc(n.refFresnelRange, n.refFresnelHardness), r = fc(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Tn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Tn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Ta(n.tint)), t.setProperty("--glass-tint-light", Ta(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Ta(n.sheet)), t.setProperty("--glass-tint-sheet-light", Ta(n.sheetLight)), t.setProperty("--glass-ctl-dark", Ta(n.control)), t.setProperty("--glass-ctl-light", Ta(n.controlLight)), t.setProperty("--glass-text-dark", Ta(n.ink)), t.setProperty("--glass-text-light", Ta(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Ta(n.tally)), t.setProperty("--glass-tint-tally-light", Ta(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Ta(n.tallyInk)), t.setProperty("--glass-text-tally-light", Ta(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Tn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Tn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Tn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Tn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Tn(n.shadowX)}px ${Tn(-n.shadowY)}px ${Tn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Tn(Wn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Tn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Tn(Math.log2(Wn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Tn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${Tn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Tn(Wn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Tn(r.width)}px`), t.setProperty("--glass-glare-blur", `${Tn(r.blur)}px`);
}
function Wn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function bh(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const yh = 0.75;
function xh(n, t, a) {
  const r = n / 2, s = t / 2, o = Wn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, w) => bh(h - r, w - s, r, s, l, o), d = 256, g = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const w = 1 - h / d, k = Math.asin(Wn(w * w, 0, 1)), b = Math.asin(Wn(Math.sin(k) / c, 0, 1));
    g[h] = Math.tan(k - b) * i;
  }
  return (h, w) => {
    const k = Math.max(-u(h, w), yh);
    if (k >= i) return null;
    const b = g[Math.round(k / i * d)];
    if (b === 0) return null;
    const p = 0.75, y = u(h + p, w) - u(h - p, w), S = u(h, w + p) - u(h, w - p), E = Math.hypot(y, S);
    if (E === 0) return null;
    const R = -b / E;
    return { dx: y * R, dy: S * R };
  };
}
function kh(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, g = new Float32Array(d), h = new Float32Array(d);
  let w = 0;
  for (let b = 0; b < o; b++)
    for (let p = 0; p < s; p++) {
      const y = r((p + 0.5) / a, (b + 0.5) / a);
      if (!y) continue;
      const S = b * s + p;
      g[S] = y.dx, h[S] = y.dy;
      const E = Math.hypot(y.dx, y.dy);
      E > w && (w = E);
    }
  const k = w > 0 ? 127 / w : 0;
  for (let b = 0; b < d; b++) {
    const p = b * 4;
    u[p] = 128 + Wn(Math.round(g[b] * k), -127, 127), u[p + 1] = 128 + Wn(Math.round(h[b] * k), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: w * 2 };
}
const Tl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Al(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Tn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const Sh = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let _s = null, Mh = 0;
function Eh() {
  if (_s) return _s;
  const n = document.createElementNS(ti, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), _s = document.createElementNS(ti, "defs"), n.appendChild(_s), document.body.appendChild(n), _s.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Sh}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, _s;
}
function Pn(n) {
  const t = `glass-refract-${++Mh}`, a = document.createElementNS(ti, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Eh().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const g = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", za.blurEdge ? "" : d), n.style.setProperty("--glass-post", za.blurEdge ? d : "");
  }
  function w() {
    const L = getComputedStyle(n), T = L.borderTopLeftRadius, z = Number.parseFloat(L.getPropertyValue("--glass-roundness"));
    return {
      ...za,
      shapeRadius: T.endsWith("px") ? Number.parseFloat(T) : za.shapeRadius,
      shapeRoundness: z ? 2 ** z : za.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", _h(r, s, w()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const L = w(), T = kh(r, s, o, xh(r, s, L)), z = L.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + Al(T.scale * (1 + z), Tl[0], "r") + Al(T.scale, Tl[1], "g") + Al(T.scale * (1 - z), Tl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const j = getComputedStyle(n).backdropFilter.includes("url(");
    j || (d = "", h()), n.classList.toggle("bends", j), u = c.map((D) => za[D]).join(" ");
  }
  function p() {
    g || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const y = new ResizeObserver(([L]) => {
    const T = L.borderBoxSize?.[0], z = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(L.contentRect.width), h: Math.round(L.contentRect.height) };
    z.w === r && z.h === s || (r = z.w, s = z.h, k(), p());
  });
  y.observe(n);
  let S = null;
  function E() {
    S?.removeEventListener("change", E), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", E), p();
  }
  E();
  const R = gh(() => {
    k(), c.map((L) => za[L]).join(" ") !== u ? p() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), R(), y.disconnect(), S.removeEventListener("change", E), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
const bd = "photos.theme", yd = "dark", Th = { dark: "#000000", light: "#ffffff" };
function xd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Th[n]), n;
}
function Oi() {
  return document.documentElement.dataset.theme === "light" ? "light" : yd;
}
function Ah() {
  const n = localStorage.getItem(bd);
  return xd(n === "dark" || n === "light" ? n : yd);
}
function Li(n) {
  return localStorage.setItem(bd, n), xd(n);
}
var Rh = /* @__PURE__ */ Zn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Ph = /* @__PURE__ */ Zn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), zh = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ai(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(qt(Oi()));
  const r = /* @__PURE__ */ q(() => e(a) === "dark" ? "White background" : "Black background");
  var s = zh(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Rh();
      _(u, d);
    }, c = (u) => {
      var d = Ph();
      _(u, d);
    };
    W(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  I(() => {
    ve(s, "title", e(r)), ve(s, "aria-label", e(r));
  }), V("click", s, () => m(a, Li(e(a) === "dark" ? "light" : "dark"), !0)), _(n, s), Dt();
}
Bt(["click"]);
var Oh = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), Lh = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Eo(n, t) {
  It(t, !0);
  let a = re(t, "title", 3, "Add photos"), r = re(t, "children", 3, void 0), s = re(t, "wide", 3, !1), o = re(t, "height", 15, 0);
  var l = Lh();
  let i;
  var c = f(l), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  {
    var w = (y) => {
      var S = ta(), E = Ge(S);
      Mo(E, r), _(y, S);
    }, k = (y) => {
      var S = Oh(), E = f(S);
      I(() => C(E, a())), _(y, S);
    };
    W(h, (y) => {
      r() ? y(w) : y(k, -1);
    });
  }
  var b = v(g, 2), p = f(b);
  ai(p, {}), Rn(c, (y) => Pn?.(y)), Us(() => Ir(c, "clientHeight", o)), I(() => i = Xe(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), V("click", d, () => location.assign("/")), _(n, l), Dt();
}
Bt(["click"]);
const Ch = (n) => `lists-${n}`, Nh = "X-Keep", Ih = "X-Stay", hl = 1 / 0, To = (n) => n === hl ? "full" : String(n), kd = (n) => n === "full" ? hl : Number(n), Dh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function jh(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function Fh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function Bh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: hl, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Hh(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const Ps = [768, 1536], Sd = 0.9, mn = globalThis.document?.documentElement.dataset.hosted !== void 0, ls = globalThis.document?.documentElement.dataset.hosted === "out", Ci = /* @__PURE__ */ new Set();
function qh(n = []) {
  for (const t of n) Ci.add(t);
}
const Ni = (n, t) => `/${n}/${t}.webp${Ci.has(t) ? "?hidden" : ""}`, Es = (n, t = mn) => t ? `/p/384/${n}` : Ni("t", n), hc = (n, t = mn) => t ? `/p/160/${n}` : Ni("t", n), ns = (n) => Ps.find((t) => n * Sd <= t) ?? Ps[Ps.length - 1], Qo = (n, t = 1 / 0, a = mn) => a ? `/p/${ns(t)}/${n}` : Ni(ns(t) === Ps[0] ? "m" : "d", n), Md = Ps[Ps.length - 1], Uh = (n) => n * Sd > Md, Wh = (n, t = mn) => t ? `/p/full/${n}` : `/x/${n}.avif${Ci.has(n) ? "?hidden" : ""}`;
function Yh(n) {
  const t = new URLSearchParams();
  for (const [r, s] of Object.entries(n))
    if (s != null)
      if (Array.isArray(s))
        for (const o of s) t.append(r, String(o));
      else
        t.set(r, String(s));
  const a = t.toString();
  return a ? "?" + a : "";
}
const ri = (n, t = {}) => n + Yh(t);
async function ia(n, t = {}) {
  const a = await fetch(ri(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && qh(r.hidden), r;
}
async function ga(n, t) {
  const a = await fetch(n, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(t)
  });
  if (a.status === 204) return null;
  a.status === 401 && location.replace("/login");
  const r = await a.json().catch(() => ({}));
  if (!a.ok)
    throw new Error(`${n} ${a.status}${r.error ? " (" + r.error + ")" : ""}`);
  return r;
}
function gc(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Yt = {
  // --- reads
  photos: (n) => ia("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => ia("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => ia("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => ia("/api/triage/counts", { ...gc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => ia("/api/triage/files"),
  screen: (n, t = {}) => ia("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => ia("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => ia("/api/triage/page", { ...gc(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => ia("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => ga("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => ga("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => ga("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => ga("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => ia("/api/people"),
  faces: (n) => ia("/api/people/faces", n),
  name: (n) => ga("/api/people", n),
  // The grid's, on both sites: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => ga("/api/people/in", { photos: n }),
  notIn: (n, t) => ga("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => ga("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => ia("/api/out", n),
  hide: (n, t) => ga("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => ga("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => ga("/api/take-out", { photos: n, out: t }),
  // The hosted site's: who else may see some of it, how many photographs some people are in, and a change.
  accounts: () => ia("/api/accounts"),
  accountPhotos: (n) => ia("/api/accounts/count", { person: n }),
  account: (n) => ga("/api/accounts", n),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [Ih]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw t.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => ga("/api/reveal", { id: n }),
  revealOrigin: (n) => ga("/api/reveal", { origin: n }),
  // Enqueue the snapshot-and-rebuild job. 202 is "started" and 409 is "already
  // running" or "this server may not"; all three carry the same status
  // document, so this returns the body rather than throwing and the popup reads
  // `state` and `error` off it. Anything else is a real failure and throws.
  rebuild: async () => {
    const n = await fetch("/api/triage/rebuild", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{}"
    }), t = await n.json().catch(() => ({}));
    if (n.status !== 202 && n.status !== 409)
      throw new Error(`/api/triage/rebuild ${n.status}`);
    return t;
  },
  rebuildStatus: () => ia("/api/triage/rebuild")
};
function Kh() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Ed(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const pc = ["B", "KB", "MB", "GB", "TB"];
function na(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < pc.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${pc[a]}`;
}
function ft(n) {
  return (Number(n) || 0).toLocaleString();
}
const Gh = "bdfghjkmnprstvwz", Xh = "aeiou", mc = 5;
function wc(n = (t) => crypto.getRandomValues(new Uint32Array(t))) {
  const t = (r) => Gh[r % 16] + Xh[Math.floor(r / 16) % 5], a = Array.from(n(mc * 2), t);
  return Array.from({ length: mc }, (r, s) => a[2 * s] + a[2 * s + 1]).join("-");
}
function Vh(n, t) {
  const a = t.filter((r) => n.includes(r.id)).map((r) => r.name);
  return a.length < 2 ? a[0] ?? "" : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
}
const _c = (
  /** @type {const} */
  [["day", 86400], ["hour", 3600], ["minute", 60]]
);
function Jh(n, t) {
  const a = t - n, [r, s] = _c.find(([, o]) => a >= o) ?? _c[2];
  return a < 360 ? "just now" : new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-Math.floor(a / s), r);
}
const Zh = (n, t) => `${n}
Password: ${t}`;
function bc({ message: n }, t) {
  return / 409 \(password\)/.test(n) ? "That password is already used here. Choose another one." : / 409 \(full\)/.test(n) ? "There is no room for more accounts. Remove one first." : / 400 \(password\)/.test(n) ? `A password has at least ${t} characters, and not the same few over and over.` : / 400 \(name\)/.test(n) ? "Give the account a name of up to 60 characters." : / 400 \(people\)/.test(n) ? "Somebody you chose is no longer named. Load the page again." : / 400 \(id\)/.test(n) ? "That account is no longer there. Load the page again." : / 400 \(session\)/.test(n) ? "That device is no longer signed in. Load the page again." : / 503 /.test(n) ? "The site is busy. Try again in a moment." : `That did not work: ${n}`;
}
var Qh = /* @__PURE__ */ M("<button>Sign out</button>"), $h = /* @__PURE__ */ M('<li class="svelte-a2hlo7"><span class="svelte-a2hlo7"> <small class="svelte-a2hlo7"> </small></span> <!></li>'), eg = /* @__PURE__ */ M('<button class="all svelte-a2hlo7"> </button>'), tg = /* @__PURE__ */ M('<ul class="svelte-a2hlo7"></ul> <!>', 1), ng = /* @__PURE__ */ M('<p class="svelte-a2hlo7">Not signed in anywhere.</p>');
function yc(n, t) {
  It(t, !0);
  let a = re(t, "busy", 3, !1);
  const r = Date.now() / 1e3, s = /* @__PURE__ */ q(() => t.devices.filter((g) => !g.here)), o = /* @__PURE__ */ q(() => [
    ...t.devices.filter((g) => g.here),
    ...e(s)
  ]), l = (g) => new Date(g * 1e3).toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  var i = ta(), c = Ge(i);
  {
    var u = (g) => {
      var h = tg(), w = Ge(h);
      _t(w, 21, () => e(o), (p) => p.id, (p, y) => {
        var S = $h(), E = f(S), R = f(E), L = v(R), T = f(L), z = v(E, 2);
        {
          var j = (D) => {
            var A = Qh();
            I(() => {
              A.disabled = a(), ve(A, "aria-label", `Sign out ${(e(y).device || "the unknown device") ?? ""}`);
            }), V("click", A, () => t.onend(e(y))), _(D, A);
          };
          W(z, (D) => {
            e(y).here || D(j);
          });
        }
        I(
          (D, A) => {
            C(R, `${(e(y).device || "Unknown device") ?? ""} `), C(T, `${D ?? ""} · signed in ${A ?? ""}`);
          },
          [
            () => e(y).here ? "This device" : `Last used ${Jh(e(y).used, r)}`,
            () => l(e(y).started)
          ]
        ), _(p, S);
      });
      var k = v(w, 2);
      {
        var b = (p) => {
          var y = eg(), S = f(y);
          I(() => {
            y.disabled = a(), C(S, e(s).length < t.devices.length ? "Sign out all other devices" : "Sign out everywhere");
          }), V("click", y, function(...E) {
            t.onendall?.apply(this, E);
          }), _(p, y);
        };
        W(k, (p) => {
          e(s).length > 1 && p(b);
        });
      }
      _(g, h);
    }, d = (g) => {
      var h = ng();
      _(g, h);
    };
    W(c, (g) => {
      t.devices.length ? g(u) : g(d, -1);
    });
  }
  _(n, i), Dt();
}
Bt(["click"]);
const xc = 40;
function ag(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const $a = (n) => n.trim().split(/\s+/).join(" ");
function rg(n, t, a, r) {
  return r.size ? { action: "name", name: $a(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: $a(n), grp: t.grp };
}
const sg = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function og(n) {
  return sg.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function kc(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function si(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var lg = /* @__PURE__ */ M('<button type="button"> <span class="svelte-1wjmhws"> </span></button>'), ig = /* @__PURE__ */ M(' <a target="_blank" rel="noopener" class="svelte-1wjmhws">Look through them</a>', 1), cg = /* @__PURE__ */ M('<p class="failed svelte-1wjmhws" role="alert"> </p>'), ug = /* @__PURE__ */ M('<form autocomplete="off" class="svelte-1wjmhws"><label class="field svelte-1wjmhws"><span class="svelte-1wjmhws">Name</span> <input placeholder="Who it is for" maxlength="60" autocomplete="off" class="svelte-1wjmhws"/></label> <fieldset class="svelte-1wjmhws"><legend class="svelte-1wjmhws">Photos of</legend> <div class="people svelte-1wjmhws"></div> <label class="check svelte-1wjmhws"><input type="checkbox" class="svelte-1wjmhws"/> <span> <small class="svelte-1wjmhws">Some of these can be photos of somebody else.</small></span></label> <p aria-live="polite" class="svelte-1wjmhws"><!></p></fieldset> <label class="field svelte-1wjmhws"><span class="svelte-1wjmhws"> </span> <span class="with svelte-1wjmhws"><input class="mono svelte-1wjmhws" name="account-password" maxlength="1024" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="long"/> <button type="button" class="svelte-1wjmhws">Suggest</button></span></label> <p id="long"> </p> <!> <div class="row svelte-1wjmhws"><button class="go svelte-1wjmhws"> </button> <button type="button" class="svelte-1wjmhws">Cancel</button></div></form>');
function Sc(n, t) {
  It(t, !0);
  let a = re(t, "account", 3, null), r = re(t, "busy", 3, !1), s = re(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ J(qt(o?.name ?? "")), i = /* @__PURE__ */ J(qt(o?.people.filter((Z) => t.people.some((we) => we.id === Z)) ?? [])), c = /* @__PURE__ */ J(qt(o?.unsure ?? !1)), u = /* @__PURE__ */ J(qt(o ? "" : wc())), d = /* @__PURE__ */ J(
    null
    // how many photographs that is: `{sure, all}`
  );
  const g = /* @__PURE__ */ q(() => e(i).join(",")), h = /* @__PURE__ */ q(() => e(u) !== "" && e(u).length < t.shortest), w = /* @__PURE__ */ q(() => $a(e(l)) && e(i).length && !e(h) && (o || e(u))), k = (Z) => `${ft(Z)} ${Z === 1 ? "photo" : "photos"}`;
  zt(() => {
    const Z = e(g);
    if (m(d, null), !Z) return;
    let we = !0;
    return Yt.accountPhotos(Z).then(
      (ce) => we && m(d, ce),
      () => {
      }
      // the number is only not shown
    ), () => we = !1;
  });
  const b = (Z) => m(
    i,
    e(i).includes(Z) ? e(i).filter((we) => we !== Z) : [...e(i), Z],
    !0
  );
  function p(Z) {
    Z.preventDefault(), !(!e(w) || r()) && t.onsave({
      ...o && { id: o.id },
      name: $a(e(l)),
      people: e(i),
      unsure: e(c),
      ...e(u) && { password: e(u) }
    });
  }
  var y = ug(), S = f(y), E = v(f(S), 2);
  dl(E, !o);
  var R = v(S, 2), L = v(f(R), 2);
  _t(L, 21, () => t.people, (Z) => Z.id, (Z, we) => {
    const ce = /* @__PURE__ */ q(() => e(i).includes(e(we).id));
    var me = lg();
    let Je;
    var et = f(me), De = v(et), Oe = f(De);
    I(
      (Ze) => {
        ve(me, "aria-pressed", e(ce)), Je = Xe(me, 1, "svelte-1wjmhws", null, Je, { on: e(ce) }), C(et, e(we).name), C(Oe, Ze);
      },
      [
        () => ft(e(c) ? e(we).all : e(we).sure)
      ]
    ), V("click", me, () => b(e(we).id)), _(Z, me);
  });
  var T = v(L, 2), z = f(T), j = v(z, 2), D = f(j), A = v(T, 2), U = f(A);
  {
    var N = (Z) => {
      var we = fn("Choose one or more people. A photo is shown if any of them is in it.");
      _(Z, we);
    }, H = (Z) => {
      var we = ig(), ce = Ge(we), me = v(ce);
      I(
        (Je) => {
          C(ce, `They will see ${Je ?? ""}. `), ve(me, "href", `/?person=${e(g) ?? ""}`);
        },
        [
          () => k(e(c) ? e(d).all : e(d).sure)
        ]
      ), _(Z, we);
    }, F = (Z) => {
      var we = fn(" ");
      _(Z, we);
    };
    W(U, (Z) => {
      e(i).length ? e(d) ? Z(H, 1) : Z(F, -1) : Z(N);
    });
  }
  var te = v(R, 2), ie = f(te), $ = f(ie), se = v(ie, 2), ge = f(se), G = v(ge, 2), K = v(te, 2);
  let ee;
  var X = f(K), be = v(K, 2);
  {
    var ye = (Z) => {
      var we = cg(), ce = f(we);
      I(() => C(ce, s())), _(Z, we);
    };
    W(be, (Z) => {
      s() && Z(ye);
    });
  }
  var ue = v(be, 2), fe = f(ue), pe = f(fe), qe = v(fe, 2);
  I(
    (Z) => {
      C(D, `Include matches that are less sure${Z ?? ""} `), C($, o ? "New password" : "Password"), ve(ge, "placeholder", o ? "Unchanged" : ""), ee = Xe(K, 1, "svelte-1wjmhws", null, ee, { failed: e(h) }), C(X, `At least ${t.shortest ?? ""} characters${o && e(u) ? ". It signs them out everywhere, until they use the new one" : ""}.`), fe.disabled = !e(w) || r(), C(pe, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${ft(e(d).all - e(d).sure)} more` : ""
    ]
  ), Lt("submit", y, p), gs(E, () => e(l), (Z) => m(l, Z)), oh(z, () => e(c), (Z) => m(c, Z)), gs(ge, () => e(u), (Z) => m(u, Z)), V("click", G, () => m(u, wc(), !0)), V("click", qe, function(...Z) {
    t.oncancel?.apply(this, Z);
  }), _(n, y), Dt();
}
Bt(["click"]);
var dg = /* @__PURE__ */ M('<p class="ended svelte-9lrgvc"> </p>'), fg = /* @__PURE__ */ M('<div role="status"><!></div>'), vg = /* @__PURE__ */ M('<p class="failed svelte-9lrgvc" role="alert"> </p>'), hg = /* @__PURE__ */ M('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To try it yourself, use a private window. Signing in as them here removes the photos kept on this device.</p></section>'), gg = /* @__PURE__ */ M('<p class="svelte-9lrgvc">Loading…</p>'), pg = /* @__PURE__ */ M('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), mg = /* @__PURE__ */ M("<button>New account</button>"), wg = /* @__PURE__ */ M('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!>', 1), _g = /* @__PURE__ */ M('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>Change</button> <button>Remove</button></div> <!> <!>', 1), bg = /* @__PURE__ */ M('<li class="svelte-9lrgvc"><!></li>'), yg = /* @__PURE__ */ M(
  `<!> <ul class="svelte-9lrgvc"><li class="svelte-9lrgvc"><div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc">You</strong><span class="svelte-9lrgvc">All your photos</span></div></div> <!> <!></li> <!></ul> <p class="after svelte-9lrgvc">A device you sign out can no longer load anything from the gallery. The photos it keeps are locked the next
      time it reaches the gallery. Until then, someone who can unlock the device can still see those.</p>`,
  1
), xg = /* @__PURE__ */ M('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function kg(n, t) {
  It(t, !0);
  const a = (N, H = Zt) => {
    var F = fg(), te = f(F);
    {
      var ie = ($) => {
        var se = dg(), ge = f(se);
        I(() => C(ge, e(u).said)), _($, se);
      };
      W(te, ($) => {
        e(u)?.id === H() && $(ie);
      });
    }
    _(N, F);
  };
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(""), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), c = /* @__PURE__ */ J(!1), u = /* @__PURE__ */ J(null);
  const d = (N) => `${ft(N)} ${N === 1 ? "photo" : "photos"}`, g = location.origin;
  bn(async () => {
    try {
      m(r, await Yt.accounts());
    } catch (N) {
      m(s, bc(N, 0), !0);
    }
  });
  async function h(N) {
    if (e(o)) return !1;
    m(o, !0), m(s, "");
    try {
      return m(r, await Yt.account(N)), !0;
    } catch (H) {
      return m(s, bc(H, e(r).shortest), !0), !1;
    } finally {
      m(o, !1);
    }
  }
  async function w(N) {
    await h({ action: "save", ...N }) && (m(l, null), m(c, !1), m(i, N.password ? { name: N.name, password: N.password } : null), scrollTo(0, 0));
  }
  function k(N) {
    m(s, ""), m(u, null), m(i, null), m(l, N, !0);
  }
  async function b(N) {
    confirm(`Remove ${N.name}? They are signed out and their password stops working.`) && (m(i, null), m(u, null), await h({ action: "remove", id: N.id }));
  }
  async function p(N, H) {
    if (m(u, null), !await h({
      action: "sign-out",
      ...H ? { session: H.id } : N && { id: N.id }
    })) return;
    const F = H ? H.device || "The device" : N ? `${N.name}, on every device,` : "Every other device", te = N ? "Their password still works. To keep them out, change it or remove the account." : "Your password still works. If somebody else may know it, change it on your computer.";
    m(u, { id: N?.id ?? "", said: `${F} is signed out. ${te}` });
  }
  async function y() {
    try {
      await navigator.clipboard.writeText(Zh(g, e(i).password)), m(c, !0);
    } catch {
      m(s, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var S = xg(), E = Ge(S);
  Eo(E, { title: "Accounts" });
  var R = v(E, 2), L = f(R);
  {
    var T = (N) => {
      var H = vg(), F = f(H);
      I(() => C(F, e(s))), _(N, H);
    };
    W(L, (N) => {
      e(s) && !e(l) && N(T);
    });
  }
  var z = v(L, 2);
  {
    var j = (N) => {
      var H = hg(), F = f(H), te = f(F), ie = v(F, 4), $ = v(f(ie), 2), se = f($), ge = v($, 4), G = f(ge), K = v(ie, 2), ee = f(K), X = f(ee), be = v(ee, 2);
      I(() => {
        C(te, `${e(i).name ?? ""} can sign in now`), C(se, g), C(G, e(i).password), C(X, e(c) ? "Copied" : "Copy both");
      }), V("click", ee, y), V("click", be, () => m(i, null)), _(N, H);
    };
    W(z, (N) => {
      e(i) && N(j);
    });
  }
  var D = v(z, 2);
  {
    var A = (N) => {
      var H = ta(), F = Ge(H);
      {
        var te = (ie) => {
          var $ = gg();
          _(ie, $);
        };
        W(F, (ie) => {
          e(s) || ie(te);
        });
      }
      _(N, H);
    }, U = (N) => {
      var H = yg(), F = Ge(H);
      {
        var te = (ee) => {
          var X = pg();
          _(ee, X);
        }, ie = (ee) => {
          var X = wg(), be = Ge(X), ye = v(f(be), 2);
          {
            var ue = (qe) => {
              var Z = mg();
              V("click", Z, () => k("new")), _(qe, Z);
            };
            W(ye, (qe) => {
              e(l) !== "new" && qe(ue);
            });
          }
          var fe = v(be, 4);
          {
            var pe = (qe) => {
              Sc(qe, {
                get people() {
                  return e(r).people;
                },
                get shortest() {
                  return e(r).shortest;
                },
                get busy() {
                  return e(o);
                },
                get failed() {
                  return e(s);
                },
                onsave: w,
                oncancel: () => m(l, null)
              });
            };
            W(fe, (qe) => {
              e(l) === "new" && qe(pe);
            });
          }
          _(ee, X);
        };
        W(F, (ee) => {
          e(r).people.length ? ee(ie, -1) : ee(te);
        });
      }
      var $ = v(F, 2), se = f($), ge = v(f(se), 2);
      yc(ge, {
        get devices() {
          return e(r).devices;
        },
        get busy() {
          return e(o);
        },
        onend: (ee) => p(null, ee),
        onendall: () => p(null, null)
      });
      var G = v(ge, 2);
      a(G, () => "");
      var K = v(se, 2);
      _t(K, 17, () => e(r).accounts, (ee) => ee.id, (ee, X) => {
        var be = bg(), ye = f(be);
        {
          var ue = (pe) => {
            Sc(pe, {
              get account() {
                return e(X);
              },
              get people() {
                return e(r).people;
              },
              get shortest() {
                return e(r).shortest;
              },
              get busy() {
                return e(o);
              },
              get failed() {
                return e(s);
              },
              onsave: w,
              oncancel: () => m(l, null)
            });
          }, fe = (pe) => {
            var qe = _g(), Z = Ge(qe), we = f(Z), ce = f(we), me = f(ce), Je = v(ce, 2), et = f(Je), De = v(we, 2), Oe = v(De, 2), Ze = v(Z, 2);
            yc(Ze, {
              get devices() {
                return e(X).devices;
              },
              get busy() {
                return e(o);
              },
              onend: (Ye) => p(e(X), Ye),
              onendall: () => p(e(X), null)
            });
            var Te = v(Ze, 2);
            a(Te, () => e(X).id), I(
              (Ye, rt) => {
                C(me, e(X).name), C(et, `${Ye ?? ""} · ${rt ?? ""}`), De.disabled = e(o), Oe.disabled = e(o);
              },
              [
                () => Vh(e(X).people, e(r).people) || "Nobody who is still named",
                () => d(e(X).photos)
              ]
            ), V("click", De, () => k(e(X).id)), V("click", Oe, () => b(e(X))), _(pe, qe);
          };
          W(ye, (pe) => {
            e(l) === e(X).id ? pe(ue) : pe(fe, -1);
          });
        }
        _(ee, be);
      }), _(N, H);
    };
    W(D, (N) => {
      e(r) === null ? N(A) : N(U, -1);
    });
  }
  _(n, S), Dt();
}
Bt(["click"]);
const [Sg, Mg] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function mr(n, t = "long") {
  return (t === "long" ? Sg : Mg).format(gl(n));
}
const Eg = new Intl.DateTimeFormat(void 0, { month: "long" }), Ii = new Intl.DateTimeFormat(void 0, { month: "short" }), Tg = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Td = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function gl(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function Ag(n) {
  return n ? { name: Ii.format(gl(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function Rg(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = gl(n);
  return {
    month: Ii.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Td.format(a)
  };
}
function Pg(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = gl(n), s = n.slice(0, 4), o = Tg.format(r), l = Td.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Eg : Ii).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Di = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Ad = "photos.days";
function zg() {
  const n = localStorage.getItem(Ad);
  return Di.some(({ value: t }) => t === n) ? n : "above";
}
function Og(n) {
  return localStorage.setItem(Ad, n), n;
}
async function cr(n, t) {
  let a;
  try {
    a = await fetch(`/api/import${n}`, t === void 0 ? {} : {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(t)
    });
  } catch {
    throw new Error("The photo library is not answering. Is it still running?");
  }
  const r = await a.json().catch(() => ({}));
  if (!a.ok) throw new Error(r.error ?? `Something went wrong (${a.status}).`);
  return r;
}
const Mc = 2e3, Ra = {
  status: () => cr(""),
  drives: () => cr("/drives"),
  shots: () => cr("/shots"),
  pick: () => cr("/pick", {}),
  scan: (n) => cr("/scan", n === void 0 ? {} : { source: n }),
  add: () => cr("/add", {}),
  stop: () => cr("/stop", {}),
  drop: () => cr("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += Mc)
      await cr("/choose", { [n]: t.slice(a, a + Mc) });
  }
}, oi = (n) => `/api/import/t/${n.s}.webp`, Lg = (n) => `/api/import/p/${n.s}.webp`, Cg = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, $o = (n) => Cg[n.hint], Rd = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", li = (n) => n ? mr(n) : "No reliable date";
function Ng(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function pl(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const ii = (n, t, a = t + "s") => `${ft(n)} ${n === 1 ? t : a}`, ci = (n, t) => [n && ii(n, "photo"), t && ii(t, "video")].filter(Boolean).join(" and ");
var Ig = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), Dg = /* @__PURE__ */ M("<section><!> <!></section>");
function ji(n, t) {
  let a = re(t, "title", 3, ""), r = re(t, "middle", 3, !1);
  var s = Dg();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Ig(), g = f(d);
      I(() => C(g, a())), _(u, d);
    };
    W(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  Mo(c, () => t.children), Rn(s, (u) => Pn?.(u)), I(() => o = Xe(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), _(n, s);
}
var jg = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), Fg = /* @__PURE__ */ Zn('<path d="m15 25 6.5 6.5L34 18"></path>'), Bg = /* @__PURE__ */ Zn('<path d="M24 14v13M24 33.5v.1"></path>'), Hg = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), qg = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Ug = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Wg = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), Yg = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Kg = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Gg = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Xg(n, t) {
  It(t, !0);
  const a = (i) => {
    var c = jg(), u = f(c);
    I(
      (d) => {
        ve(c, "title", t.batch.source), C(u, d);
      },
      [() => pl(t.batch.source)]
    ), _(i, c);
  }, r = /* @__PURE__ */ q(() => t.batch.summary), s = /* @__PURE__ */ q(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ q(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ q(() => [
    [
      "Added",
      ci(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && na(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && ft(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && ft(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && ft(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && ft(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && ft(e(s))
    ]
  ].filter((i) => i[1]));
  ji(n, {
    middle: !0,
    children: (i, c) => {
      var u = Gg(), d = Ge(u);
      let g;
      var h = v(f(d));
      {
        var w = (j) => {
          var D = Fg();
          _(j, D);
        }, k = (j) => {
          var D = Bg();
          _(j, D);
        };
        W(h, (j) => {
          e(r).complete ? j(w) : j(k, -1);
        });
      }
      var b = v(d, 2);
      {
        var p = (j) => {
          var D = Hg(), A = v(Ge(D), 2), U = v(f(A));
          a(U), _(j, D);
        }, y = (j) => {
          var D = qg(), A = v(Ge(D), 2), U = f(A);
          a(U), _(j, D);
        }, S = (j) => {
          var D = Yg(), A = v(Ge(D), 2), U = f(A), N = v(U);
          a(N);
          var H = v(N), F = v(A, 2), te = f(F);
          _t(te, 17, () => e(r).problems, (se) => se.name + se.why, (se, ge) => {
            var G = Ug(), K = f(G), ee = f(K), X = v(K, 2), be = f(X);
            I(() => {
              C(ee, e(ge).name), C(be, e(ge).why);
            }), _(se, G);
          });
          var ie = v(te, 2);
          {
            var $ = (se) => {
              var ge = Wg(), G = f(ge);
              I((K) => C(G, `and ${K ?? ""} more`), [
                () => ft(e(r).problem_count - e(r).problems.length)
              ]), _(se, ge);
            };
            W(ie, (se) => {
              e(r).problem_count > e(r).problems.length && se($);
            });
          }
          I(
            (se) => {
              C(U, `${se ?? ""} in `), C(H, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ii(e(r).problem_count, "file")]
          ), _(j, D);
        };
        W(b, (j) => {
          e(r).complete ? j(p) : e(r).checked ? j(S, -1) : j(y, 1);
        });
      }
      var E = v(b, 2);
      _t(E, 21, () => e(l), ([j, D]) => j, (j, D) => {
        var A = /* @__PURE__ */ q(() => cs(e(D), 2));
        let U = () => e(A)[0], N = () => e(A)[1];
        var H = Kg(), F = f(H), te = f(F), ie = v(F), $ = f(ie);
        I(() => {
          C(te, U()), C($, N());
        }), _(j, H);
      });
      var R = v(E, 2), L = f(R), T = v(L, 2), z = f(T);
      I(() => {
        g = Xe(d, 0, "mark svelte-7wjaef", null, g, { bad: !e(r).complete }), C(z, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), V("click", L, function(...j) {
        t.onread?.apply(this, j);
      }), V("click", T, () => {
        t.onread(), location.assign("/");
      }), _(i, u);
    },
    $$slots: { default: !0 }
  }), Dt();
}
Bt(["click"]);
const ea = (
  /** @type {any} */
  globalThis.photosApp ?? null
), as = [];
ea && addEventListener("photosback", () => {
  const n = as.pop();
  ea.over(as.length), n?.();
});
function Vg(n) {
  const t = () => n();
  return as.push(t), ea.over(as.length), () => {
    const a = as.indexOf(t);
    a < 0 || (as.splice(a, 1), ea.over(as.length));
  };
}
function mo(n) {
  if (ea) return Vg(n);
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const Jg = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function ml(n) {
  const t = (
    /** @type {HTMLElement} */
    n.target
  ), a = (
    /** @type {HTMLElement} */
    n.currentTarget
  );
  if (t instanceof HTMLInputElement && n.key !== "ArrowDown") return;
  const s = t.closest("[data-col]") ?? a.querySelector("[data-col]");
  if (!s) return;
  const o = eo(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = Jg[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = eo(d)[eo(d).indexOf(t) + u];
    else if (d) {
      const g = eo(d);
      i = o[o.indexOf(u > 0 ? g[g.length - 1] : g[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const g = [...a.querySelectorAll("[data-col]")], h = g[g.indexOf(s) + u], w = h ? eo(h) : [];
      i = w.find((k) => k.dataset.current === "true") ?? w[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function eo(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function el(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Fs(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var Zg = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), Qg = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Fi(n, t) {
  It(t, !0);
  let a = re(t, "items", 19, () => []), r = re(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), o = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(0);
  zt(() => {
    m(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), m(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), bn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), bn(() => mo(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = Qg();
  Lt("pointerdown", _n, (d) => e(s) && !e(s).contains(d.target) && r()()), Lt("scroll", _n, () => r()()), Lt("blur", _n, () => r()()), Lt("keydown", _n, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  _t(c, 21, a, (d) => d.label, (d, g) => {
    var h = Zg(), w = f(h), k = f(w);
    I(() => C(k, e(g).label)), V("click", h, () => i(e(g))), _(d, h);
  }), Gn(c, (d) => m(s, d), () => e(s)), Rn(c, (d) => Pn?.(d)), I(() => u = Jt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), V("keydown", c, function(...d) {
    ml?.apply(this, d);
  }), V("contextmenu", c, (d) => d.preventDefault()), ka(1, c, () => el, () => ({ duration: 140 })), ka(2, c, () => el, () => ({ duration: 90 })), _(n, c), Dt();
}
Bt(["keydown", "contextmenu", "click"]);
var $g = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), ep = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Rl(n, t) {
  It(t, !0);
  let a = re(t, "no", 3, "Keep reviewing"), r = re(t, "lasting", 3, !1), s = /* @__PURE__ */ J(void 0);
  zt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = ep(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  Mo(u, () => t.children);
  var d = v(u, 2), g = f(d);
  {
    var h = (p) => {
      var y = $g(), S = f(y);
      I(() => C(S, a())), V("click", y, function(...E) {
        t.onno?.apply(this, E);
      }), _(p, y);
    };
    W(g, (p) => {
      a() && p(h);
    });
  }
  var w = v(g, 2);
  let k;
  var b = f(w);
  Rn(o, (p) => Pn?.(p)), Gn(o, (p) => m(s, p), () => e(s)), I(() => {
    ve(o, "aria-label", t.title), C(c, t.title), k = Xe(w, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), C(b, t.yes);
  }), Lt("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), V("click", o, (p) => p.target === e(s) && t.onno()), V("keydown", o, (p) => p.stopPropagation()), V("click", w, function(...p) {
    t.onyes?.apply(this, p);
  }), _(n, o), Dt();
}
Bt(["click", "keydown"]);
const Zr = 236, tp = 300, Ts = 6, Ho = 8, ui = 12, np = 42, Ec = 58, Pd = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function zd(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: Rd(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function ap(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = Tc(a, s, r, t)), s = [];
  }, l = zd(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((g) => g.index ?? []));
    a.push({ day: i, top: r, height: Ec, indices: u }), r += Ec;
    for (const d of c) {
      const g = { unit: d, items: d.items, first: !0, last: !0 };
      if (Qr([g], t) < Zr * 0.8) {
        o();
        const k = [[]];
        for (const p of d.items)
          Qr([{ unit: d, items: k.at(-1) }], t) <= Zr && k.push([]), k.at(-1).push(p);
        const b = Qr([{ unit: d, items: k[0] }], t);
        k.forEach((p, y) => {
          const S = y === k.length - 1;
          r = Tc(a, [{ unit: d, items: p, first: !y, last: S }], r, t, b);
        });
        continue;
      }
      const h = Qr(s, t), w = Qr([...s, g], t);
      s.length && w < Zr && Zr / w > h / Zr && o(), s.push(g), Qr(s, t) <= Zr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const zs = (n) => n.unit.items.length > 1;
function Od(n, t) {
  return zs(n) || zs(t) ? ui : Ts;
}
function Qr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Ts * (s.items.length - 1) + (zs(s) ? Ho * 2 : 0), o && (a -= Od(n[o - 1], s));
    for (const l of s.items) r += Pd(l);
  }), r ? a / r : 1 / 0;
}
function Tc(n, t, a, r, s = 0) {
  const o = Qr(t, r), l = s ? Math.min(o, s) : o <= tp ? o : Zr, i = Math.round(l), c = t.some(zs), { first: u, last: d } = t[0], g = c && u ? np : 0, h = d ? Ho : Ts;
  c && n.at(-1)?.panels?.length === 0 && (a += ui - Ts);
  const w = [], k = [];
  let b = 0;
  t.forEach((y, S) => {
    S && (b += Od(t[S - 1], y));
    const E = Math.round(b);
    if (zs(y) && (b += Ho), y.items.forEach((R, L) => {
      L && (b += Ts);
      const T = Math.round(b);
      b += Pd(R) * l, w.push({ index: R.index, twin: R.twin, x: T, y: g, w: Math.round(b) - T, h: i });
    }), zs(y)) {
      b += Ho;
      const { g: R, size: L } = y.unit, T = s ? r : Math.round(b) - E;
      k.push({ g: R, size: L, x: E, w: T, h: g + i + h, label: u, last: d });
    }
  });
  const p = g + i + (c ? h : 0);
  return n.push({ top: a, height: p, tiles: w, panels: k }), a + p + (c ? d ? ui : 0 : Ts);
}
function rp(n, t, a) {
  const r = n.filter((c) => c.tiles).map((c) => c.tiles.filter((u) => u.index !== void 0)).filter((c) => c.length), s = r.findIndex((c) => c.some((u) => u.index === t));
  if (s < 0) return r[0]?.[0].index ?? null;
  if (a === "ArrowLeft" || a === "ArrowRight") {
    const c = r.flat(), u = c.findIndex((d) => d.index === t) + (a === "ArrowRight" ? 1 : -1);
    return c[u]?.index ?? t;
  }
  const o = r[s + (a === "ArrowDown" ? 1 : -1)];
  if (!o) return t;
  const l = r[s].find((c) => c.index === t), i = (c) => c.x + c.w / 2;
  return o.reduce(
    (c, u) => Math.abs(i(u) - i(l)) < Math.abs(i(c) - i(l)) ? u : c
  ).index;
}
function sp(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function Pl(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const qo = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function Ld(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const op = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Ac(n, t, a, r = Ld(t)) {
  const s = t.filter((l) => qo[n].has(l, r, a)), o = zd(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function lp(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function Bi(n) {
  try {
    const t = Uint8Array.from(atob(n), (N) => N.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, g = r >> 15, h = Math.max(3, g ? c ? 5 : 7 : r & 7), w = Math.max(3, g ? r & 7 : c ? 5 : 7);
    let k = c ? 6 : 5, b = 0;
    const p = (N, H, F) => {
      const te = [];
      for (let ie = 0; ie < H; ie++)
        for (let $ = ie ? 0 : 1; $ * H < N * (H - ie); $++) {
          const se = t[k + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          te.push((se / 7.5 - 1) * F);
        }
      return te;
    }, y = p(h, w, i), S = p(3, 3, u * 1.25), E = p(3, 3, d * 1.25), R = h / w, L = Math.max(1, Math.round(R > 1 ? 32 : 32 * R)), T = Math.max(1, Math.round(R > 1 ? 32 / R : 32)), z = document.createElement("canvas");
    z.width = L, z.height = T;
    const j = z.getContext("2d", { willReadFrequently: !0 }), D = j.createImageData(L, T), A = [], U = [];
    for (let N = 0, H = 0; N < T; N++)
      for (let F = 0; F < L; F++, H += 4) {
        let te = s, ie = o, $ = l;
        for (let K = 0; K < h; K++) A[K] = Math.cos(Math.PI / L * (F + 0.5) * K);
        for (let K = 0; K < w; K++) U[K] = Math.cos(Math.PI / T * (N + 0.5) * K);
        for (let K = 0, ee = 0; K < w; K++)
          for (let X = K ? 0 : 1; X * w < h * (w - K); X++, ee++)
            te += y[ee] * A[X] * U[K] * 2;
        for (let K = 0, ee = 0; K < 3; K++)
          for (let X = K ? 0 : 1; X < 3 - K; X++, ee++) {
            const be = A[X] * U[K] * 2;
            ie += S[ee] * be, $ += E[ee] * be;
          }
        const se = te - 2 / 3 * ie, ge = (3 * te - se + $) / 2, G = ge - $;
        D.data[H] = Math.max(0, Math.min(255, Math.round(255 * ge))), D.data[H + 1] = Math.max(0, Math.min(255, Math.round(255 * G))), D.data[H + 2] = Math.max(0, Math.min(255, Math.round(255 * se))), D.data[H + 3] = 255;
      }
    return j.putImageData(D, 0, 0), z.toDataURL();
  } catch {
    return null;
  }
}
var ip = /* @__PURE__ */ M("<span> </span>"), cp = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), up = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function dp(n, t) {
  It(t, !0);
  const a = /* @__PURE__ */ q(() => [
    t.best && "Best",
    $o(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = up();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  _t(c, 20, () => e(a), (w) => w, (w, k) => {
    var b = ip();
    let p;
    var y = f(b);
    I(
      (S) => {
        p = Xe(b, 1, "svelte-1q5l86f", null, p, S), C(y, k);
      },
      [
        () => ({ best: k === "Best", hint: k === $o(t.shot) })
      ]
    ), _(w, b);
  });
  var u = v(c, 2), d = f(u);
  {
    var g = (w) => {
      var k = fn("Discard");
      _(w, k);
    }, h = (w) => {
      var k = cp(), b = Ge(k), p = f(b);
      I(() => C(p, t.shot.old ? "Turned down before" : "Discarded")), _(w, k);
    };
    W(d, (w) => {
      t.kept ? w(g) : w(h, -1);
    });
  }
  I(
    (w, k) => {
      s = Xe(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ve(r, "data-shot", t.shot.s), ve(r, "data-at", t.box.index), o = Jt(r, "", o, w), ve(l, "aria-label", t.shot.files[0]), ve(i, "src", k), ve(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${Bi(t.shot.th)})` : null
      }),
      () => oi(t.shot)
    ]
  ), V("contextmenu", r, function(...w) {
    t.onmenu?.apply(this, w);
  }), V("click", l, function(...w) {
    t.onopen?.apply(this, w);
  }), V("click", u, function(...w) {
    t.onflip?.apply(this, w);
  }), _(n, r), Dt();
}
Bt(["contextmenu", "click"]);
var fp = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), vp = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), hp = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), gp = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), pp = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), mp = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), wp = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), _p = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), bp = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function yp(n, t) {
  It(t, !0);
  const a = 15, r = /* @__PURE__ */ q(() => t.members[t.index]), s = /* @__PURE__ */ q(() => e(r).twin ?? t.group.find((ce) => ce.twin)?.twin), o = /* @__PURE__ */ q(() => {
    const ce = t.members.findIndex((De) => De.g === e(r).g), me = t.members.filter((De) => De.g === e(r).g).length, Je = me > a ? t.index : ce + Math.floor((me - 1) / 2), et = Math.max(0, Math.min(Je - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(et, et + a).map((De, Oe) => ({ item: De, at: et + Oe }));
  }), l = /* @__PURE__ */ q(() => t.members.map((ce, me) => ({ item: ce, at: me })).filter(({ item: ce, at: me }) => Math.abs(me - t.index) < 2 || ce.g === e(r).g && Math.abs(me - t.index) < 12));
  let i = /* @__PURE__ */ J(0), c = /* @__PURE__ */ J(0);
  function u(ce) {
    if (!ce.w || !ce.h) return { w: e(i), h: e(c) };
    const me = Math.min(e(i) / ce.w, e(c) / ce.h);
    return { w: Math.round(ce.w * me), h: Math.round(ce.h * me) };
  }
  let d = /* @__PURE__ */ J(null);
  zt(() => {
    e(d).showModal(), e(d).focus();
  });
  let g = /* @__PURE__ */ J(null);
  zt(() => {
    t.index, e(g)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = bp(), w = f(h), k = f(w), b = f(k), p = v(k, 2), y = f(p), S = v(p, 2);
  {
    var E = (ce) => {
      var me = fp(), Je = f(me);
      I((et) => C(Je, et), [() => $o(e(r))]), _(ce, me);
    }, R = /* @__PURE__ */ q(() => $o(e(r)));
    W(S, (ce) => {
      e(R) && ce(E);
    });
  }
  var L = v(S, 4), T = f(L), z = v(L, 2);
  Rn(z, (ce) => Pn?.(ce));
  var j = v(w, 2), D = f(j);
  Rn(D, (ce) => Pn?.(ce));
  var A = v(D, 2);
  let U;
  var N = f(A);
  _t(N, 21, () => e(l), ({ item: ce, at: me }) => ce.s, (ce, me) => {
    let Je = () => e(me).item, et = () => e(me).at;
    const De = /* @__PURE__ */ q(() => u(Je()));
    var Oe = vp();
    let Ze, Te;
    I(
      (Ye, rt) => {
        ve(Oe, "src", Ye), Ze = Xe(Oe, 1, "svelte-nogjv9", null, Ze, { now: et() === t.index }), Te = Jt(Oe, "", Te, rt);
      },
      [
        () => Lg(Je()),
        () => ({
          width: `${e(De).w ?? ""}px`,
          height: `${e(De).h ?? ""}px`,
          "background-image": `url(${oi(Je()) ?? ""})`
        })
      ]
    ), _(ce, Oe);
  });
  var H = v(N, 2);
  {
    var F = (ce) => {
      var me = hp();
      _(ce, me);
    };
    W(H, (ce) => {
      e(s) && ce(F);
    });
  }
  var te = v(A, 2);
  {
    var ie = (ce) => {
      const me = /* @__PURE__ */ q(() => u(e(s)));
      var Je = gp(), et = f(Je), De = f(et);
      let Oe;
      var Ze = v(et, 2), Te = f(Ze);
      I(
        (Ye) => {
          ve(De, "src", `/d/${e(s).s ?? ""}.webp?now`), Oe = Jt(De, "", Oe, {
            width: `${e(me).w ?? ""}px`,
            height: `${e(me).h ?? ""}px`
          }), C(Te, `Already in your library${Ye ?? ""}`);
        },
        [
          () => e(s).t ? `, ${li(e(s).t.slice(0, 10))}` : ""
        ]
      ), _(ce, Je);
    };
    W(te, (ce) => {
      e(s) && ce(ie);
    });
  }
  var $ = v(te, 2);
  Rn($, (ce) => Pn?.(ce));
  var se = v(j, 2), ge = f(se);
  _t(ge, 21, () => e(o), ({ item: ce, at: me }) => ce.s, (ce, me) => {
    let Je = () => e(me).item, et = () => e(me).at;
    var De = pp();
    let Oe;
    var Ze = f(De);
    I(
      (Te) => {
        Oe = Xe(De, 1, "small svelte-nogjv9", null, Oe, {
          now: et() === t.index,
          out: !t.kept[Je().s],
          linked: et() > 0 && t.members[et() - 1].g === Je().g
        }), ve(De, "aria-label", Je().files[0]), ve(Ze, "src", Te);
      },
      [() => oi(Je())]
    ), V("click", De, () => t.ongo(et() - t.index)), _(ce, De);
  }), Gn(ge, (ce) => m(g, ce), () => e(g));
  var G = v(ge, 2), K = f(G);
  {
    var ee = (ce) => {
      var me = wp(), Je = f(me);
      {
        var et = (Oe) => {
          var Ze = mp(), Te = v(Ge(Ze));
          I(() => C(Te, ` of ${t.group.length ?? ""}`)), _(Oe, Ze);
        }, De = (Oe) => {
          var Ze = fn();
          I((Te) => C(Ze, `${Te ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), _(Oe, Ze);
        };
        W(Je, (Oe) => {
          t.best ? Oe(et) : Oe(De, -1);
        });
      }
      _(ce, me);
    };
    W(K, (ce) => {
      t.group.length > 1 && ce(ee);
    });
  }
  var X = v(K, 2);
  let be;
  var ye = f(X), ue = v(X, 2), fe = f(ue), pe = v(fe), qe = f(pe), Z = v(ue, 2);
  {
    var we = (ce) => {
      var me = _p();
      V("click", me, function(...Je) {
        t.onbest?.apply(this, Je);
      }), _(ce, me);
    };
    W(Z, (ce) => {
      t.group.length > 1 && ce(we);
    });
  }
  Rn(G, (ce) => Pn?.(ce)), Gn(h, (ce) => m(d, ce), () => e(d)), I(
    (ce, me, Je, et) => {
      ve(h, "aria-label", e(r).files[0]), C(b, ce), C(y, `${me ?? ""}${Je ?? ""} · ${et ?? ""}`), C(T, `${t.index + 1} of ${t.members.length ?? ""}`), D.disabled = t.index === 0, U = Xe(A, 1, "svelte-nogjv9", null, U, { out: !t.kept[e(r).s] }), $.disabled = t.index === t.members.length - 1, be = Xe(X, 1, "state svelte-nogjv9", null, be, { gone: !t.kept[e(r).s] }), C(ye, t.kept[e(r).s] ? "Keeping" : "Discarded"), C(fe, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), C(qe, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => li(Rd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => na(e(r).bytes)
    ]
  ), Lt("cancel", h, (ce) => {
    ce.preventDefault(), t.onclose();
  }), Lt("wheel", h, (ce) => ce.preventDefault()), V("click", z, function(...ce) {
    t.onclose?.apply(this, ce);
  }), V("click", D, () => t.ongo(-1)), Ir(N, "clientWidth", (ce) => m(i, ce)), Ir(N, "clientHeight", (ce) => m(c, ce)), V("click", $, () => t.ongo(1)), V("click", ue, function(...ce) {
    t.onflip?.apply(this, ce);
  }), _(n, h), Dt();
}
Bt(["click"]);
var xp = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), kp = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Sp = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Mp = /* @__PURE__ */ M("<div><!></div>"), Ep = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Tp = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), Ap = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Rp = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), Pp = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), zp = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Rc = /* @__PURE__ */ M("<li> </li>"), Op = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Lp = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Cp = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), Np = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Ip = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Dp = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function jp(n, t) {
  It(t, !0);
  let a = re(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ J([]), o = /* @__PURE__ */ J(qt({})), l = /* @__PURE__ */ J(!1), i = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J("all"), u = /* @__PURE__ */ J([]), d = /* @__PURE__ */ J(
    0
    // what a key acts on
  ), g = /* @__PURE__ */ J(
    !1
    // drawn round it once a key has been used
  ), h = !1, w = /* @__PURE__ */ J(!1), k = /* @__PURE__ */ J(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ J([]), p = /* @__PURE__ */ J(
    null
    // `{x, y, shot}` under a right click
  ), y = /* @__PURE__ */ J(0), S = /* @__PURE__ */ J(0), E = /* @__PURE__ */ J(800), R = /* @__PURE__ */ J(56);
  const L = /* @__PURE__ */ q(() => Ld(e(s))), T = /* @__PURE__ */ q(() => new Set([...e(L).values()].filter((le) => le.length > 1).map((le) => Pl(le).s))), z = /* @__PURE__ */ q(() => ap(e(u), e(y))), j = /* @__PURE__ */ q(() => e(z).rows.filter((le) => le.top + le.height > e(S) - r && le.top < e(S) + e(E) + r)), D = /* @__PURE__ */ q(() => {
    const le = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ne of e(s))
      e(o)[ne.s] ? (le.keeping += 1, le.bytes += ne.bytes, ne.k === "video" && (le.videos += 1)) : ne.old || (le.discarding += 1);
    return le;
  }), A = /* @__PURE__ */ q(() => ci(e(D).keeping - e(D).videos, e(D).videos)), U = /* @__PURE__ */ q(() => Object.keys(qo).map((le) => [
    le,
    e(s).reduce((ne, Ae) => ne + (qo[le].has(Ae, e(L), e(o)) ? 1 : 0), 0)
  ]));
  async function N() {
    try {
      m(s, op((await Ra.shots()).shots)), m(o, Object.fromEntries(e(s).map((le) => [le.s, le.keep])), !0), e(l) ? m(u, Ac(e(c), e(s), e(o))) : await ie(F.view ?? e(c)), m(l, !0);
    } catch (le) {
      m(i, le.message, !0);
    }
  }
  const H = "photos.import.places";
  let F = {};
  const te = () => {
    e(l) && (F = {
      ...F,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(H, JSON.stringify(F)));
  };
  bn(() => {
    const le = JSON.parse(sessionStorage.getItem(H) ?? "{}");
    le.of === t.batch.created_at && (F = le), N();
  });
  async function ie(le) {
    te();
    const ne = le === e(c) && e(l) ? 0 : F[le] ?? 0;
    m(c, le, !0), m(u, Ac(le, e(s), e(o), e(L))), m(d, 0), m(g, h = !1, !0), await Nr(), scrollTo(0, ne);
  }
  let $ = Promise.resolve();
  function se(le) {
    for (const [ne, Ae] of le) e(o)[ne] = Ae;
    $ = $.then(async () => {
      try {
        for (const ne of [!0, !1]) {
          const Ae = le.filter((je) => je[1] === ne).map((je) => je[0]);
          Ae.length && await Ra.choose(ne ? "keep" : "discard", Ae);
        }
        m(i, "");
      } catch (ne) {
        await N(), m(i, `That was not saved. ${ne.message}`);
      }
    });
  }
  function ge(le) {
    const ne = le.filter(([Ae, je]) => e(o)[Ae.s] !== je).map(([Ae, je]) => [Ae.s, je]);
    return ne.length ? (m(b, [
      ...e(b),
      ne.map(([Ae, je]) => [Ae, !je])
    ]), se(ne), !0) : !1;
  }
  function G() {
    const le = e(b).at(-1);
    if (!le) return;
    m(b, e(b).slice(0, -1)), se(le);
    const ne = e(u).findIndex((Ae) => Ae.s === le[0][0]);
    ne >= 0 && ye(ne);
  }
  const K = (le, ne) => ge(e(L).get(le).map((Ae) => [Ae, ne]));
  function ee(le) {
    const ne = Pl(e(L).get(le));
    ge(e(L).get(le).map((Ae) => [Ae, Ae === ne])), e(w) && e(u).includes(ne) && ye(e(u).indexOf(ne));
  }
  function X(le) {
    m(d, le, !0), h = m(w, !0);
  }
  function be(le) {
    const ne = [
      { label: "Open", run: () => X(e(u).indexOf(le)) },
      {
        label: e(o)[le.s] ? "Discard" : "Keep",
        run: () => ge([[le, !e(o)[le.s]]])
      }
    ];
    return e(L).get(le.g).length < 2 ? ne : [
      ...ne,
      {
        label: "Keep only the best alike",
        run: () => ee(le.g)
      },
      { label: "Keep all alike", run: () => K(le.g, !0) },
      { label: "Discard all alike", run: () => K(le.g, !1) }
    ];
  }
  async function ye(le) {
    m(d, Math.min(Math.max(le, 0), e(u).length - 1), !0), m(g, h = !0, !0), e(
      w
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Nr();
    const ne = ue(e(d));
    if (!ne) return;
    const Ae = e(R) + 30;
    ne.top < scrollY ? scrollTo({ top: ne.top - 12 }) : ne.top + ne.height + Ae > scrollY + innerHeight - 90 && scrollTo({ top: ne.top + ne.height + Ae - innerHeight + 90 });
  }
  const ue = (le) => e(z).rows.find((ne) => ne.tiles?.some((Ae) => Ae.index === le));
  function fe() {
    const le = ue(e(d)), ne = le && le.top + e(R) + 30 - scrollY;
    return h && le && ne + le.height > e(R) && ne < innerHeight;
  }
  function pe(le) {
    if (!le.movementX && !le.movementY) return;
    const ne = le.target.closest("[data-shot]");
    ne && (m(d, Number(ne.dataset.at), !0), h = !0, m(g, !1));
  }
  function qe(le) {
    if (e(k) || e(p) || !e(u).length || le.altKey || le.metaKey) return;
    const ne = le.key.length === 1 ? le.key.toLowerCase() : le.key, Ae = e(u)[e(d)];
    if (le.ctrlKey) {
      if (ne !== "z") return;
      G();
    } else if (ne === "Escape") m(w, !1);
    else if (ne === "?") m(k, "keys");
    else if (ne === "u") G();
    else {
      if ((ne === "Enter" || ne === " ") && le.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Z.has(ne)) {
        if (!e(w) && !fe()) ye(ce());
        else if (e(w) && (ne === "ArrowUp" || ne === "ArrowDown"))
          ye(sp(e(u), e(d), ne === "ArrowDown" ? 1 : -1));
        else if (ne.startsWith("Arrow")) ye(rp(e(z).rows, e(d), ne));
        else if (ne === "Enter" || ne === " ")
          m(w, !e(w)), m(g, !0);
        else if (ne === "a") K(Ae.g, !0);
        else if (ne === "b") ee(Ae.g);
        else if (ne === "k") ge([[Ae, !0]]);
        else if ((ne === "x" || ne === "Delete") && le.shiftKey) K(Ae.g, !1);
        else if (ne === "x" || ne === "Delete") {
          const je = e(o)[Ae.s];
          ge([[Ae, !je]]), je && e(w) && ye(e(d) + 1);
        }
      } else return;
    }
    !e(w) && !le.ctrlKey && ne.length === 1 && m(g, h, !0), le.preventDefault();
  }
  const Z = /* @__PURE__ */ new Set([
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
  function we(le) {
    const ne = le.filter((Ae) => e(u)[Ae].k === "video").length;
    return ci(le.length - ne, ne);
  }
  function ce() {
    return e(z).rows.find((ne) => ne.tiles?.some((Ae) => Ae.index !== void 0) && ne.top >= scrollY)?.tiles.find((ne) => ne.index !== void 0).index ?? 0;
  }
  function me(le) {
    const ne = e(L).get(le.g), Ae = ne.filter((it) => e(o)[it.s]), je = le.size < ne.length ? `${le.size} of ${ne.length} alike` : `${ne.length} alike`;
    return {
      several: ne.length > 1,
      says: ne.length > 1 ? je : "Like one you have",
      twin: ne.length > 1 && ne.some((it) => it.twin) ? "and like one you have" : "",
      keeping: Ae.length < ne.length ? `keeping ${Ae.length ? ft(Ae.length) : "none"}` : "",
      best: Ae.length === 1 && Ae[0] === Pl(ne),
      all: Ae.length === ne.length,
      none: !Ae.length
    };
  }
  var Je = Dp();
  Lt("keydown", _n, qe), Lt("pagehide", _n, te);
  var et = Ge(Je);
  Eo(et, {
    wide: !0,
    get height() {
      return e(R);
    },
    set height(le) {
      m(R, le, !0);
    },
    children: (le, ne) => {
      var Ae = ta(), je = Ge(Ae);
      _t(je, 17, () => e(U), ([it, yt]) => it, (it, yt) => {
        var Be = /* @__PURE__ */ q(() => cs(e(yt), 2));
        let Le = () => e(Be)[0], ct = () => e(Be)[1];
        var ht = ta(), kt = Ge(ht);
        {
          var gt = (Q) => {
            var ke = xp();
            let He;
            var tt = f(ke), pt = v(tt), mt = f(pt);
            I(
              (ut) => {
                He = Xe(ke, 1, "menu", null, He, { on: e(c) === Le() }), ve(ke, "aria-pressed", e(c) === Le()), C(tt, `${qo[Le()].label ?? ""} `), C(mt, ut);
              },
              [() => ft(ct())]
            ), V("click", ke, () => ie(Le())), _(Q, ke);
          };
          W(kt, (Q) => {
            (ct() || Le() === "all" || Le() === e(c)) && Q(gt);
          });
        }
        _(it, ht);
      }), _(le, Ae);
    },
    $$slots: { default: !0 }
  });
  var De = v(et, 2);
  let Oe;
  var Ze = f(De);
  let Te;
  _t(Ze, 21, () => e(j), (le) => le.top, (le, ne) => {
    var Ae = ta(), je = Ge(Ae);
    {
      var it = (Be) => {
        var Le = Tp();
        let ct;
        var ht = f(Le);
        _t(ht, 17, () => e(ne).panels, (gt) => gt.x, (gt, Q) => {
          var ke = Mp();
          let He, tt;
          var pt = f(ke);
          {
            var mt = (ut) => {
              const At = /* @__PURE__ */ q(() => me(e(Q)));
              var Ce = Sp(), vt = Ge(Ce), jt = f(vt), Pt = f(jt), xt = v(jt, 2);
              {
                var Xt = (Ne) => {
                  var Ve = fn();
                  I(($e) => C(Ve, $e), [
                    () => [e(At).twin, e(At).keeping].filter(Boolean).join(", ")
                  ]), _(Ne, Ve);
                };
                W(xt, (Ne) => {
                  e(Q).w > 480 && Ne(Xt);
                });
              }
              var Se = v(vt, 2);
              {
                var Ee = (Ne) => {
                  var Ve = kp(), $e = Ge(Ve), st = v($e, 2), lt = v(st, 2);
                  I(() => {
                    $e.disabled = e(At).best, st.disabled = e(At).all, lt.disabled = e(At).none;
                  }), V("click", $e, () => ee(e(Q).g)), V("click", st, () => K(e(Q).g, !0)), V("click", lt, () => K(e(Q).g, !1)), _(Ne, Ve);
                };
                W(Se, (Ne) => {
                  e(At).several && Ne(Ee);
                });
              }
              I(() => C(Pt, e(At).says)), _(ut, Ce);
            };
            W(pt, (ut) => {
              e(Q).label && ut(mt);
            });
          }
          I(() => {
            He = Xe(ke, 1, "panel svelte-1bn1j5r", null, He, { first: e(Q).label, last: e(Q).last }), tt = Jt(ke, "", tt, {
              left: `${e(Q).x ?? ""}px`,
              width: `${e(Q).w ?? ""}px`,
              height: `${e(Q).h ?? ""}px`
            });
          }), _(gt, ke);
        });
        var kt = v(ht, 2);
        _t(kt, 17, () => e(ne).tiles, (gt) => gt.twin ? `twin ${gt.x}` : e(u)[gt.index].s, (gt, Q) => {
          var ke = ta(), He = Ge(ke);
          {
            var tt = (mt) => {
              var ut = Ep();
              let At;
              var Ce = f(ut);
              I(() => {
                At = Jt(ut, "", At, {
                  left: `${e(Q).x ?? ""}px`,
                  top: `${e(Q).y ?? ""}px`,
                  width: `${e(Q).w ?? ""}px`,
                  height: `${e(Q).h ?? ""}px`
                }), ve(Ce, "src", `/t/${e(Q).twin.s ?? ""}.webp?now`);
              }), _(mt, ut);
            }, pt = (mt) => {
              const ut = /* @__PURE__ */ q(() => e(u)[e(Q).index]);
              {
                let At = /* @__PURE__ */ q(() => e(T).has(e(ut).s)), Ce = /* @__PURE__ */ q(() => e(g) && e(d) === e(Q).index);
                dp(mt, {
                  get shot() {
                    return e(ut);
                  },
                  get box() {
                    return e(Q);
                  },
                  get kept() {
                    return e(o)[e(ut).s];
                  },
                  get best() {
                    return e(At);
                  },
                  get focused() {
                    return e(Ce);
                  },
                  onopen: () => X(e(Q).index),
                  onflip: () => ge([[e(ut), !e(o)[e(ut).s]]]),
                  onmenu: (vt) => {
                    vt.preventDefault(), m(d, e(Q).index, !0), m(p, { x: vt.clientX, y: vt.clientY, shot: e(ut) });
                  }
                });
              }
            };
            W(He, (mt) => {
              e(Q).twin ? mt(tt) : mt(pt, -1);
            });
          }
          _(gt, ke);
        }), I(() => ct = Jt(Le, "", ct, {
          top: `${e(ne).top ?? ""}px`,
          height: `${e(ne).height ?? ""}px`
        })), _(Be, Le);
      }, yt = (Be) => {
        var Le = Ap();
        let ct;
        var ht = f(Le), kt = v(ht), gt = f(kt);
        I(
          (Q, ke) => {
            ct = Jt(Le, "", ct, { top: `${e(ne).top ?? ""}px` }), C(ht, `${Q ?? ""} `), C(gt, ke);
          },
          [
            () => li(e(ne).day),
            () => we(e(ne).indices)
          ]
        ), _(Be, Le);
      };
      W(je, (Be) => {
        e(ne).tiles ? Be(it) : Be(yt, -1);
      });
    }
    _(le, Ae);
  });
  var Ye = v(Ze, 2);
  {
    var rt = (le) => {
      var ne = Rp(), Ae = f(ne);
      I(() => C(Ae, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), _(le, ne);
    };
    W(Ye, (le) => {
      e(l) && !e(u).length && le(rt);
    });
  }
  var bt = v(De, 2);
  {
    var Ie = (le) => {
      var ne = zp(), Ae = f(ne);
      {
        var je = (mt) => {
          var ut = Pp(), At = f(ut);
          I(() => C(At, e(i) || a())), _(mt, ut);
        };
        W(Ae, (mt) => {
          (e(i) || a()) && mt(je);
        });
      }
      var it = v(Ae, 2), yt = f(it);
      let Be;
      var Le = v(f(yt)), ct = f(Le), ht = v(Le, 4);
      let kt;
      var gt = f(ht), Q = v(yt, 2), ke = v(Q, 2), He = v(ke, 2), tt = v(He, 2), pt = f(tt);
      Rn(it, (mt) => Pn?.(mt)), I(
        (mt, ut, At) => {
          Be = Jt(yt, "", Be, mt), C(ct, ut), kt = Xe(ht, 1, "svelte-1bn1j5r", null, kt, { some: e(D).discarding }), C(gt, At), He.disabled = !e(b).length, tt.disabled = !e(l), C(pt, e(A) ? `Add ${e(A)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ft(e(s).length).length ?? ""}ch` }),
          () => ft(e(D).keeping),
          () => ft(e(D).discarding)
        ]
      ), V("click", Q, () => m(k, "cancel")), V("click", ke, () => m(k, "keys")), V("click", He, G), V("click", tt, () => m(k, "add")), _(le, ne);
    };
    W(bt, (le) => {
      (e(l) || e(i)) && le(Ie);
    });
  }
  var Qe = v(bt, 2);
  {
    var he = (le) => {
      {
        let ne = /* @__PURE__ */ q(() => be(e(p).shot));
        Fi(le, {
          get x() {
            return e(p).x;
          },
          get y() {
            return e(p).y;
          },
          get items() {
            return e(ne);
          },
          onclose: () => m(p, null)
        });
      }
    };
    W(Qe, (le) => {
      e(p) && le(he);
    });
  }
  var xe = v(Qe, 2);
  {
    var Re = (le) => {
      const ne = /* @__PURE__ */ q(() => e(L).get(e(u)[e(d)].g));
      {
        let Ae = /* @__PURE__ */ q(() => e(T).has(e(u)[e(d)].s));
        yp(le, {
          get members() {
            return e(u);
          },
          get index() {
            return e(d);
          },
          get kept() {
            return e(o);
          },
          get best() {
            return e(Ae);
          },
          get group() {
            return e(ne);
          },
          ongo: (je) => ye(e(d) + je),
          onflip: () => ge([
            [
              e(u)[e(d)],
              !e(o)[e(u)[e(d)].s]
            ]
          ]),
          onbest: () => ee(e(u)[e(d)].g),
          onclose: () => m(w, !1)
        });
      }
    };
    W(xe, (le) => {
      e(w) && e(u)[e(d)] && le(Re);
    });
  }
  var Ue = v(xe, 2);
  {
    var nt = (le) => {
      {
        let ne = /* @__PURE__ */ q(() => e(A) ? `Add ${e(A)}?` : "Finish without adding any?"), Ae = /* @__PURE__ */ q(() => e(A) ? `Add ${e(A)}` : "Finish");
        Rl(le, {
          get title() {
            return e(ne);
          },
          get yes() {
            return e(Ae);
          },
          onno: () => m(k, ""),
          onyes: async () => {
            m(k, ""), await $, t.onadd();
          },
          children: (je, it) => {
            var yt = Op(), Be = f(yt);
            {
              var Le = (ke) => {
                var He = Rc(), tt = f(He);
                I((pt) => C(tt, `${pt ?? ""} will be copied into the library.`), [() => na(e(D).bytes)]), _(ke, He);
              };
              W(Be, (ke) => {
                e(A) && ke(Le);
              });
            }
            var ct = v(Be, 2);
            {
              var ht = (ke) => {
                var He = Rc(), tt = f(He);
                I((pt) => C(tt, `The ${pt ?? ""} discarded will be remembered as turned down.`), [() => ft(e(D).discarding)]), _(ke, He);
              };
              W(ct, (ke) => {
                e(D).discarding && ke(ht);
              });
            }
            var kt = v(ct, 2), gt = v(f(kt)), Q = f(gt);
            I(
              (ke) => {
                ve(gt, "title", t.batch.source), C(Q, ke);
              },
              [() => pl(t.batch.source)]
            ), _(je, yt);
          },
          $$slots: { default: !0 }
        });
      }
    }, wt = (le) => {
      Rl(le, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => m(k, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (ne, Ae) => {
          var je = Lp();
          _(ne, je);
        },
        $$slots: { default: !0 }
      });
    }, Et = (le) => {
      Rl(le, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => m(k, ""),
        onyes: () => m(k, ""),
        children: (ne, Ae) => {
          var je = Ip(), it = Ge(je);
          _t(
            it,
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
            ([yt, Be]) => yt,
            (yt, Be) => {
              var Le = /* @__PURE__ */ q(() => cs(Be, 2));
              let ct = () => e(Le)[0], ht = () => e(Le)[1];
              var kt = Np(), gt = Ge(kt);
              _t(gt, 20, () => ct().split(" "), (He) => He, (He, tt) => {
                var pt = Cp(), mt = f(pt);
                I(() => C(mt, tt)), _(He, pt);
              });
              var Q = v(gt, 2), ke = f(Q);
              I(() => C(ke, ht())), _(yt, kt);
            }
          ), _(ne, je);
        },
        $$slots: { default: !0 }
      });
    };
    W(Ue, (le) => {
      e(k) === "add" ? le(nt) : e(k) === "cancel" ? le(wt, 1) : e(k) === "keys" && le(Et, 2);
    });
  }
  I(() => {
    Oe = Jt(De, "", Oe, { "padding-top": `${e(R) + 30}px` }), Te = Jt(Ze, "", Te, { height: `${e(z).height ?? ""}px` });
  }), ih("y", () => e(S), (le) => m(S, le, !0)), _d("innerHeight", (le) => m(E, le, !0)), V("pointermove", Ze, pe), Ir(Ze, "clientWidth", (le) => m(y, le)), _(n, Je), Dt();
}
Bt(["click", "pointermove"]);
var Fp = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Bp = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), Hp = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), qp = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Up(n, t) {
  It(t, !0);
  let a = re(t, "error", 3, ""), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // until the first answer
  ), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J(void 0);
  async function u() {
    m(s, (await Ra.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  bn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    m(o, !0), m(i, "");
    try {
      const h = (await Ra.pick()).path;
      h && (m(r, h, !0), await Nr(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      m(i, h.message, !0);
    } finally {
      m(o, !1);
    }
  }
  async function g(h) {
    m(l, h, !0), m(i, ""), await t.onscan(h), m(l, "");
  }
  ji(n, {
    title: "Where are the new photos?",
    children: (h, w) => {
      var k = qp(), b = v(Ge(k), 2);
      _t(
        b,
        17,
        () => e(s) ?? [],
        (A) => A.path,
        (A, U) => {
          var N = Fp(), H = v(f(N), 2), F = f(H), te = f(F), ie = v(F, 2), $ = f(ie), se = v(H, 2), ge = f(se);
          I(
            (G, K) => {
              N.disabled = !!e(l), ve(N, "title", e(U).path), C(te, e(U).label || "Card"), C($, `${G ?? ""} · ${K ?? ""} on it`), C(ge, e(l) === e(U).path ? "Starting…" : "Find new photos");
            },
            [
              () => pl(e(U).path, 40),
              () => na(e(U).used)
            ]
          ), V("click", N, () => g(e(U).path)), _(A, N);
        },
        (A) => {
          var U = Bp(), N = f(U);
          I(() => C(N, e(s) ? "Put a card in and it will show up here." : "")), _(A, U);
        }
      );
      var p = v(b, 2), y = v(f(p), 2), S = f(y);
      dl(S, !0);
      var E = v(S, 2), R = f(E), L = v(E, 2);
      let T;
      var z = f(L);
      Gn(L, (A) => m(c, A), () => e(c));
      var j = v(p, 2);
      {
        var D = (A) => {
          var U = Hp(), N = f(U);
          I(() => C(N, e(i) || a())), _(A, U);
        };
        W(j, (A) => {
          (e(i) || a()) && A(D);
        });
      }
      I(
        (A, U) => {
          ve(S, "title", e(r)), E.disabled = e(o), C(R, e(o) ? "Choosing…" : "Choose…"), T = Xe(L, 1, "menu", null, T, A), L.disabled = U, C(z, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Lt("submit", p, (A) => {
        A.preventDefault(), g(e(r));
      }), gs(S, () => e(r), (A) => m(r, A)), V("click", E, d), _(h, k);
    },
    $$slots: { default: !0 }
  }), Dt();
}
Bt(["click"]);
var Wp = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Yp = /* @__PURE__ */ Zn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Kp = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Gp = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Xp = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Vp = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Jp = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), Zp = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Qp = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), $p = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function e1(n, t) {
  It(t, !0);
  const a = {
    finding: "Finding the photos",
    reading: "Checking them against your library",
    dates: "Reading when they were taken",
    previews: "Making previews",
    comparing: "Finding look-alikes",
    copying: "Copying into the library",
    arranging: "Arranging them in the grid",
    checking: "Checking everything arrived"
  }, r = [
    ["new", "new"],
    ["library", "already in the library"],
    ["turned_down", "turned down before"],
    ["repeat", "repeats of another"],
    ["unreadable", "could not be opened"]
  ], s = /* @__PURE__ */ q(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ q(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ q(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ q(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ q(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (k) => e(c) ? na(k) : ft(k), d = /* @__PURE__ */ q(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), g = /* @__PURE__ */ q(() => e(d) > 0.05 ? Ng(e(l).left) : ""), h = /* @__PURE__ */ q(() => r.filter(([k]) => k === "new" || t.batch?.counts[k])), w = /* @__PURE__ */ q(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ q(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    ji(n, {
      get title() {
        return e(k);
      },
      children: (b, p) => {
        var y = $p(), S = Ge(y), E = f(S), R = v(S, 2);
        {
          var L = (T) => {
            var z = Qp(), j = Ge(z);
            po(j, () => e(i), (G) => {
              var K = Wp();
              let ee;
              var X = f(K);
              let be;
              I(
                (ye) => {
                  ee = Xe(K, 1, "track svelte-1p70u5a", null, ee, { unknown: t.running && !e(d) }), ve(K, "aria-label", a[e(o)[e(i)]]), ve(K, "aria-valuenow", ye), be = Jt(X, "", be, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), _(G, K);
            });
            var D = v(j, 2), A = f(D), U = f(A), N = v(A, 2), H = f(N), F = v(D, 2);
            _t(F, 22, () => e(o), (G) => G, (G, K, ee) => {
              var X = Kp();
              let be;
              var ye = f(X), ue = f(ye);
              {
                var fe = (qe) => {
                  var Z = Yp();
                  _(qe, Z);
                };
                W(ue, (qe) => {
                  e(ee) < e(i) && qe(fe);
                });
              }
              var pe = v(ye);
              I(() => {
                ve(X, "aria-current", e(ee) === e(i) ? "step" : void 0), be = Xe(X, 1, "svelte-1p70u5a", null, be, {
                  done: e(ee) < e(i),
                  now: e(ee) === e(i),
                  still: !t.running
                }), C(pe, ` ${a[K] ?? ""}`);
              }), _(G, X);
            });
            var te = v(F, 2);
            {
              var ie = (G) => {
                var K = Xp(), ee = f(K), X = f(ee), be = f(X), ye = v(X), ue = f(ye), fe = v(ee, 2);
                _t(fe, 17, () => e(h), ([pe, qe]) => pe, (pe, qe) => {
                  var Z = /* @__PURE__ */ q(() => cs(e(qe), 2));
                  let we = () => e(Z)[0], ce = () => e(Z)[1];
                  var me = Gp(), Je = f(me), et = f(Je), De = v(Je), Oe = f(De);
                  I(
                    (Ze) => {
                      Xe(me, 1, vl(we()), "svelte-1p70u5a"), C(et, Ze), C(Oe, ce());
                    },
                    [
                      () => t.batch?.files ? ft(t.batch.counts[we()] ?? 0) : "–"
                    ]
                  ), _(pe, me);
                }), I(
                  (pe, qe) => {
                    C(be, pe), C(ue, `found${qe ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ft(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${na(t.batch.bytes)}` : ""
                  ]
                ), _(G, K);
              };
              W(te, (G) => {
                e(s) || G(ie);
              });
            }
            var $ = v(te, 2);
            {
              var se = (G) => {
                var K = Vp(), ee = v(f(K), 2);
                V("click", ee, function(...X) {
                  t.onstop?.apply(this, X);
                }), _(G, K);
              }, ge = (G) => {
                var K = Zp(), ee = f(K);
                let X;
                var be = f(ee), ye = v(ee, 2);
                {
                  var ue = (pe) => {
                    var qe = Jp();
                    V("click", qe, function(...Z) {
                      t.oncancel?.apply(this, Z);
                    }), _(pe, qe);
                  };
                  W(ye, (pe) => {
                    e(s) || pe(ue);
                  });
                }
                var fe = v(ye, 2);
                I(
                  (pe) => {
                    X = Xe(ee, 1, "svelte-1p70u5a", null, X, pe), C(be, e(w));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(w)) })
                  ]
                ), V("click", fe, function(...pe) {
                  t.oncontinue?.apply(this, pe);
                }), _(G, K);
              };
              W($, (G) => {
                t.running ? G(se) : G(ge, -1);
              });
            }
            I(
              (G) => {
                C(U, `${G ?? ""} `), C(H, t.running ? e(g) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), _(T, z);
          };
          W(R, (T) => {
            t.running !== "drop" && T(L);
          });
        }
        I(
          (T) => {
            ve(S, "title", t.batch?.source), C(E, `${T ?? ""} `);
          },
          [
            () => t.batch ? pl(t.batch.source, 72) : ""
          ]
        ), _(b, y);
      },
      $$slots: { default: !0 }
    });
  }
  Dt();
}
Bt(["click"]);
var t1 = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), n1 = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), a1 = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function r1(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ J(qt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ q(() => e(a)?.batch ?? null), i = /* @__PURE__ */ q(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      m(a, await Ra.status(), !0), m(r, "");
    } catch (b) {
      m(r, b.message, !0);
    }
  }
  async function u(b) {
    try {
      await b(), await c();
    } catch (p) {
      await c(), m(r, p.message, !0);
    }
  }
  zt(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], p = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = b ? `${b}…` : p ?? "Add photos";
  }), bn(() => {
    let b = 0;
    const p = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), b = setTimeout(p, e(a)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(b);
  });
  function d() {
    m(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var g = ta(), h = Ge(g);
  {
    var w = (b) => {
      {
        let p = /* @__PURE__ */ q(() => e(a).error || e(r));
        jp(b, {
          get batch() {
            return e(l);
          },
          onadd: () => u(Ra.add),
          oncancel: () => u(Ra.drop),
          get error() {
            return e(p);
          }
        });
      }
    }, k = (b) => {
      var p = a1(), y = Ge(p);
      Eo(y, {});
      var S = v(y, 2), E = f(S);
      {
        var R = (D) => {
          var A = t1(), U = f(A);
          I(() => C(U, e(r) || "Loading…")), _(D, A);
        }, L = (D) => {
          var A = n1();
          _(D, A);
        }, T = (D) => {
          {
            let A = /* @__PURE__ */ q(() => e(r) || e(a).error);
            Up(D, {
              onscan: (U) => u(() => Ra.scan(U)),
              get error() {
                return e(A);
              }
            });
          }
        }, z = (D) => {
          Xg(D, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, j = (D) => {
          {
            let A = /* @__PURE__ */ q(() => e(i) === "start" ? null : e(l)), U = /* @__PURE__ */ q(() => e(r) || e(a).error);
            e1(D, {
              get batch() {
                return e(A);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(U);
              },
              onstop: () => u(Ra.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Ra.add() : Ra.scan()),
              oncancel: () => u(Ra.drop)
            });
          }
        };
        W(E, (D) => {
          e(a) === null ? D(R) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? D(T, 2) : e(i) === "done" && !e(a).running ? D(z, 3) : D(j, -1) : D(L, 1);
        });
      }
      _(b, p);
    };
    W(h, (b) => {
      e(i) === "review" && !e(a).running ? b(w) : b(k, -1);
    });
  }
  _(n, g), Dt();
}
class s1 {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = qu(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const o1 = /\(.+\)/, l1 = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class i1 extends s1 {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = o1.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => l1.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Nv(s, "change", o)
    );
  }
}
const Bs = "G:\\photos", Pc = [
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
    toRule: (n) => ({ column: "dir_segment", op: "=", value: n.key })
  },
  {
    id: 2,
    name: "file_type",
    title: "File type",
    blurb: "Every file type you are still keeping.",
    heading: ["extension", ""],
    label: (n) => n.key === "" ? "(no extension)" : n.key,
    picker: "File types",
    prompt: "Pick a file type",
    toRule: (n) => ({ column: "ext", op: "=", value: n.key })
  },
  {
    id: 3,
    name: "dimensions",
    title: "Image size",
    blurb: "Small images are mostly icons and web graphics. Each size includes all the smaller ones.",
    heading: ["long side", ""],
    label: (n) => n.key === "unknown" ? "unknown" : n.key.startsWith(">") ? `over ${n.key.slice(1)} px` : `${n.key.slice(2)} px or less`,
    // Bands are cumulative: one `long_edge <= N` rule takes the smaller ones too.
    picker: "Sizes",
    prompt: "Pick a size",
    toRule: (n) => n.key === "unknown" ? { column: "long_edge", op: "is null", value: null } : n.key === ">1024" ? { column: "long_edge", op: ">", value: 1024 } : { column: "long_edge", op: "<=", value: Number(n.key.replace("<=", "")) }
  },
  {
    id: 4,
    name: "exact_dimensions",
    title: "Exact size",
    blurb: "Screenshots share a few exact sizes, those of your screens and phones.",
    heading: ["width x height", ""],
    picker: "Exact sizes",
    prompt: "Pick a size",
    toRule: (n) => ({ column: "dims", op: "=", value: n.key })
  },
  {
    id: 5,
    name: "camera",
    title: "Camera information",
    blurb: "Sorts files by whether they say which camera took them. No rule is saved here, because messaging apps remove that information.",
    rule: !1,
    heading: ["camera", ""],
    label: (n) => n.key === "exif camera" ? "with camera info" : "without camera info",
    // No saved rule, but the rows still route into the sheet: that is the
    // ordering this screen exists to provide.
    picker: "Camera information",
    prompt: "Pick with or without",
    toRule: (n) => ({
      column: "camera",
      op: "=",
      value: n.key === "exif camera" ? 1 : 0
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
    toRule: (n, t) => ({
      column: "dir_under",
      op: "=",
      value: t ? `${Bs}\\${t}\\${n.key}` : `${Bs}\\${n.key}`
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
    toRule: (n) => ({ column: "dir_under", op: "=", value: n.key })
  }
];
function Cd(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Bs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Hi(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function c1(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const zc = { width: "wide", height: "tall", long_edge: "on the long side" };
function tl(n) {
  const { column: t, op: a, value: r } = n;
  if (t in zc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${zc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function u1(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function Nd(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && u1(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Oo = (n, t = Zt, a = Zt, r = Zt, s = Zt) => {
  var o = d1(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  I(
    (w, k) => {
      Xe(l, 1, vl(t()), "svelte-1vgp6n7"), C(i, a()), C(d, w), C(h, k);
    },
    [
      () => r() === void 0 ? "…" : ft(r()),
      () => r() === void 0 ? "" : na(s())
    ]
  ), _(n, o);
};
var d1 = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), f1 = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function v1(n, t) {
  It(t, !0);
  let a = re(t, "counts", 3, null), r = re(t, "files", 3, null), s = re(t, "filesAt", 3, null), o = re(t, "stale", 3, !1), l = re(t, "busy", 3, !1);
  const i = /* @__PURE__ */ q(() => r() === "loading");
  var c = f1(), u = f(c);
  let d;
  var g = v(f(u), 2), h = f(g);
  Oo(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var w = v(h, 2);
  Oo(w, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = v(u, 2), b = v(f(k), 2), p = f(b);
  let y;
  var S = f(p);
  Oo(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var E = v(S, 2);
  Oo(E, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var R = v(p, 2), L = f(R), T = v(b, 2);
  let z;
  var j = f(T);
  {
    var D = (H) => {
      var F = fn("This can take half a minute.");
      _(H, F);
    }, A = (H) => {
      var F = fn("Rules changed since this count. Recounting can take half a minute.");
      _(H, F);
    }, U = (H) => {
      var F = fn();
      I(() => C(F, `Saved rules only, counted at ${s() ?? ""}.`)), _(H, F);
    }, N = (H) => {
      var F = fn("Not counted yet.");
      _(H, F);
    };
    W(j, (H) => {
      e(i) ? H(D) : o() ? H(A, 1) : r() ? H(U, 2) : H(N, -1);
    });
  }
  I(() => {
    d = Xe(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), y = Xe(p, 1, "svelte-1vgp6n7", null, y, { outdated: o() || e(i) }), R.disabled = e(i), C(L, e(i) ? "Counting…" : "Recount"), z = Xe(T, 1, "svelte-1vgp6n7", null, z, { stale: o() });
  }), V("click", R, function(...H) {
    t.onfiles?.apply(this, H);
  }), _(n, c), Dt();
}
Bt(["click"]);
function Id(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function h1(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function g1(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Dd(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Oc = "";
var p1 = /* @__PURE__ */ M('<span class="badge"> </span>'), m1 = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), w1 = /* @__PURE__ */ M('<button class="link">Name people</button>'), _1 = /* @__PURE__ */ M('<button class="link">Share</button>'), b1 = /* @__PURE__ */ M('<button class="link">Clear</button>'), y1 = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), x1 = /* @__PURE__ */ M('<span class="n"> </span>'), k1 = /* @__PURE__ */ M('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), S1 = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), M1 = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), E1 = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function jd(n, t) {
  It(t, !0);
  let a = re(t, "dimensions", 19, () => []), r = re(t, "filters", 19, () => ({})), s = re(t, "onfilter", 3, () => {
  });
  const o = 20, l = {
    kind: 0,
    year: 1,
    month: 1,
    taste: 2,
    person: 2,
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
  }, i = (R) => {
    const [L, T] = [
      l[a()[R - 1]?.name],
      l[a()[R].name]
    ];
    return L !== void 0 && T !== void 0 && L !== T;
  };
  let c = /* @__PURE__ */ J(qt(Oc)), u = /* @__PURE__ */ J("");
  const d = (R) => r()[R] ?? [], g = /* @__PURE__ */ q(() => a().find((R) => R.name === e(c)) ?? a().find((R) => d(R.name).length > 0) ?? a().find(({ one: R, options: L }) => !R && L.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ q(() => e(u).trim().toLowerCase().split(/\s+/)), w = /* @__PURE__ */ q(() => (e(g)?.options ?? []).filter((R) => e(h).every((L) => R.label.toLowerCase().includes(L))));
  function k(R) {
    m(c, Oc = R, !0), m(u, "");
  }
  function b(R) {
    R.key !== "Escape" || !e(u) || (R.preventDefault(), R.stopPropagation(), m(u, ""));
  }
  var p = E1(), y = f(p);
  _t(y, 23, a, (R) => R.name, (R, L, T, z) => {
    const j = /* @__PURE__ */ q(() => d(e(L).name).length);
    var D = m1();
    let A;
    var U = f(D), N = f(U), H = v(U, 2);
    {
      var F = (te) => {
        var ie = p1(), $ = f(ie);
        I(() => C($, e(j))), _(te, ie);
      };
      W(H, (te) => {
        e(j) && te(F);
      });
    }
    I(
      (te) => {
        A = Xe(D, 1, "item kind svelte-19tg5h7", null, A, te), ve(D, "aria-selected", e(L) === e(g)), ve(D, "data-current", e(L) === e(g)), C(N, e(L).title);
      },
      [
        () => ({
          here: e(L) === e(g),
          starts: i(e(T))
        })
      ]
    ), V("click", D, () => k(e(L).name)), _(R, D);
  });
  var S = v(y, 2);
  {
    var E = (R) => {
      var L = M1(), T = f(L), z = f(T), j = f(z), D = v(z, 2);
      {
        var A = (se) => {
          var ge = w1();
          V("click", ge, () => location.assign("/people")), _(se, ge);
        }, U = (se) => {
          var ge = _1();
          V("click", ge, () => location.assign("/accounts")), _(se, ge);
        };
        W(D, (se) => {
          e(g).name === "person" && !mn ? se(A) : e(g).name === "person" && ls && se(U, 1);
        });
      }
      var N = v(D, 2);
      {
        var H = (se) => {
          var ge = b1();
          V("click", ge, () => s()(e(g).name, [])), _(se, ge);
        }, F = /* @__PURE__ */ q(() => d(e(g).name).length);
        W(N, (se) => {
          e(F) && se(H);
        });
      }
      var te = v(T, 2);
      {
        var ie = (se) => {
          var ge = y1();
          I(() => ve(ge, "aria-label", `Search ${e(g).title ?? ""}`)), V("keydown", ge, b), gs(ge, () => e(u), (G) => m(u, G)), _(se, ge);
        };
        W(te, (se) => {
          e(g).options.length > o && se(ie);
        });
      }
      var $ = v(te, 2);
      _t(
        $,
        21,
        () => e(w),
        (se) => se.value,
        (se, ge) => {
          const G = /* @__PURE__ */ q(() => h1(e(g), r(), e(ge).value));
          var K = k1();
          let ee;
          var X = f(K), be = v(X, 2), ye = f(be), ue = v(be, 2);
          {
            var fe = (pe) => {
              var qe = x1(), Z = f(qe);
              I((we) => C(Z, we), [() => ft(e(ge).count)]), _(pe, qe);
            };
            W(ue, (pe) => {
              e(ge).count !== null && pe(fe);
            });
          }
          I(() => {
            ee = Xe(K, 1, "item", null, ee, { on: e(G) }), ve(K, "role", e(g).one ? "radio" : "checkbox"), ve(K, "aria-checked", e(G)), ve(K, "title", e(ge).label), Xe(X, 1, vl(e(g).one ? "tickmark" : "box")), C(ye, e(ge).label);
          }), V("click", K, () => s()(e(g).name, g1(e(g), r(), e(ge).value))), _(se, K);
        },
        (se) => {
          var ge = S1(), G = f(ge);
          I((K) => C(G, K), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), _(se, ge);
        }
      ), I(() => {
        ve(L, "aria-label", e(g).title), C(j, e(g).title), ve($, "role", e(g).one ? "radiogroup" : null), ve($, "aria-label", e(g).one ? e(g).title : null);
      }), _(R, L);
    };
    W(S, (R) => {
      e(g) && R(E);
    });
  }
  _(n, p), Dt();
}
Bt(["click", "keydown"]);
const Fd = "photolib.mix";
function T1(n, t) {
  return n[t.name] ?? t.start;
}
function A1(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function Bd(n) {
  return Object.keys(n).length > 0;
}
function Lc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function Cc(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function R1(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function P1() {
  try {
    const n = JSON.parse(localStorage.getItem(Fd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function z1(n) {
  try {
    localStorage.setItem(Fd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var O1 = /* @__PURE__ */ M('<button class="link">Reset</button>'), L1 = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), C1 = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), N1 = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Hd(n, t) {
  It(t, !0);
  let a = re(t, "groups", 19, () => []), r = re(t, "mix", 19, () => ({})), s = re(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ J(qt({ ...r() }));
  const l = Ed((y) => s()(y), 220);
  dh(() => l.now(Qi(e(o))));
  const i = /* @__PURE__ */ q(() => a().flatMap((y) => y.sliders));
  function c(y, S) {
    m(o, A1(e(o), y, S), !0), l(Qi(e(o)));
  }
  function u(y) {
    m(o, y, !0), l.now(y);
  }
  var d = N1(), g = f(d), h = v(f(g), 2), w = v(h, 2);
  {
    var k = (y) => {
      var S = O1();
      V("click", S, () => u({})), _(y, S);
    }, b = /* @__PURE__ */ q(() => Bd(e(o)));
    W(w, (y) => {
      e(b) && y(k);
    });
  }
  var p = v(g, 2);
  _t(p, 21, a, (y) => y.title, (y, S) => {
    var E = C1(), R = f(E), L = f(R), T = v(R, 2);
    _t(T, 17, () => e(S).sliders, (z) => z.name, (z, j) => {
      const D = /* @__PURE__ */ q(() => T1(e(o), e(j)));
      var A = L1();
      let U;
      var N = f(A), H = f(N), F = v(N, 2);
      let te;
      var ie = f(F);
      I(
        ($) => {
          ve(A, "title", e(j).about), U = Xe(A, 1, "svelte-1t49skv", null, U, { moved: e(j).name in e(o) }), C(H, e(j).label), te = Jt(F, "", te, { "--at": (e(D) + 100) / 200 }), hr(ie, e(D)), ve(ie, "aria-label", e(j).label), ve(ie, "aria-valuetext", $);
        },
        [
          () => e(D) === 0 ? "Not counted" : `${Math.abs(e(D))}% ${e(D) < 0 ? "less" : "more"}`
        ]
      ), V("input", ie, ($) => c(e(j), $.currentTarget.valueAsNumber)), V("dblclick", ie, () => c(e(j), e(j).start)), _(z, A);
    }), I(() => C(L, e(S).title)), _(y, E);
  }), V("click", h, () => u(R1(e(i)))), _(n, d), Dt();
}
Bt(["click", "input", "dblclick"]);
var I1 = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function to(n, t) {
  It(t, !0);
  let a = re(t, "left", 3, 0), r = /* @__PURE__ */ J(null);
  bn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = I1();
  let o;
  var l = f(s);
  Mo(l, () => t.children), Gn(s, (i) => m(r, i), () => e(r)), Rn(s, (i) => Pn?.(i)), I(() => {
    ve(s, "aria-label", t.label), o = Jt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), V("keydown", s, function(...i) {
    ml?.apply(this, i);
  }), ka(1, s, () => el, () => ({ duration: 180 })), ka(2, s, () => el, () => ({ duration: 110 })), _(n, s), Dt();
}
Bt(["keydown"]);
var D1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), j1 = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), F1 = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), B1 = /* @__PURE__ */ M("<!> <!>", 1), H1 = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), q1 = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function qd(n, t) {
  It(t, !0);
  let a = re(t, "offered", 3, null), r = re(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = re(t, "none", 3, !1), o = re(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ q(() => a()?.levels ?? []), i = /* @__PURE__ */ q(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ J(null);
  function u(E) {
    const R = { ...t.stacking, ...E };
    r().photos > 0 ? m(c, R, !0) : o()(R);
  }
  function d(E) {
    E !== e(i) && u({ level: E === a().default ? null : E });
  }
  var g = q1(), h = f(g), w = v(f(h), 2);
  let k;
  var b = v(h, 2);
  {
    var p = (E) => {
      var R = B1(), L = Ge(R);
      {
        var T = (D) => {
          var A = j1(), U = v(f(A), 2);
          _t(U, 21, () => e(l), (F) => F.value, (F, te) => {
            var ie = D1();
            let $;
            var se = f(ie);
            I(() => {
              $ = Xe(ie, 1, "segment", null, $, { on: e(te).value === e(i) }), ve(ie, "aria-checked", e(te).value === e(i)), C(se, e(te).label);
            }), V("click", ie, () => d(e(te).value)), _(F, ie);
          });
          var N = v(U, 2), H = f(N);
          I((F) => C(H, F), [
            () => e(l).find((F) => F.value === e(i))?.hint ?? ""
          ]), _(D, A);
        };
        W(L, (D) => {
          e(l).length && D(T);
        });
      }
      var z = v(L, 2);
      {
        var j = (D) => {
          var A = F1();
          _(D, A);
        };
        W(z, (D) => {
          s() && D(j);
        });
      }
      _(E, R);
    };
    W(b, (E) => {
      t.stacking.on && E(p);
    });
  }
  var y = v(b, 2);
  {
    var S = (E) => {
      var R = H1(), L = f(R), T = f(L), z = v(L, 2), j = f(z), D = v(j, 2);
      I(
        (A) => C(T, `This clears your selection of ${A ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => ft(r().photos)]
      ), V("click", j, () => m(c, null)), V("click", D, () => {
        const A = e(c);
        m(c, null), o()(A);
      }), _(E, R);
    };
    W(y, (E) => {
      e(c) && E(S);
    });
  }
  I(() => {
    ve(h, "aria-checked", t.stacking.on), k = Xe(w, 1, "switch", null, k, { on: t.stacking.on });
  }), V("click", h, () => u({ on: !t.stacking.on })), _(n, g), Dt();
}
Bt(["click"]);
var U1 = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), W1 = /* @__PURE__ */ M('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), Y1 = /* @__PURE__ */ M('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Ud(n, t) {
  It(t, !0);
  let a = re(t, "disabled", 3, !1);
  var r = Y1(), s = v(f(r), 2);
  _t(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = W1(), c = f(i);
    {
      var u = (k) => {
        var b = U1();
        I(() => ve(b, "src", `/f/${e(l).face ?? ""}`)), _(k, b);
      };
      W(c, (k) => {
        e(l).face && k(u);
      });
    }
    var d = v(c, 2), g = f(d), h = v(d, 2), w = f(h);
    I(
      (k) => {
        i.disabled = a(), C(g, `Not ${e(l).name ?? ""}`), C(w, `${k ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => ft(e(l).photos)]
    ), V("click", i, () => t.onnot(e(l))), _(o, i);
  }), _(n, r), Dt();
}
Bt(["click"]);
var K1 = /* @__PURE__ */ M('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function G1(n, t) {
  It(t, !0);
  let a = re(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ J(null);
  const o = /* @__PURE__ */ q(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  bn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = K1();
  let i;
  var c = f(l);
  Ud(c, {
    get people() {
      return t.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return t.onnot;
    }
  }), Gn(l, (u) => m(s, u), () => e(s)), Rn(l, (u) => Pn?.(u)), I(() => i = Jt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), V("keydown", l, function(...u) {
    ml?.apply(this, u);
  }), ka(1, l, () => Fs, () => ({ duration: 160 })), ka(2, l, () => Fs, () => ({ duration: 100 })), _(n, l), Dt();
}
Bt(["keydown"]);
const Cn = 4, Ys = 220, Wd = 380, nl = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Nc = 384, X1 = 0.9;
function V1(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= Nc ? !1 : Math.max(t, a) * r >= Nc * X1;
}
const J1 = 3;
function Yd(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (nl[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function wl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const qi = 28, di = 34, Z1 = 24, al = 28, Kd = 14, Ic = 6, Q1 = 2, $1 = 0.375, em = 0.95, tm = 2e-3, nm = 0.01, am = 0.12, rm = 960, sm = 0.02, om = 800, lm = 640, im = 1.5, cm = 3, um = [1, 0.9, 0.8, 0.7], Gd = 76, Dc = 48, Yn = (n) => n.t ?? 0;
function fi(n, t, a) {
  return t === 0 || Yn(n[t]) !== Yn(n[t - 1]) ? !0 : Dr(n, t, a) !== Dr(n, t - 1, a);
}
const Ui = 8;
function Dr(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Ui && s < n.length && Yn(n[s]) === Yn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const jc = 2 ** 20;
function dm(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && Yn(n[t]) !== Yn(n[t - 1]);
  let d = s && t > 0 && !u ? Dr(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const w = Math.round(wl(n[h]) * jc) / jc, k = s ? Dr(n, h, s) : d;
    l[h - t + 1] = l[h - t] + w, i[h - t + 1] = i[h - t] + w * Yd(r, n[h]), c[h - t + 1] = c[h - t] + (k === d ? 0 : 1), d = k;
  }
  const g = (h, w) => c[w - t] - c[h - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, w) => l[w - t] - l[h - t],
    /** How many days start from `a` up to `b`. */
    started: g,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => g(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, w) {
      const k = g(h + 1, w), b = o ? (al + Cn) * g(h, w) + Kd * k : (qi - Cn) * k;
      return (a - Cn * (w - h - 1) - b + i[w - t] - i[h - t]) / (l[w - t] - l[h - t]);
    }
  };
}
function fm(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let b = n, p; b < t; b = p) {
    for (p = b + 1; p < t && !l(p); ) p++;
    (s || !l(b) || o(b, p) < a * em) && u.fill(1, b - n, p - n);
  }
  const d = (b) => b === n || b === t || l(b) || u[b - n] === 1, g = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), w = new Uint8Array(c + 1);
  g[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const p = b === t ? r : l(b), y = u[b - 1 - n];
    for (let S = b - 1; S >= n && !(u[S - n] !== y || y && !s && i(S + 1, b)); S--) {
      if (!d(S)) continue;
      const E = o(S, b);
      let R = Math.log(E / a) ** 2;
      if (E < a && R >= g[b - n]) break;
      let L = 0;
      if (E > a) {
        const z = tm + (p ? nm : am) * (1 - a / E);
        b === t && !r ? R = 0 : !s && z < R && ([R, L] = [z, 1]);
      }
      s && !l(S) && i(S + 1, b) && (R += sm);
      const T = g[S - n] + R;
      T < g[b - n] && (g[b - n] = T, h[b - n] = S, w[b - n] = L);
    }
  }
  const k = [];
  for (let b = t; b > n; b = k[0].from) {
    const p = h[b - n];
    k.unshift({ from: p, to: b, height: o(p, b), short: w[b - n] === 1 });
  }
  return k;
}
function vm(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Ui, d = dm(n, t, a, o, l, i), g = a <= lm && c >= Wd, h = g ? a * im : c / (1 + $1 * c / a), w = g ? a * cm : om, k = a <= rm;
  let b = t, p = t;
  for (; b < u; ) {
    for (; p < u && d.wide(b, p) * h < a * Ic; ) p++;
    const y = d.wide(b, p) * h < a * Ic;
    if (y && !r) break;
    const S = fm(b, p, h, y, k, d);
    y || (S.length = Math.max(1, S.length - Q1));
    for (const E of S) {
      const R = E.short || E.height > w;
      s(E.from, E.to, Math.round(R ? h : E.height), R), b = E.to;
    }
  }
  return b;
}
function Uo(n, t, a, r, s, o, l = null, i = !1, c = Ys) {
  for (; ; ) {
    const u = a < t.length ? Yn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Yn(t[d]) === u; ) d++;
    const g = d < t.length, h = g ? t.slice(0, d) : t;
    if (a = hm(n, h, a, r, g || s, o, l, i, c * um[u]), !g) return a;
  }
}
function hm(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + Cn : 0;
  return vm(t, a, r, s, (h, w, k, b = !1) => {
    const p = [];
    for (let R = h; l && R < w; R++) {
      if (!fi(t, R, l)) continue;
      const L = Dr(t, R, l), z = R === 0 || Yn(t[R]) !== Yn(t[R - 1]) ? void 0 : Dr(t, R - 1, l);
      p.push({ at: R, day: L, month: z === void 0 || L?.slice(0, 7) !== z?.slice(0, 7) });
    }
    const y = Yn(t[h]), S = y > 0 && (h === 0 || Yn(t[h - 1]) !== y), E = (p.length && !i ? di + (h > 0 && !S ? Z1 : 0) : 0) + (S ? Gd : 0);
    n.push({ top: d + E, height: k, from: h, to: w, lead: E, loose: b, days: p, beside: i, part: S ? y : 0 }), d += E + k + Cn;
  }, o, l, i, c);
}
function wr(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += al + Cn + (l > n.from ? Kd : 0) : l > n.from && (o += qi - Cn));
    const i = Yd(r, t[l]), c = Math.round(wl(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Cn;
  }
  return s;
}
function zl(n, t, a, r) {
  const s = gm(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + Gd - Dc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: Dc }, ...s];
}
function gm(n, t, a, r) {
  if (!n.days.length) return [];
  const s = wr(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - Cn - al;
    return { ...o, beside: !0, leads: l === 0, x: i, w: al, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - qi / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - di, height: di };
  });
}
function pm(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function lo(n, t) {
  return nl[n] ? pm(t, nl[n].steps.length) : [];
}
function Wi(n, t, a, r) {
  const { steps: s, lean: o } = nl[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, g = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: g(i), open: g(i + J1 * (u + 1) / t) };
  });
}
function Ol(n, t, a, r, s) {
  const o = Vn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of wr(c, t, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function Vn(n, t, a) {
  if (!n.length) return null;
  let r = 0, s = n.length - 1;
  for (; r < s; ) {
    const l = r + s >> 1;
    n[l].top + n[l].height < t ? r = l + 1 : s = l;
  }
  const o = r;
  for (s = n.length - 1; r < s; ) {
    const l = r + s + 1 >> 1;
    n[l].top <= a ? r = l : s = l - 1;
  }
  return [o, Math.max(o, r)];
}
const Hs = [95, 125, 165, Ys, 290, Wd], Yi = Hs.flatMap((n, t) => t ? [Math.round(Math.sqrt(Hs[t - 1] * n)), n] : [n]);
function Os(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Yi.reduce((a, r) => t(r) < t(a) ? r : a);
}
const wo = Hs[0], Ki = Hs[Hs.length - 1], Xd = "photos.zoom";
function fo(n, t, a = Hs) {
  const r = Os(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Vd(n) {
  return 100 * Math.log(n / wo) / Math.log(Ki / wo);
}
function Jd(n) {
  return Math.round(wo * (Ki / wo) ** (n / 100));
}
function mm() {
  const n = Number(localStorage.getItem(Xd));
  return n >= wo && n <= Ki ? n : Ys;
}
function wm(n) {
  return localStorage.setItem(Xd, String(n)), n;
}
var _m = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), bm = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Fc(n, t) {
  It(t, !0);
  const a = (g, h = Zt, w = Zt, k = Zt, b = Zt, p = Zt, y = Zt, S = Zt, E = Zt) => {
    const R = /* @__PURE__ */ q(() => fo(t.size, h()));
    var L = _m(), T = f(L), z = f(T);
    I(() => {
      ve(L, "title", k()), ve(L, "aria-label", w()), ve(L, "aria-disabled", e(R) === null), ve(z, "x", b()), ve(z, "y", p()), ve(z, "width", y()), ve(z, "height", S()), ve(z, "rx", E());
    }), V("click", L, () => e(R) !== null && t.onzoom(e(R))), _(g, L);
  }, r = /* @__PURE__ */ q(() => Vd(t.size));
  function s(g) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!h) return;
    g.preventDefault();
    const w = fo(t.size, h, Yi);
    w !== null && t.onzoom(w);
  }
  var o = bm(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), I(
    (g) => {
      c = Jt(i, "", c, { "--at": e(r) / 100 }), ve(u, "aria-valuetext", `${g ?? ""} pixels tall`), hr(u, e(r));
    },
    [() => Os(t.size)]
  ), V("keydown", u, s), V("input", u, (g) => t.onzoom(Jd(g.currentTarget.valueAsNumber))), _(n, o), Dt();
}
Bt(["click", "keydown", "input"]);
var ym = /* @__PURE__ */ M('<span class="badge"> </span>'), xm = /* @__PURE__ */ M("Filters<!>", 1), km = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Sm = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Mm = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Em = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Tm = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), Am = /* @__PURE__ */ M("<div><!> <!></div>"), Rm = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Pm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), zm = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Om = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Lm = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Cm = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Accounts</span></button>', 1), Nm = /* @__PURE__ */ M('<!> <button class="item" data-item=""><span class="name">Sign out</span></button>', 1), Im = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), Dm = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), jm = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Fm = /* @__PURE__ */ M("<button>Stack these</button>"), Bm = /* @__PURE__ */ M('<button class="menu go"> </button>'), Hm = /* @__PURE__ */ M('<span class="in svelte-zne36e"> </span>'), qm = /* @__PURE__ */ M('<button><span class="name svelte-zne36e"> </span> <!></button>'), Um = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), Wm = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Ym = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Km = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), Gm = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Xm(n, t) {
  It(t, !0);
  const a = (Ce, vt = Zt, jt) => {
    let Pt = /* @__PURE__ */ bo(() => bi(jt?.(), !1));
    var xt = km();
    let Xt;
    var Se = f(xt);
    {
      var Ee = (st) => {
        var lt = fn();
        I(() => C(lt, e(qe))), _(st, lt);
      }, Ne = (st) => {
        var lt = fn("Style");
        _(st, lt);
      }, Ve = (st) => {
        var lt = xm(), Ht = v(Ge(lt));
        {
          var Ut = (Tt) => {
            var Ot = ym(), Mt = f(Ot);
            I(() => C(Mt, e(Z))), _(Tt, Ot);
          };
          W(Ht, (Tt) => {
            e(Z) && Tt(Ut);
          });
        }
        _(st, lt);
      }, $e = (st) => {
        var lt = fn();
        I(() => C(lt, i().on ? "Stacks" : "Stacks off")), _(st, lt);
      };
      W(Se, (st) => {
        vt() === "sort" ? st(Ee) : vt() === "mix" ? st(Ne, 1) : vt() === "filters" ? st(Ve, 2) : st($e, -1);
      });
    }
    I(() => {
      Xt = Xe(xt, 1, "menu svelte-zne36e", null, Xt, { open: e(K) === vt(), on: e(Pt) }), ve(xt, "aria-expanded", e(K) === vt());
    }), V("click", xt, (st) => Ze(vt(), st)), _(Ce, xt);
  };
  let r = re(t, "facets", 3, null), s = re(t, "filters", 19, () => ({})), o = re(t, "sort", 3, "newest"), l = re(t, "dates", 3, null), i = re(t, "stacking", 19, () => ({ on: !1, level: null })), c = re(t, "total", 3, null), u = re(t, "tiles", 3, null), d = re(t, "stacked", 3, null), g = re(t, "loading", 3, !1), h = re(t, "day", 3, null), w = re(t, "selecting", 3, !1), k = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = re(t, "onfilter", 3, () => {
  }), p = re(t, "onsort", 3, () => {
  }), y = re(t, "mixes", 3, null), S = re(t, "mix", 19, () => ({})), E = re(t, "onmix", 3, () => {
  }), R = re(t, "ondates", 3, () => {
  }), L = re(t, "onstack", 3, () => {
  }), T = re(t, "onzoom", 3, () => {
  }), z = re(t, "onclear", 3, () => {
  }), j = re(t, "onday", 3, () => {
  }), D = re(t, "onleaveday", 3, () => {
  }), A = re(t, "onselecting", 3, () => {
  }), U = re(t, "oncopy", 3, () => {
  }), N = re(t, "ondeselect", 3, () => {
  }), H = re(t, "onstackthese", 3, null), F = re(t, "ontakeout", 3, null), te = re(t, "seeingOut", 3, !1), ie = re(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = re(t, "onnot", 3, () => {
  }), se = re(t, "fixing", 3, !1), ge = re(t, "ontriage", 3, () => {
  }), G = re(t, "onsignout", 3, null), K = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), ee = /* @__PURE__ */ J(null), X = /* @__PURE__ */ J(0), be = /* @__PURE__ */ J(null);
  const ye = /* @__PURE__ */ q(() => u() ?? c()), ue = /* @__PURE__ */ q(() => i().on ? d() ?? 0 : 0), fe = /* @__PURE__ */ q(() => Id(r(), s())), pe = /* @__PURE__ */ q(() => r()?.sorts ?? []), qe = /* @__PURE__ */ q(() => e(pe).find((Ce) => Ce.value === o())?.label ?? o()), Z = /* @__PURE__ */ q(() => Object.values(s()).reduce((Ce, vt) => Ce + vt.length, 0)), we = /* @__PURE__ */ q(() => Dd(e(fe), s()));
  function ce(Ce) {
    b()(Ce.dimension, s()[Ce.dimension].filter((vt) => vt !== Ce.value));
  }
  let me = /* @__PURE__ */ J(!1);
  const Je = /* @__PURE__ */ q(() => e(K) === "filters" ? e(me) : e(we).length > 0), et = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, De = /* @__PURE__ */ q(() => Math.min(et[e(K)] ?? 0, e(X))), Oe = /* @__PURE__ */ q(() => Math.max(0, Math.min((e(be)?.offsetLeft ?? 0) - 13, e(X) - e(De))));
  function Ze(Ce, vt) {
    m(be, vt.currentTarget, !0), m(me, e(we).length > 0), m(K, e(K) === Ce ? "" : Ce, !0);
  }
  function Te() {
    m(K, ""), e(be)?.focus({ preventScroll: !0 });
  }
  function Ye(Ce) {
    Ce.key === "Escape" && e(K) && Te();
  }
  let rt = /* @__PURE__ */ J(
    0
    // of the button the list of who is selected stands over
  );
  function bt(Ce) {
    const { left: vt, width: jt } = Ce.currentTarget.getBoundingClientRect();
    m(rt, vt + jt / 2), Ze("who", Ce);
  }
  function Ie(Ce) {
    m(K, ""), $()(Ce);
  }
  function Qe(Ce) {
    e(K) && !Ce.target.closest(".popover, [aria-haspopup]") && m(K, "");
  }
  function he(Ce) {
    e(K) && !Ce.target.closest(".popover, [aria-haspopup]") && m(K, "");
  }
  zt(() => {
    h()?.day, m(K, "");
  }), bn(() => {
    const Ce = new ResizeObserver(([vt]) => {
      const jt = Math.round(vt.borderBoxSize?.[0]?.blockSize ?? vt.contentRect.height);
      document.documentElement.style.setProperty("--header-h", jt + "px");
    });
    return Ce.observe(e(ee)), () => {
      Ce.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var xe = Gm();
  Lt("keydown", _n, Ye), Lt("pointerdown", _n, Qe), Lt("focusin", _n, he);
  var Re = Ge(xe), Ue = f(Re), nt = f(Ue);
  let wt;
  var Et = f(nt), le = f(Et), ne = f(le), Ae = v(le, 2), je = f(Ae), it = v(Ae, 2);
  {
    var yt = (Ce) => {
      var vt = Sm(), jt = v(Ge(vt), 2), Pt = f(jt), xt = v(jt, 2), Xt = f(xt);
      I(
        (Se) => {
          C(Pt, Se), C(Xt, e(ue) === 1 ? "stack" : "stacks");
        },
        [() => ft(e(ue))]
      ), _(Ce, vt);
    };
    W(it, (Ce) => {
      e(ue) && Ce(yt);
    });
  }
  Rn(nt, (Ce) => Pn?.(Ce));
  var Be = v(Ue, 2), Le = f(Be);
  let ct;
  var ht = f(Le);
  {
    var kt = (Ce) => {
      var vt = Mm(), jt = Ge(vt), Pt = f(jt), xt = v(jt, 2), Xt = f(xt), Se = v(Xt, 2), Ee = f(Se), Ne = v(Se, 2), Ve = v(xt, 2), $e = f(Ve);
      a($e, () => "stacks", () => !i().on);
      var st = v($e, 2);
      Fc(st, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var lt = v(st, 2);
      ai(lt, {}), I(
        (Ht, Ut, Tt) => {
          ve(Xt, "title", Ht), Xt.disabled = !h().previous, C(Ee, Ut), ve(Ne, "title", Tt), Ne.disabled = !h().next;
        },
        [
          () => h().previous ? mr(h().previous) : "No earlier photos",
          () => mr(h().day),
          () => h().next ? mr(h().next) : "No later photos"
        ]
      ), V("click", Pt, () => D()()), V("click", Xt, () => j()(h().previous)), V("click", Ne, () => j()(h().next)), _(Ce, vt);
    }, gt = (Ce) => {
      var vt = Rm(), jt = Ge(vt), Pt = f(jt);
      a(Pt, () => "sort");
      var xt = v(Pt, 2);
      {
        var Xt = (Mt) => {
          {
            let Rt = /* @__PURE__ */ q(() => Bd(S()));
            a(Mt, () => "mix", () => e(Rt));
          }
        };
        W(xt, (Mt) => {
          y() && Mt(Xt);
        });
      }
      var Se = v(xt, 2);
      a(Se, () => "filters", () => e(Z) > 0);
      var Ee = v(Se, 2);
      a(Ee, () => "stacks", () => !i().on);
      var Ne = v(Ee, 2);
      let Ve;
      var $e = v(Ne, 2);
      {
        var st = (Mt) => {
          var Rt = Am();
          let hn;
          var zn = f(Rt);
          _t(zn, 17, () => e(we), (vn) => vn.dimension + " " + vn.value, (vn, Wt) => {
            var cn = Em(), Sa = f(cn), un = f(Sa);
            I(() => {
              ve(cn, "title", `${e(Wt).title ?? ""}: ${e(Wt).label ?? ""}`), ve(cn, "aria-label", `Remove ${e(Wt).title ?? ""}: ${e(Wt).label ?? ""}`), C(un, e(Wt).label);
            }), V("click", cn, () => ce(e(Wt))), _(vn, cn);
          });
          var kn = v(zn, 2);
          {
            var Nn = (vn) => {
              var Wt = Tm();
              V("click", Wt, () => z()()), _(vn, Wt);
            };
            W(kn, (vn) => {
              e(we).length > 1 && vn(Nn);
            });
          }
          I(() => hn = Xe(Rt, 1, "chips svelte-zne36e", null, hn, { waiting: !e(Je) })), _(Mt, Rt);
        };
        W($e, (Mt) => {
          (e(we).length || e(Je)) && Mt(st);
        });
      }
      var lt = v(jt, 2), Ht = f(lt);
      Fc(Ht, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var Ut = v(Ht, 2);
      ai(Ut, {});
      var Tt = v(Ut, 2);
      let Ot;
      I(() => {
        Ve = Xe(Ne, 1, "menu svelte-zne36e", null, Ve, { on: w() }), ve(Ne, "aria-checked", w()), Ot = Xe(Tt, 1, "menu round svelte-zne36e", null, Ot, { open: e(K) === "more" }), ve(Tt, "aria-expanded", e(K) === "more");
      }), V("click", Ne, () => A()(!w())), V("click", Tt, (Mt) => Ze("more", Mt)), _(Ce, vt);
    };
    W(ht, (Ce) => {
      h() ? Ce(kt) : Ce(gt, -1);
    });
  }
  Rn(Le, (Ce) => Pn?.(Ce));
  var Q = v(Le, 2);
  {
    var ke = (Ce) => {
      to(Ce, {
        label: "Sort",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(De);
        },
        children: (vt, jt) => {
          var Pt = Lm(), xt = Ge(Pt);
          _t(xt, 23, () => e(pe), (Ee) => Ee.value, (Ee, Ne, Ve) => {
            var $e = Pm();
            let st;
            var lt = f($e), Ht = f(lt);
            I(() => {
              st = Xe($e, 1, "item svelte-zne36e", null, st, {
                pair: e(Ve) > 0 && e(Ve) % 2 === 0,
                on: e(Ne).value === o()
              }), ve($e, "aria-checked", e(Ne).value === o()), ve($e, "data-current", e(Ne).value === o()), C(Ht, e(Ne).label);
            }), V("click", $e, () => {
              p()(e(Ne).value), Te();
            }), _(Ee, $e);
          });
          var Xt = v(xt, 2);
          {
            var Se = (Ee) => {
              var Ne = Om(), Ve = v(f(Ne), 2);
              _t(Ve, 21, () => Di, ($e) => $e.value, ($e, st) => {
                var lt = zm();
                let Ht;
                var Ut = f(lt);
                I(() => {
                  Ht = Xe(lt, 1, "segment", null, Ht, { on: e(st).value === l() }), ve(lt, "aria-checked", e(st).value === l()), C(Ut, e(st).label);
                }), V("click", lt, () => R()(e(st).value)), _($e, lt);
              }), _(Ee, Ne);
            };
            W(Xt, (Ee) => {
              l() !== null && Ee(Se);
            });
          }
          _(vt, Pt);
        },
        $$slots: { default: !0 }
      });
    }, He = (Ce) => {
      to(Ce, {
        label: "Style",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(De);
        },
        children: (vt, jt) => {
          Hd(vt, {
            get groups() {
              return y();
            },
            get mix() {
              return S();
            },
            get onmix() {
              return E();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, tt = (Ce) => {
      to(Ce, {
        label: "Filters",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(De);
        },
        children: (vt, jt) => {
          jd(vt, {
            get dimensions() {
              return e(fe);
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
    }, pt = (Ce) => {
      to(Ce, {
        label: "Stacks",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(De);
        },
        children: (vt, jt) => {
          {
            let Pt = /* @__PURE__ */ q(() => r()?.stacking), xt = /* @__PURE__ */ q(() => !g() && c() !== null && c() === u());
            qd(vt, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Pt);
              },
              get selected() {
                return k();
              },
              get none() {
                return e(xt);
              },
              get onstack() {
                return L();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, mt = (Ce) => {
      to(Ce, {
        label: "More",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(De);
        },
        children: (vt, jt) => {
          var Pt = Dm(), xt = f(Pt);
          {
            var Xt = (Ee) => {
              var Ne = Nm(), Ve = Ge(Ne);
              {
                var $e = (lt) => {
                  var Ht = Cm(), Ut = Ge(Ht), Tt = v(Ut, 2);
                  V("click", Ut, () => location.assign("/people")), V("click", Tt, () => location.assign("/accounts")), _(lt, Ht);
                };
                W(Ve, (lt) => {
                  ls && lt($e);
                });
              }
              var st = v(Ve, 2);
              V("click", st, () => G()()), _(Ee, Ne);
            }, Se = (Ee) => {
              var Ne = Im(), Ve = Ge(Ne), $e = v(Ve, 2), st = v($e, 2), lt = v(st, 2);
              V("click", Ve, () => location.assign("/add")), V("click", $e, () => location.assign("/people")), V("click", st, () => ge()()), V("click", lt, () => location.assign("/out")), _(Ee, Ne);
            };
            W(xt, (Ee) => {
              G() ? Ee(Xt) : Ee(Se, -1);
            });
          }
          _(vt, Pt);
        },
        $$slots: { default: !0 }
      });
    };
    W(Q, (Ce) => {
      e(K) === "sort" ? Ce(ke) : e(K) === "mix" && y() ? Ce(He, 1) : e(K) === "filters" ? Ce(tt, 2) : e(K) === "stacks" ? Ce(pt, 3) : e(K) === "more" && Ce(mt, 4);
    });
  }
  Gn(Re, (Ce) => m(ee, Ce), () => e(ee));
  var ut = v(Re, 2);
  {
    var At = (Ce) => {
      var vt = Km(), jt = Ge(vt), Pt = f(jt);
      {
        var xt = (Ne) => {
          var Ve = Wm(), $e = Ge(Ve), st = f($e), lt = f(st), Ht = v(st, 2), Ut = f(Ht), Tt = v(Ht, 2);
          {
            var Ot = (un) => {
              var $t = jm(), en = v(Ge($t), 2), aa = f(en), ra = v(en, 2), yn = f(ra);
              I(
                (ua) => {
                  C(aa, ua), C(yn, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => ft(k().stacks)]
              ), _(un, $t);
            };
            W(Tt, (un) => {
              k().stacks && un(Ot);
            });
          }
          var Mt = v($e, 2);
          {
            var Rt = (un) => {
              var $t = Fm();
              let en;
              I(() => {
                en = Xe($t, 1, "menu", null, en, { go: !ie().theirs }), $t.disabled = se();
              }), V("click", $t, () => H()()), _(un, $t);
            };
            W(Mt, (un) => {
              H() && un(Rt);
            });
          }
          var hn = v(Mt, 2);
          {
            var zn = (un) => {
              var $t = Bm(), en = f($t);
              I(() => {
                $t.disabled = se(), C(en, te() ? "Put back" : "Take out");
              }), V("click", $t, () => F()()), _(un, $t);
            };
            W(hn, (un) => {
              F() && un(zn);
            });
          }
          var kn = v(hn, 2);
          {
            var Nn = (un) => {
              const $t = /* @__PURE__ */ q(() => {
                const { name: Xn, photos: Fe } = ie().one;
                return { name: Xn, photos: Fe };
              });
              var en = qm();
              let aa;
              var ra = f(en), yn = f(ra), ua = v(ra, 2);
              {
                var ar = (Xn) => {
                  var Fe = Hm(), wa = f(Fe);
                  I((jr) => C(wa, `in ${jr ?? ""}`), [() => ft(e($t).photos)]), _(Xn, Fe);
                };
                W(ua, (Xn) => {
                  e($t).photos < k().photos && Xn(ar);
                });
              }
              I(() => {
                aa = Xe(en, 1, "menu not svelte-zne36e", null, aa, { go: ie().theirs }), en.disabled = se(), ve(en, "title", `${e($t).name ?? ""} is in none of the selected photos`), C(yn, `Not ${e($t).name ?? ""}`);
              }), V("click", en, () => Ie(ie().one)), _(un, en);
            };
            W(kn, (un) => {
              ie().one && un(Nn);
            });
          }
          var vn = v(kn, 2);
          {
            var Wt = (un) => {
              var $t = Um();
              let en;
              var aa = f($t);
              {
                var ra = (yn) => {
                  var ua = fn("Wrong person");
                  _(yn, ua);
                };
                W(aa, (yn) => {
                  ie().one || yn(ra);
                });
              }
              I(() => {
                en = Xe($t, 1, "menu svelte-zne36e", null, en, { round: ie().one, open: e(K) === "who" }), $t.disabled = se(), ve($t, "aria-label", ie().one ? "Somebody else who is not in these" : null), ve($t, "aria-expanded", e(K) === "who");
              }), V("click", $t, bt), _(un, $t);
            };
            W(vn, (un) => {
              ie().all.length > 1 && un(Wt);
            });
          }
          var cn = v(vn, 2), Sa = v(cn, 2);
          I(
            (un) => {
              C(lt, un), C(Ut, k().photos === 1 ? "photo" : "photos");
            },
            [() => ft(k().photos)]
          ), V("click", cn, () => U()()), V("click", Sa, () => N()()), _(Ne, Ve);
        }, Xt = (Ne) => {
          var Ve = Ym(), $e = v(Ge(Ve), 2);
          V("click", $e, () => A()(!1)), _(Ne, Ve);
        };
        W(Pt, (Ne) => {
          k().photos ? Ne(xt) : Ne(Xt, -1);
        });
      }
      Rn(jt, (Ne) => Pn?.(Ne));
      var Se = v(jt, 2);
      {
        var Ee = (Ne) => {
          G1(Ne, {
            get x() {
              return e(rt);
            },
            get people() {
              return ie().all;
            },
            get disabled() {
              return se();
            },
            onnot: Ie
          });
        };
        W(Se, (Ne) => {
          e(K) === "who" && ie().all.length && Ne(Ee);
        });
      }
      ka(1, jt, () => Fs, () => ({ duration: 180 })), ka(2, jt, () => Fs, () => ({ duration: 120 })), _(Ce, vt);
    };
    W(ut, (Ce) => {
      w() && !h() && Ce(At);
    });
  }
  I(
    (Ce) => {
      wt = Xe(nt, 1, "glass lifts tally svelte-zne36e", null, wt, { paired: i().on, loading: g() }), ve(nt, "aria-busy", g()), C(ne, Ce), C(je, e(ye) === 1 ? "photo" : "photos"), ct = Xe(Le, 1, "glass lifts bar svelte-zne36e", null, ct, { chipped: e(Je) });
    },
    [() => e(ye) === null ? "…" : ft(e(ye))]
  ), Ir(Be, "clientWidth", (Ce) => m(X, Ce)), _(n, xe), Dt();
}
Bt(["click"]);
function Vm(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function Jm(n, { delay: t = 0, duration: a = 400, easing: r = Vm, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (y) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${y[0].toUpperCase()}${y.slice(1)}`
    )
  ), g = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), w = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), p = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (y) => `overflow: hidden;opacity: ${Math.min(y * 20, 1) * l};${i}: ${y * c}px;padding-${u[0]}: ${y * g}px;padding-${u[1]}: ${y * h}px;margin-${u[0]}: ${y * w}px;margin-${u[1]}: ${y * k}px;border-${u[0]}-width: ${y * b}px;border-${u[1]}-width: ${y * p}px;min-${i}: 0`
  };
}
var Zm = /* @__PURE__ */ Zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function is(n, t) {
  const a = {
    sort: "M7 5v14M7 19l-3.2-3.2M7 19l3.2-3.2M17 19V5M17 5l-3.2 3.2M17 5l3.2 3.2",
    filter: "M4 7h16M7 12h10M10 17h4",
    mix: "M4 7h8M16.5 7H20M4 17h3.5M12 17h8M14.2 4.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4zM9.8 14.8a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4z",
    stacks: "M7.5 4.5h9M5.8 8h12.4M6 11.5h12a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2z",
    select: "M12 3.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zM8.3 12.3l2.6 2.6 4.9-5.3",
    person: "M12 4a4 4 0 1 1 0 8 4 4 0 0 1 0-8zM4.8 20a7.2 7.2 0 0 1 14.4 0",
    close: "M6 6l12 12M18 6 6 18",
    back: "M14.5 5 7.5 12l7 7",
    next: "M9.5 5l7 7-7 7",
    moon: "M19.5 14.2A8 8 0 1 1 9.8 4.5a6.4 6.4 0 0 0 9.7 9.7z",
    sun: "M12 7.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4zM12 2.8v1.8M12 19.4v1.8M2.8 12h1.8M19.4 12h1.8M5.5 5.5l1.3 1.3M17.2 17.2l1.3 1.3M5.5 18.5l1.3-1.3M17.2 6.8l1.3-1.3",
    out: "M10.2 4.5H7a2.2 2.2 0 0 0-2.2 2.2v10.6A2.2 2.2 0 0 0 7 19.5h3.2M15.2 8l4 4-4 4M19 12h-8.8",
    keep: "M8.5 3.5h7a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2h-7a2 2 0 0 1-2-2v-13a2 2 0 0 1 2-2zM12 8v6.4M12 14.4l-2.4-2.4M12 14.4l2.4-2.4",
    zoom: "M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.3 15.3 20 20M10.5 7.9v5.2M7.9 10.5h5.2",
    smaller: "M9.1 8.9h5.8a1.6 1.6 0 0 1 1.6 1.6v3a1.6 1.6 0 0 1-1.6 1.6H9.1a1.6 1.6 0 0 1-1.6-1.6v-3a1.6 1.6 0 0 1 1.6-1.6z",
    larger: "M5.6 5.9h12.8a2.6 2.6 0 0 1 2.6 2.6v7a2.6 2.6 0 0 1-2.6 2.6H5.6A2.6 2.6 0 0 1 3 15.5v-7a2.6 2.6 0 0 1 2.6-2.6z"
  };
  var r = Zm(), s = f(r);
  I(() => ve(s, "d", a[t.name])), _(n, r);
}
var Qm = /* @__PURE__ */ M('<span class="n"> </span>'), $m = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), e0 = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), t0 = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), n0 = /* @__PURE__ */ M('<button class="item own svelte-1rx2grp" data-item=""><span class="name">Let this app update itself<small class="svelte-1rx2grp">Android asks you to allow it, once</small></span></button>'), a0 = /* @__PURE__ */ M('<p class="quiet svelte-1rx2grp">A newer version of this app installs itself a while after you close it.</p>'), r0 = /* @__PURE__ */ M('<p class="quiet svelte-1rx2grp">There is a newer version of this app. Open this site in Chrome to get it, and install it over this one.</p>'), s0 = /* @__PURE__ */ M('<a class="item own svelte-1rx2grp" href="/app" download="" data-item=""><span class="name">Get the Android app<small class="svelte-1rx2grp">It brings photos in with the app closed</small></span></a>'), o0 = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <!> <p class="quiet svelte-1rx2grp"> </p></div>');
function l0(n, t) {
  It(t, !0), bn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [hl]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ q(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((E) => {
      const [R, L] = a[E.edge] ?? [`Up to ${E.edge} pixels`, "To zoom in further"];
      return { ...E, name: R, hint: L };
    })
  ]), s = /* @__PURE__ */ q(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ q(() => `${na(t.keeping.done)} of ${na(t.keeping.total)}`), l = /* @__PURE__ */ q(() => t.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ q(() => ({
    working: t.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    sealing: `Encrypting the photos already here: ${e(o)}. ${e(l)}`,
    wifi: `${t.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: t.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var c = o0(), u = f(c);
  _t(u, 21, () => e(r), (E) => E.edge, (E, R) => {
    var L = $m();
    let T;
    var z = f(L), j = f(z), D = v(j), A = f(D), U = v(z, 2);
    {
      var N = (H) => {
        var F = Qm(), te = f(F);
        I((ie) => C(te, ie), [() => na(e(R).bytes)]), _(H, F);
      };
      W(U, (H) => {
        e(R).bytes && H(N);
      });
    }
    I(() => {
      T = Xe(L, 1, "item svelte-1rx2grp", null, T, { on: e(R).edge === t.keeping.level }), ve(L, "aria-checked", e(R).edge === t.keeping.level), C(j, e(R).name), C(A, e(R).hint);
    }), V("click", L, () => e(R).edge !== t.keeping.level && t.onkeep(e(R).edge)), _(E, L);
  });
  var d = v(u, 2);
  {
    var g = (E) => {
      var R = t0(), L = f(R);
      {
        var T = (D) => {
          var A = e0(), U = f(A);
          let N;
          I(() => N = Jt(U, "", N, { width: `${e(s) * 100}%` })), _(D, A);
        };
        W(L, (D) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && D(T);
        });
      }
      var z = v(L, 2), j = f(z);
      I(() => C(j, e(i))), _(E, R);
    };
    W(d, (E) => {
      t.keeping.level && e(i) && E(g);
    });
  }
  var h = v(d, 2);
  {
    var w = (E) => {
      var R = n0();
      V("click", R, () => t.onallow()), _(E, R);
    }, k = (E) => {
      var R = a0();
      _(E, R);
    }, b = (E) => {
      var R = r0();
      _(E, R);
    }, p = (E) => {
      var R = s0();
      _(E, R);
    };
    W(h, (E) => {
      t.keeping.updates === !1 ? E(w) : t.keeping.app && t.keeping.updates ? E(k, 1) : t.keeping.app && t.keeping.closed ? E(b, 2) : t.keeping.app && E(p, 3);
    });
  }
  var y = v(h, 2), S = f(y);
  I(() => C(S, `${t.keeping.sealed ? "Kept photos are encrypted, and open" : "Kept photos open"} without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.`)), _(n, c), Dt();
}
Bt(["click"]);
var i0 = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function Jr(n, t) {
  It(t, !0);
  let a = re(t, "slim", 3, !1), r = /* @__PURE__ */ J(null);
  bn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (g) => {
        const h = (1 - g) ** 3;
        return `opacity: ${Math.min(1, g * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = i0();
  let l;
  var i = f(o);
  Mo(i, () => t.children), Gn(o, (c) => m(r, c), () => e(r)), Rn(o, (c) => Pn?.(c)), I(() => {
    l = Xe(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ve(o, "aria-label", t.label);
  }), V("keydown", o, function(...c) {
    ml?.apply(this, c);
  }), ka(1, o, () => s, () => ({ duration: 240 })), ka(2, o, () => s, () => ({ duration: 120 })), _(n, o), Dt();
}
Bt(["keydown"]);
var c0 = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function u0(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(!1);
  const r = /* @__PURE__ */ q(() => Vd(t.size) / 100);
  function s(b) {
    const p = fo(t.size, b);
    p !== null && t.onzoom(p);
  }
  function o(b) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    p && (b.preventDefault(), b.stopPropagation(), s(p));
  }
  var l = c0();
  let i, c;
  var u = f(l), d = f(u);
  is(d, { name: "smaller" });
  var g = v(u, 2), h = v(f(g), 4), w = v(g, 2), k = f(w);
  is(k, { name: "larger" }), I(
    (b, p) => {
      i = Xe(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Jt(l, "", c, { "--at": e(r) }), u.disabled = b, ve(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), hr(h, e(r) * 100), w.disabled = p;
    },
    [
      () => fo(t.size, -1) === null,
      () => fo(t.size, 1) === null
    ]
  ), V("click", u, () => s(-1)), V("input", h, (b) => t.onzoom(Jd(b.currentTarget.valueAsNumber))), V("keydown", h, o), V("pointerdown", h, () => m(a, !0)), V("pointerup", h, () => m(a, !1)), Lt("pointercancel", h, () => m(a, !1)), V("change", h, () => m(a, !1)), V("click", w, () => s(1)), _(n, l), Dt();
}
Bt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const bs = (n, t = Zt, a = Zt, r = Zt, s) => {
  let o = /* @__PURE__ */ bo(() => bi(s?.(), !1));
  var l = v0(), i = f(l);
  is(i, {
    get name() {
      return t();
    }
  }), I(() => {
    ve(l, "aria-label", a()), l.disabled = e(o);
  }), V("click", l, function(...c) {
    r()?.apply(this, c);
  }), _(n, l);
}, Bc = (n, t = Zt, a = Zt, r = Zt, s = Zt) => {
  var o = p0();
  _t(o, 21, a, (l) => l.value, (l, i) => {
    var c = g0();
    let u;
    var d = f(c);
    I(() => {
      u = Xe(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ve(c, "aria-checked", e(i).value === r()), C(d, e(i).label);
    }), V("click", c, () => s()(e(i).value)), _(l, c);
  }), I(() => ve(o, "aria-label", t())), _(n, o);
};
var d0 = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), f0 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), v0 = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), h0 = /* @__PURE__ */ M("<!> <!> <!>", 1), g0 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), p0 = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), m0 = /* @__PURE__ */ M('<button aria-label="People"><!></button>'), w0 = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), _0 = /* @__PURE__ */ M('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), b0 = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), y0 = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), x0 = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), k0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), S0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), M0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), E0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), T0 = /* @__PURE__ */ M('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), A0 = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), R0 = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), P0 = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), z0 = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), O0 = /* @__PURE__ */ M('<button class="clear svelte-cmxzsd">Accounts</button>'), L0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), C0 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), N0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), I0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), D0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), j0 = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), F0 = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), B0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), H0 = /* @__PURE__ */ M('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function q0(n, t) {
  It(t, !0);
  const a = (Se, Ee = Zt, Ne = Zt, Ve = Zt, $e) => {
    let st = /* @__PURE__ */ bo(() => bi($e?.(), 0));
    var lt = f0();
    let Ht;
    var Ut = f(lt);
    is(Ut, {
      get name() {
        return Ne();
      }
    });
    var Tt = v(Ut, 2);
    {
      var Ot = (Mt) => {
        var Rt = d0(), hn = f(Rt);
        I(() => C(hn, e(st))), _(Mt, Rt);
      };
      W(Tt, (Mt) => {
        e(st) && Mt(Ot);
      });
    }
    I(() => {
      Ht = Xe(lt, 1, "tool svelte-cmxzsd", null, Ht, { on: e(ye) === Ee() }), ve(lt, "aria-label", Ve()), ve(lt, "aria-expanded", e(ye) === Ee());
    }), V("click", lt, (Mt) => Ie(Ee(), Mt)), _(Se, lt);
  }, r = (Se) => {
    var Ee = h0(), Ne = Ge(Ee);
    a(Ne, () => "stacks", () => "stacks", () => "Stacks");
    var Ve = v(Ne, 2);
    a(Ve, () => "zoom", () => "zoom", () => "Zoom");
    var $e = v(Ve, 2);
    bs($e, () => e(qe) === "dark" ? "sun" : "moon", () => e(qe) === "dark" ? "White background" : "Black background", () => () => m(qe, Li(e(qe) === "dark" ? "light" : "dark"), !0)), _(Se, Ee);
  };
  let s = re(t, "facets", 3, null), o = re(t, "filters", 19, () => ({})), l = re(t, "sort", 3, "newest"), i = re(t, "dates", 3, null), c = re(t, "stacking", 19, () => ({ on: !1, level: null })), u = re(t, "total", 3, null), d = re(t, "tiles", 3, null), g = re(t, "stacked", 3, null), h = re(t, "loading", 3, !1), w = re(t, "day", 3, null), k = re(t, "selecting", 3, !1), b = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = re(t, "onfilter", 3, () => {
  }), y = re(t, "onsort", 3, () => {
  }), S = re(t, "mixes", 3, null), E = re(t, "mix", 19, () => ({})), R = re(t, "onmix", 3, () => {
  }), L = re(t, "ondates", 3, () => {
  }), T = re(t, "onstack", 3, () => {
  }), z = re(t, "onzoom", 3, () => {
  }), j = re(t, "onclear", 3, () => {
  }), D = re(t, "onday", 3, () => {
  }), A = re(t, "onleaveday", 3, () => {
  }), U = re(t, "onselecting", 3, () => {
  }), N = re(t, "oncopy", 3, () => {
  }), H = re(t, "onstackthese", 3, null), F = re(t, "ontakeout", 3, null), te = re(t, "seeingOut", 3, !1), ie = re(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = re(t, "onnot", 3, () => {
  }), se = re(t, "fixing", 3, !1), ge = re(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), G = re(
    t,
    "onpeople",
    3,
    null
    // the same
  ), K = re(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), ee = re(t, "onkeep", 3, () => {
  }), X = re(t, "onlookkeep", 3, () => {
  }), be = re(
    t,
    "onallow",
    3,
    () => {
    }
    // the app is to be let update itself
  ), ye = /* @__PURE__ */ J(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), ue = /* @__PURE__ */ J(0), fe = null, pe = /* @__PURE__ */ J(null), qe = /* @__PURE__ */ J(qt(Oi())), Z = /* @__PURE__ */ J(
    !1
    // the corner's icon has opened into its words
  );
  const we = /* @__PURE__ */ q(() => d() ?? u()), ce = /* @__PURE__ */ q(() => c().on ? g() ?? 0 : 0), me = /* @__PURE__ */ q(() => Id(s(), o())), Je = /* @__PURE__ */ q(() => Dd(e(me), o())), et = /* @__PURE__ */ q(() => k() && !w()), De = (Se, Ee) => `${ft(Se)} ${Se === 1 ? Ee : Ee + "s"}`, Oe = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ze = /* @__PURE__ */ q(() => s()?.sorts ?? []), Te = /* @__PURE__ */ q(() => e(Ze).flatMap((Se, Ee) => Ee % 2 ? [] : [
    {
      name: Oe[Se.value] ?? Se.label,
      ways: e(Ze).slice(Ee, Ee + 2)
    }
  ])), Ye = /* @__PURE__ */ q(() => e(Te).find(({ ways: Se }) => Se.some((Ee) => Ee.value === l()))), rt = /* @__PURE__ */ q(() => e(Ze).find((Se) => Se.value === l())?.label ?? "");
  function bt(Se) {
    p()(Se.dimension, o()[Se.dimension].filter((Ee) => Ee !== Se.value));
  }
  function Ie(Se, Ee) {
    fe = Ee.currentTarget;
    const { left: Ne, width: Ve } = fe.getBoundingClientRect();
    m(ue, Ne + Ve / 2), m(ye, e(ye) === Se ? "" : Se, !0);
  }
  zt(() => e(ye) ? mo(() => m(ye, "")) : void 0), zt(() => e(et) && !e(ye) ? mo(() => U()(!1)) : void 0);
  function Qe(Se) {
    Se.key !== "Escape" || !e(ye) || (m(ye, ""), fe?.focus({ preventScroll: !0 }));
  }
  function he() {
    e(Z) && ge()(), m(Z, !e(Z));
  }
  zt(() => {
    if (!e(Z)) return;
    const Se = setTimeout(() => m(Z, !1), 5e3);
    return () => clearTimeout(Se);
  });
  function xe(Se) {
    Se.target.closest(".out") || m(Z, !1), !(!e(ye) || Se.target.closest(".popover, .pill, .corner")) && (Se.preventDefault(), Se.stopPropagation(), m(ye, ""));
  }
  zt(() => {
    w()?.day, e(et), m(ye, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", e(ye) || e(Z) ? "hidden" : "visible"));
  const Re = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  bn(() => {
    const Se = document.documentElement.style, Ee = new ResizeObserver(() => Se.setProperty("--header-h", `calc(${e(pe).offsetHeight}px - var(--header-top))`));
    Ee.observe(e(pe));
    for (const [Ne, Ve] of Object.entries(Re)) Se.setProperty(Ne, Ve);
    return () => {
      Ee.disconnect();
      for (const Ne in Re) Se.removeProperty(Ne);
    };
  });
  var Ue = H0();
  Lt("keydown", _n, Qe), Lt("click", _n, xe, !0);
  var nt = Ge(Ue);
  let wt;
  var Et = f(nt);
  let le;
  var ne = f(Et), Ae = v(Et, 2), je = f(Ae), it = v(Ae, 2);
  {
    var yt = (Se) => {
      var Ee = m0();
      let Ne;
      var Ve = f(Ee);
      is(Ve, { name: "person" }), I(() => Ne = Xe(Ee, 1, "corner svelte-cmxzsd", null, Ne, { away: e(Z), beside: K() })), V("click", Ee, () => G()()), _(Se, Ee);
    };
    W(it, (Se) => {
      G() && !w() && Se(yt);
    });
  }
  var Be = v(it, 2);
  {
    var Le = (Se) => {
      var Ee = w0();
      let Ne;
      var Ve = f(Ee);
      is(Ve, { name: "keep" }), I(() => {
        Ne = Xe(Ee, 1, "corner svelte-cmxzsd", null, Ne, { away: e(Z) }), ve(Ee, "aria-expanded", e(ye) === "keep");
      }), V("click", Ee, ($e) => Ie("keep", $e)), _(Se, Ee);
    };
    W(Be, (Se) => {
      K() && !w() && Se(Le);
    });
  }
  var ct = v(Be, 2);
  {
    var ht = (Se) => {
      var Ee = _0();
      let Ne;
      var Ve = f(Ee);
      is(Ve, { name: "out" }), I(() => {
        Ne = Xe(Ee, 1, "out svelte-cmxzsd", null, Ne, { open: e(Z) }), ve(Ee, "aria-expanded", e(Z));
      }), V("click", Ee, he), _(Se, Ee);
    };
    W(ct, (Se) => {
      ge() && !w() && Se(ht);
    });
  }
  var kt = v(ct, 2);
  {
    var gt = (Se) => {
      var Ee = y0();
      _t(Ee, 21, () => e(Je), (Ne) => Ne.dimension + " " + Ne.value, (Ne, Ve) => {
        var $e = b0(), st = f($e), lt = f(st);
        I(() => {
          ve($e, "aria-label", `Remove ${e(Ve).title ?? ""}: ${e(Ve).label ?? ""}`), C(lt, e(Ve).label);
        }), V("click", $e, () => bt(e(Ve))), _(Ne, $e);
      }), _(Se, Ee);
    };
    W(kt, (Se) => {
      e(Je).length && !w() && Se(gt);
    });
  }
  Gn(nt, (Se) => m(pe, Se), () => e(pe));
  var Q = v(nt, 2);
  let ke;
  var He = f(Q);
  {
    var tt = (Se) => {
      var Ee = A0(), Ne = Ge(Ee);
      bs(Ne, () => "close", () => "Stop selecting", () => () => U()(!1));
      var Ve = v(Ne, 2), $e = f(Ve);
      {
        var st = (Tt) => {
          var Ot = k0(), Mt = Ge(Ot), Rt = f(Mt), hn = v(Mt, 2);
          {
            var zn = (kn) => {
              var Nn = x0(), vn = f(Nn);
              I((Wt) => C(vn, Wt), [() => De(b().stacks, "stack")]), _(kn, Nn);
            };
            W(hn, (kn) => {
              b().stacks && kn(zn);
            });
          }
          I((kn) => C(Rt, kn), [() => De(b().photos, "photo")]), _(Tt, Ot);
        }, lt = (Tt) => {
          var Ot = S0();
          _(Tt, Ot);
        };
        W($e, (Tt) => {
          b().photos ? Tt(st) : Tt(lt, -1);
        });
      }
      var Ht = v(Ve, 2);
      {
        var Ut = (Tt) => {
          var Ot = T0(), Mt = Ge(Ot);
          {
            var Rt = (Wt) => {
              a(Wt, () => "who", () => "person", () => "Who is not in these photos");
            };
            W(Mt, (Wt) => {
              ie().all.length && Wt(Rt);
            });
          }
          var hn = v(Mt, 2), zn = v(hn, 2);
          {
            var kn = (Wt) => {
              var cn = M0();
              I(() => cn.disabled = se()), V("click", cn, () => H()()), _(Wt, cn);
            };
            W(zn, (Wt) => {
              H() && Wt(kn);
            });
          }
          var Nn = v(zn, 2);
          {
            var vn = (Wt) => {
              var cn = E0(), Sa = f(cn);
              I(() => {
                cn.disabled = se(), C(Sa, te() ? "Put back" : "Take out");
              }), V("click", cn, () => F()()), _(Wt, cn);
            };
            W(Nn, (Wt) => {
              F() && Wt(vn);
            });
          }
          V("click", hn, () => N()()), _(Tt, Ot);
        };
        W(Ht, (Tt) => {
          b().photos && Tt(Ut);
        });
      }
      _(Se, Ee);
    }, pt = (Se) => {
      var Ee = R0(), Ne = Ge(Ee);
      bs(Ne, () => "close", () => "Back to all photos", () => () => A()());
      var Ve = v(Ne, 2);
      bs(Ve, () => "back", () => "Previous day", () => () => D()(w().previous), () => !w().previous);
      var $e = v(Ve, 2);
      bs($e, () => "next", () => "Next day", () => () => D()(w().next), () => !w().next);
      var st = v($e, 2);
      r(st), _(Se, Ee);
    }, mt = (Se) => {
      var Ee = P0(), Ne = Ge(Ee);
      a(Ne, () => "filters", () => "filter", () => "Filters", () => e(Je).length);
      var Ve = v(Ne, 2);
      a(Ve, () => "sort", () => "sort", () => "Sort");
      var $e = v(Ve, 2);
      {
        var st = (Ut) => {
          a(Ut, () => "mix", () => "mix", () => "Style");
        };
        W($e, (Ut) => {
          S() && Ut(st);
        });
      }
      var lt = v($e, 2);
      r(lt);
      var Ht = v(lt, 2);
      bs(Ht, () => "select", () => "Select", () => () => U()(!0)), _(Se, Ee);
    };
    W(He, (Se) => {
      e(et) ? Se(tt) : w() ? Se(pt, 1) : Se(mt, -1);
    });
  }
  Rn(Q, (Se) => Pn?.(Se));
  var ut = v(Q, 2);
  {
    var At = (Se) => {
      Jr(Se, {
        label: "Filters",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          var Ve = L0(), $e = Ge(Ve), st = v(f($e), 2);
          {
            var lt = (Ot) => {
              var Mt = z0(), Rt = Ge(Mt), hn = f(Rt), zn = v(Rt, 2);
              I((kn) => C(hn, kn), [
                () => e(we) === null ? "" : De(e(we), "photo")
              ]), V("click", zn, () => j()()), _(Ot, Mt);
            }, Ht = (Ot) => {
              var Mt = O0();
              V("click", Mt, () => location.assign("/accounts")), _(Ot, Mt);
            };
            W(st, (Ot) => {
              e(Je).length ? Ot(lt) : ls && Ot(Ht, 1);
            });
          }
          var Ut = v($e, 2), Tt = f(Ut);
          jd(Tt, {
            get dimensions() {
              return e(me);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), _(Ee, Ve);
        },
        $$slots: { default: !0 }
      });
    }, Ce = (Se) => {
      Jr(Se, {
        label: "Sort",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          var Ve = D0(), $e = v(Ge(Ve), 2), st = f($e);
          _t(st, 21, () => e(Te), (Ot) => Ot.name, (Ot, Mt) => {
            var Rt = C0();
            let hn;
            var zn = f(Rt), kn = f(zn);
            I(() => {
              hn = Xe(Rt, 1, "item svelte-cmxzsd", null, hn, { on: e(Mt) === e(Ye) }), ve(Rt, "aria-checked", e(Mt) === e(Ye)), C(kn, e(Mt).name);
            }), V("click", Rt, () => e(Mt) !== e(Ye) && y()(e(Mt).ways[0].value)), _(Ot, Rt);
          });
          var lt = v(st, 2);
          {
            var Ht = (Ot) => {
              var Mt = N0(), Rt = f(Mt);
              Bc(Rt, () => "Order", () => e(Ye).ways, l, y), _(Ot, Mt);
            };
            W(lt, (Ot) => {
              e(Ye) && Ot(Ht);
            });
          }
          var Ut = v(lt, 2);
          {
            var Tt = (Ot) => {
              var Mt = I0(), Rt = v(f(Mt), 2);
              Bc(Rt, () => "Dates", () => Di, i, L), ka(3, Mt, () => Jm, () => ({ duration: 200 })), _(Ot, Mt);
            };
            W(Ut, (Ot) => {
              i() !== null && Ot(Tt);
            });
          }
          _(Ee, Ve);
        },
        $$slots: { default: !0 }
      });
    }, vt = (Se) => {
      Jr(Se, {
        label: "Style",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          var Ve = j0(), $e = f(Ve);
          Hd($e, {
            get groups() {
              return S();
            },
            get mix() {
              return E();
            },
            get onmix() {
              return R();
            }
          }), _(Ee, Ve);
        },
        $$slots: { default: !0 }
      });
    }, jt = (Se) => {
      Jr(Se, {
        label: "Stacks",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          var Ve = F0(), $e = f(Ve);
          {
            let st = /* @__PURE__ */ q(() => s()?.stacking), lt = /* @__PURE__ */ q(() => !h() && u() !== null && u() === d());
            qd($e, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(st);
              },
              get selected() {
                return b();
              },
              get none() {
                return e(lt);
              },
              get onstack() {
                return T();
              }
            });
          }
          _(Ee, Ve);
        },
        $$slots: { default: !0 }
      });
    }, Pt = (Se) => {
      Jr(Se, {
        label: "Keep on this phone",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          var Ve = B0(), $e = v(Ge(Ve), 2);
          l0($e, {
            get keeping() {
              return K();
            },
            get onkeep() {
              return ee();
            },
            get onlook() {
              return X();
            },
            get onallow() {
              return be();
            }
          }), _(Ee, Ve);
        },
        $$slots: { default: !0 }
      });
    }, xt = (Se) => {
      Jr(Se, {
        label: "Who is not in these photos",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          Ud(Ee, {
            get people() {
              return ie().all;
            },
            get disabled() {
              return se();
            },
            onnot: (Ve) => {
              m(ye, ""), $()(Ve);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Xt = (Se) => {
      Jr(Se, {
        label: "Zoom",
        get from() {
          return e(ue);
        },
        slim: !0,
        children: (Ee, Ne) => {
          u0(Ee, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return z();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    W(ut, (Se) => {
      e(ye) === "filters" ? Se(At) : e(ye) === "sort" ? Se(Ce, 1) : e(ye) === "mix" && S() ? Se(vt, 2) : e(ye) === "stacks" ? Se(jt, 3) : e(ye) === "keep" && K() ? Se(Pt, 4) : e(ye) === "who" && ie().all.length ? Se(xt, 5) : e(ye) === "zoom" && Se(Xt, 6);
    });
  }
  I(
    (Se, Ee) => {
      wt = Xe(nt, 1, "title svelte-cmxzsd", null, wt, { three: G() && K() && !w() }), ve(Et, "aria-busy", h()), le = Xe(Et, 1, "svelte-cmxzsd", null, le, { loading: h() }), C(ne, Se), C(je, Ee), ke = Xe(Q, 1, "glass pill svelte-cmxzsd", null, ke, { picking: e(et) });
    },
    [
      () => w() ? mr(w().day, "short") : e(we) === null ? "Photos" : De(e(we), "photo"),
      () => [
        w() ? e(we) !== null && De(e(we), "photo") : e(rt),
        e(ce) > 0 && De(e(ce), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), _(n, Ue), Dt();
}
Bt(["click"]);
const vo = 12, Zd = (n, t, a) => ({ name: "AES-GCM", iv: n, additionalData: new TextEncoder().encode(`${t}/${a}`) });
async function U0(n, t, a, r) {
  const s = crypto.getRandomValues(new Uint8Array(vo)), o = new Uint8Array(await crypto.subtle.encrypt(Zd(s, t, a), n, r)), l = new Uint8Array(vo + o.length);
  return l.set(s), l.set(o, vo), l;
}
async function W0(n, t, a, r) {
  return crypto.subtle.decrypt(Zd(new Uint8Array(r, 0, vo), t, a), n, new Uint8Array(r, vo));
}
const Gi = "index.json", Y0 = /^(sealed|pictures)-(\d+|full)$/, _l = () => navigator.storage.getDirectory(), Xi = (n, t) => `${t ? "pictures" : "sealed"}-${To(n)}`;
async function Vi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (
    const a of
    /** @type {any} */
    (await _l()).keys()
  ) {
    const [, r, s] = Y0.exec(a) ?? [];
    n.includes(r) && t.add(kd(s));
  }
  return [...t];
}
const Qd = () => Vi(["sealed", "pictures"]), $d = () => Vi(["pictures"]);
async function vi(n, { create: t = !1, plain: a = !1 } = {}) {
  const r = await (await _l()).getDirectoryHandle(Xi(n, a), { create: t });
  let s = [];
  try {
    s = JSON.parse(await (await (await r.getFileHandle(Gi)).getFile()).text());
  } catch (o) {
    if (o.name !== "NotFoundError" && !(o instanceof SyntaxError)) throw o;
  }
  return { folder: r, packs: s };
}
async function ef(n) {
  (await $d()).includes(n) && await (await _l()).removeEntry(Xi(n, !0), { recursive: !0 });
}
async function tf(n) {
  await ef(n), (await Vi(["sealed"])).includes(n) && await (await _l()).removeEntry(Xi(n, !1), { recursive: !0 });
}
class As extends Error {
}
async function nf(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new As("could not be written", { cause: r });
  }
}
let K0 = 0;
async function af(n, t, a, r) {
  const s = await Promise.all(r.map(({ s: l, bytes: i }) => U0(t, To(a), l, i))), o = `${Date.now().toString(36)}-${K0++}`;
  try {
    await nf(n, o, new Blob(s));
  } catch (l) {
    throw await n.removeEntry(o).catch(() => {
    }), l;
  }
  return { name: o, ids: r.map(({ s: l }) => l), sizes: s.map((l) => l.length) };
}
async function G0(n, { name: t, ids: a, sizes: r }) {
  const s = new Uint8Array(await (await (await n.getFileHandle(t)).getFile()).arrayBuffer());
  let o = 0;
  const l = a.map((i, c) => ({ s: i, bytes: s.subarray(o, o += r[c]) }));
  return o === s.length ? l : null;
}
async function X0(n, t, a, r) {
  const s = r.length > 1 ? [r[0], r[r.length - 1]] : r;
  for (const { name: o, ids: l, sizes: i } of s) {
    const c = await (await (await n.getFileHandle(o)).getFile()).slice(0, i[0]).arrayBuffer();
    if (await W0(t, To(a), l[0], c).then(() => !0, () => !1)) return !0;
  }
  return !s.length;
}
const rf = (n, t) => nf(n, Gi, JSON.stringify(t));
async function hi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Gi && t.add(a);
  return t;
}
async function Wo(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const V0 = {
  goesOn: !0,
  can: () => !0,
  app: () => ea.version?.() ?? 1,
  // which the first does not say
  updates: () => ea.updates?.() ?? null,
  allow: () => ea.allow?.(),
  level: () => kd(ea.level()),
  choose: (n) => ea.keep(To(n)),
  lock: () => ea.lock(),
  /** A later one sees to this itself. The first shows what it kept for the owner to whoever is signed in. */
  signedIn(n) {
    !ea.version && n && this.level() && ea.keep("0");
  },
  /** It says how far it is with `photosapp`, as `{state, done, total}`. */
  follow(n) {
    window.addEventListener("photosapp", (t) => n(
      /** @type {CustomEvent} */
      t.detail
    )), n(JSON.parse(ea.told()));
  },
  async settle() {
    ea.sync();
    for (const n of await Qd()) await tf(n);
    return null;
  }
};
function J0(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const sf = "photos.keep", Z0 = 4, of = 3e3, lf = 3e7, Ll = () => Math.max(0, Number(localStorage.getItem(sf)) || 0), rl = () => navigator.serviceWorker.controller?.postMessage({ kept: !0 });
async function gi({ folder: n, packs: t }) {
  await rf(n, t), rl();
}
async function Q0({ edge: n, size: t, list: a }, r, s) {
  const o = await fetch(`/many/${To(n)}/${a.join(",")}`, { signal: s });
  if (!o.ok) throw new Error(`/many ${o.status}`);
  const l = new Uint8Array(await o.arrayBuffer()), i = J0(l);
  if (i.length !== a.length) throw new Error("/many was cut short");
  const c = i.flatMap((u, d) => u ? [{ s: a[d], bytes: l.subarray(...u) }] : []);
  !c.length || s.aborted || t.packs.push(await af(t.folder, r, n, c));
}
const Cl = (n) => n.reduce((t, a) => t + a, 0);
async function cf(n, t) {
  const a = new AbortController(), r = AbortSignal.any([n, a.signal]);
  let s = null;
  const o = (l) => {
    s ??= l, a.abort();
  };
  return await Promise.all(Array.from({ length: Z0 }, () => t(r).catch(o))), s;
}
async function $0(n, t, a) {
  const r = [];
  for (const i of await $d()) {
    const { folder: c, packs: u } = await vi(i, { plain: !0 }), d = await hi(c);
    r.push({ edge: i, folder: c, packs: u.filter(({ name: g }) => d.has(g)) });
  }
  if (!r.length) return;
  const s = Cl(r.flatMap(({ packs: i }) => i.flatMap(({ sizes: c }) => c)));
  let o = 0;
  a({ state: "sealing", done: o, total: s });
  const l = s > lf ? await uf() : null;
  try {
    for (const { edge: i, folder: c, packs: u } of r) {
      const d = await vi(i, { create: !0 }), g = await hi(d.folder);
      d.packs = d.packs.filter(({ name: S }) => g.delete(S)), await Wo(d.folder, g);
      const h = new Set(d.packs.flatMap(({ ids: S }) => S)), w = [];
      let k = performance.now();
      const b = async () => {
        for (let S = !1; ; S = !0) {
          const E = w.splice(0);
          try {
            await gi(d), await Wo(c, E.map(({ pack: R }) => R.name));
          } catch (R) {
            const L = E.pop();
            if (!(R instanceof As) || !L) throw R;
            if (w.unshift(...E), u.push(L.pack), o -= Cl(L.pack.sizes), !L.sealed) continue;
            d.packs.splice(d.packs.indexOf(L.sealed), 1), await Wo(d.folder, [L.sealed.name]);
            continue;
          }
          if (S && !E.length) throw new As("no room for a pack and the index");
          return E.length;
        }
      };
      let p = Promise.resolve(0);
      const y = () => (k = performance.now(), p = p.catch(() => 0).then(b));
      for (; ; ) {
        const S = await cf(t, async (R) => {
          for (let L; !R.aborted && (L = u.shift()); ) {
            try {
              const T = L.ids.every((j) => h.has(j)) ? null : await G0(c, L), z = T && await af(d.folder, n, i, T);
              z && d.packs.push(z), w.push({ pack: L, sealed: z });
            } catch (T) {
              throw u.push(L), T;
            }
            o += Cl(L.sizes), a({ done: o }), performance.now() - k > of && await y();
          }
        }), E = await y();
        if (t.aborted) return;
        if (!S && !u.length) break;
        if (S && !(S instanceof As)) throw S;
        if (!E) throw S ?? new As("no room for the index");
      }
      await ef(i);
    }
  } finally {
    l?.release().catch(() => {
    });
  }
  rl();
}
async function uf() {
  try {
    return await navigator.wakeLock?.request("screen");
  } catch {
    return null;
  }
}
const ew = {
  goesOn: !1,
  needsKey: !0,
  can: () => "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}),
  level: Ll,
  app: () => /Android/.test(navigator.userAgent) ? 0 : 1 / 0,
  choose(n) {
    localStorage.setItem(sf, String(n)), n && navigator.storage?.persist?.();
  },
  async settle({ signal: n, key: t, read: a, show: r, again: s, wifi: o }) {
    const l = Ll();
    for (const g of await Qd()) g > l && await tf(g);
    if (rl(), !l)
      return r({ state: "", done: 0, total: 0 }), null;
    if (!t) throw new Error("no key");
    if (await $0(t, n, r), n.aborted) return null;
    const i = await a(n), c = [];
    let u = 0, d = 0;
    for (const { edge: g, bytes: h, photos: w } of i) {
      if (g > l || !w.length) continue;
      const { folder: k, packs: b } = await vi(g, { create: !0 }), p = await hi(k);
      let y = b.filter(({ name: T }) => p.has(T));
      await X0(k, t, g, y) || (y = []);
      const { good: S, missing: E } = Fh(w, y);
      for (const { name: T } of S) p.delete(T);
      await Wo(k, p), S.length < b.length && await rf(k, S);
      const R = { folder: k, packs: S }, L = h / w.length;
      d += h, u += L * (w.length - E.length);
      for (const T of jh(E, Dh(g))) c.push({ size: R, edge: g, list: T, each: L });
    }
    return rl(), n.aborted || (r({ done: u, total: d, state: c.length ? "working" : "kept" }), !c.length) ? null : async (g) => {
      const h = new Set(c.map(({ size: k }) => k)), w = d - u > lf ? await uf() : null;
      try {
        await g();
        let k = performance.now();
        const b = await cf(n, async (p) => {
          for (let y; !p.aborted && (y = c.shift()); ) {
            if (o(), Ll() !== l) return void s();
            await Q0(y, t, p), u += y.each * y.list.length, p.aborted || r({ done: u }), !(performance.now() - k < of) && (k = performance.now(), await gi(y.size));
          }
        });
        for (const p of h) await gi(p).catch(() => {
        });
        if (b) throw b;
      } finally {
        w?.release().catch(() => {
        });
      }
      n.aborted || r({ state: "kept", done: d });
    };
  }
}, On = ea ? V0 : ew, Lo = "photos.keep.views", tw = 3e4, nw = 5 * 6e4, aw = () => "serviceWorker" in navigator && "caches" in window && On.can();
class Nl extends Error {
}
function rw({ onState: n, onSaid: t, views: a }) {
  const r = { level: On.level(), offers: null, app: 0, updates: null, state: "", done: 0, total: 0, closed: On.goesOn, sealed: !On.goesOn || On.app() > 2 };
  let s = new AbortController(), o = Promise.resolve(), l = null, i = 0, c = 0, u = !1, d = 0;
  const g = (A) => {
    Object.assign(r, A), n({ ...r });
  }, h = On.follow ? () => {
  } : g, w = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), k = () => {
    if (w()) throw new Nl();
  }, b = () => navigator.serviceWorker.controller;
  function p() {
    return new Promise((A) => {
      const { port1: U, port2: N } = new MessageChannel();
      U.onmessage = ({ data: H }) => A(H), b().postMessage({ ask: "check", key: !!(On.needsKey && On.level()) }, [N]);
    });
  }
  async function y() {
    if (!b()) return;
    i = Date.now();
    const A = await p();
    if (t(A), !A.signedOut) {
      if (On.signedIn?.(A.who), !A.offline)
        return l = A.key ?? null, R(A.mark);
      i = 0, On.level() && r.state !== "kept" && h({ state: "offline" });
    }
  }
  async function S(A) {
    const U = await fetch("/api/pictures", { signal: A });
    if (!U.ok) throw new Error(`/api/pictures ${U.status}`);
    const N = await U.json(), H = Bh(N);
    return d = N.app?.version ?? 0, g({ offers: Hh(H) }), E(), H;
  }
  const E = () => d && g({ app: d > On.app() ? d : 0, updates: On.updates?.() ?? null });
  function R(A = null) {
    s.abort(), s = new AbortController(), clearTimeout(c);
    const { signal: U } = s;
    u = !1;
    const N = () => navigator.locks.request("keep", { signal: U }, () => L(U, A));
    return o = o.then(N).catch((H) => {
      if (U.aborted) return;
      const F = H instanceof As;
      u = H instanceof Nl, h({ state: F ? "full" : u ? "wifi" : "offline" }), !F && !u && (c = setTimeout(() => R(A), tw));
    }), o;
  }
  async function L(A, U) {
    if (A.aborted) return;
    const N = On.level();
    g({ level: N });
    const H = await On.settle({ signal: A, key: l, read: S, show: h, again: () => R(), wifi: k });
    if (!N || A.aborted) return;
    if (w()) {
      if (H) throw new Nl();
      u = await z(U);
      return;
    }
    const F = () => j(A, U);
    await (H ? H(F) : F());
  }
  const T = (A) => `${A} ${JSON.stringify(a().map((U) => U(null)))}`, z = async (A) => !!A && (localStorage.getItem(Lo) !== T(A) || !await caches.has(Ch(A)));
  async function j(A, U) {
    if (!await z(U)) return;
    localStorage.removeItem(Lo);
    const N = T(U);
    for (const H of a())
      for (let F = null; ; ) {
        k();
        const te = await fetch(H(F), { signal: A, priority: "low", headers: { [Nh]: "1" } });
        if (!te.ok) throw new Error(`the lists ${te.status}`);
        if (F = (await te.json()).next, !F) break;
      }
    localStorage.setItem(Lo, N);
  }
  const D = () => {
    document.hidden || (E(), navigator.onLine && (u || r.state === "offline" || r.state === "wifi" || Date.now() - i > nw) && y());
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(A) {
      On.follow ? On.follow(g) : g({}), navigator.serviceWorker.addEventListener("message", ({ data: U }) => U.news ? y() : t(U)), document.addEventListener("visibilitychange", D), window.addEventListener("online", D), navigator.connection?.addEventListener?.("change", D), navigator.serviceWorker.addEventListener("controllerchange", () => i && y()), A && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, b() || await new Promise((U) => navigator.serviceWorker.addEventListener("controllerchange", U, { once: !0 })), await y();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? E() : S().catch(() => {
    }),
    allow: () => On.allow?.(),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(A) {
      return On.choose(A), localStorage.removeItem(Lo), g({ level: A }), h({ state: A ? "working" : "" }), b() && A ? y() : R();
    },
    /** After a sign-out that did not go through. */
    resume: y,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), l = null, navigator.onLine && On.lock?.(), On.level() > 0 && !!b();
    }
  };
}
const sw = [
  ["/api/photos", "The photos did not load."],
  ["/api/facets", "The filters did not load."],
  ["/api/day", "That day did not load."],
  ["/api/stack", "The stack was not changed."],
  ["/api/take-out", "That was not saved."],
  ["/api/people", "That was not saved."],
  ["/logout", "You are still signed in."],
  ["/api/reveal", "That photo could not be shown in its folder."],
  ["/api/triage/rules", "The rules were not changed."],
  ["/api/triage/override", "That decision was not saved."],
  ["/api/triage", "Part of triage did not load."]
], Hc = "That photo is no longer in the library.", qc = "The file for that photo is not where it should be.", ow = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Hc,
  "/api/reveal 404": Hc,
  "/api/reveal 403": qc,
  "/api/reveal 409": qc
};
function lw(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = sw.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: ow[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function iw(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function cw(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (T) => Math.sqrt(T) * 120, easing: l = iw } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var g = uw(n), h = n.clientWidth / a.width / g, w = n.clientHeight / a.height / g, k = t.left + t.width * u, b = t.top + t.height * d, p = a.left + a.width * u, y = a.top + a.height * d, S = (k - p) * h, E = (b - y) * w, R = t.width / a.width, L = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + E * E)) : o,
    easing: l,
    css: (T, z) => {
      var j = z * S, D = z * E, A = T + z * R, U = T + z * L;
      return `transform: ${c} translate(${j}px, ${D}px) scale(${A}, ${U});`;
    }
  };
}
function uw(n) {
  if ("currentCSSZoom" in n)
    return (
      /** @type {number} */
      n.currentCSSZoom
    );
  for (var t = n, a = 1; t !== null; )
    a *= +getComputedStyle(t).zoom, t = /** @type {Element | null} */
    t.parentElement;
  return a;
}
const dw = 0.92;
async function fw(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * dw : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const vw = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, hw = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, gw = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var pw = /* @__PURE__ */ Zn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), mw = /* @__PURE__ */ Zn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), ww = /* @__PURE__ */ Zn('<path d="M9 5.6v4M9 12.1v.1"></path>'), _w = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), bw = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), yw = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function xw(n, t) {
  It(t, !0);
  let a = re(t, "state", 3, null), r = re(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = re(t, "pixels", 3, 0), o = re(t, "shown", 3, !1), l = re(t, "corner", 19, () => ({ x: 0, y: 0 })), i = re(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ q(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ q(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var g = yw();
  let h;
  var w = f(g);
  let k;
  var b = f(w);
  {
    var p = (y) => {
      var S = bw(), E = Ge(S);
      let R;
      var L = v(f(E));
      {
        var T = (te) => {
          var ie = pw();
          ve(ie, "stroke-dasharray", c);
          let $;
          I(() => $ = Jt(ie, "", $, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), _(te, ie);
        };
        W(L, (te) => {
          a() !== "failed" && te(T);
        });
      }
      var z = v(L);
      {
        var j = (te) => {
          var ie = mw();
          _(te, ie);
        };
        W(z, (te) => {
          e(u) && te(j);
        });
      }
      var D = v(z);
      {
        var A = (te) => {
          var ie = ww();
          _(te, ie);
        };
        W(D, (te) => {
          a() === "failed" && te(A);
        });
      }
      var U = v(E, 2), N = f(U), H = v(U, 2);
      {
        var F = (te) => {
          var ie = _w(), $ = f(ie);
          I((se) => C($, se), [() => hw(s())]), _(te, ie);
        };
        W(H, (te) => {
          a() === "full" && te(F);
        });
      }
      I(() => {
        R = Xe(E, 0, "svelte-90l7ri", null, R, { spins: a() === "loading" && r() === null }), C(N, e(d));
      }), _(y, S);
    };
    W(b, (y) => {
      o() && y(p);
    });
  }
  Rn(w, (y) => Pn?.(y)), I(() => {
    h = Jt(g, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), k = Xe(w, 1, "glass detail svelte-90l7ri", null, k, { shown: o(), here: e(u) });
  }), _(n, g), Dt();
}
function kw(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function Sw(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function Mw(n) {
  return { action: "remove", photos: [n.s] };
}
function Ew(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function Tw(n) {
  return n?.endsWith("-alone") ?? !1;
}
const Aw = 25;
function Uc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = wl(o) * a;
    s + Cn + l > t && (r.push([]), s = -Cn), r.at(-1).push(l), s += Cn + l;
  }
  return r;
}
function Wc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(wl)));
  const o = (d) => {
    const g = Uc(n, t, d).length;
    return g * d + Cn * (g - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < Aw && r < s; d++) {
    const g = (r + s) / 2;
    o(g) ? r = g : s = g;
  }
  const l = Uc(n, t, r), i = (d) => d.reduce((g, h) => g + h, 0) + Cn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - Cn * (l.length - 1)) / 2;
  return l.flatMap((d, g) => {
    let h = c;
    return d.map((w) => {
      const k = {
        x: Math.round(h),
        y: Math.round(u + g * (r + Cn)),
        w: Math.round(w),
        h: Math.round(r)
      };
      return h += w + Cn, k;
    });
  });
}
function Yc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function Rw(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const $r = { scale: 1, x: 0, y: 0 }, Pw = 8, zw = 2, Ow = 2e-3, Lw = 0.01, Cw = 33, Nw = (n, t, a) => Math.max(Pw, zw * t / (Math.max(n.w, n.h, 1) * a)), Iw = 2.5, Dw = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? Cw : 1) * (a && Math.abs(n) < 50 ? Lw : Ow));
function Kc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function io(n, t, a, r, s) {
  return n.scale <= 1 ? $r : {
    scale: n.scale,
    x: Kc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Kc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function jw(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return io({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const Fw = 8, Bw = 300, Hw = 40, qw = 60;
function Uw({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [b, p] = [...s.values()];
    return p ? { x: (b.x + p.x) / 2, y: (b.y + p.y) / 2, gap: Math.max(1, Math.hypot(b.x - p.x, b.y - p.y)) } : b && { ...b, gap: 0 };
  }
  function g({ pointerId: b, clientX: p, clientY: y, timeStamp: S }) {
    s.set(b, { x: p, y }), i = s.size > 1, l = { x: p, y }, c = { x: 0, y: 0, at: S }, o = d();
  }
  function h({ pointerId: b, clientX: p, clientY: y, timeStamp: S }) {
    if (!s.has(b)) return;
    if (s.set(b, { x: p, y }), !i) {
      if (Math.hypot(p - l.x, y - l.y) < Fw) return;
      i = !0, o = d(), c.at = S;
      return;
    }
    const E = d(), [R, L] = [E.x - o.x, E.y - o.y];
    if (s.size > 1) n(E.gap / o.gap, o, R, L);
    else {
      const T = Math.max(1, S - c.at);
      c = { x: c.x * 0.3 + R / T * 0.7, y: c.y * 0.3 + L / T * 0.7, at: S }, t(R, L);
    }
    o = E;
  }
  function w({ pointerId: b, clientX: p, clientY: y, timeStamp: S }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: S };
      return;
    }
    if (i) {
      S - c.at < qw && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const E = u !== null && S - u.at < Bw && Math.hypot(p - u.x, y - u.y) < Hw;
    u = E ? null : { x: p, y, at: S }, r({ x: p, y }, E);
  }
  function k({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: g, move: h, up: w, cancel: k, moved: () => i };
}
const Il = (n) => {
  var t = Ww();
  _(n, t);
};
var Ww = /* @__PURE__ */ Zn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Yw = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), Kw = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), Gw = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Xw = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), Vw = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Jw = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Zw = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Qw = /* @__PURE__ */ M("<div><!> <!></div>"), $w = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), e_ = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), t_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), n_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), a_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), r_ = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), s_ = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function o_(n, t) {
  It(t, !0);
  const a = (ae, ze = Zt, We = Zt, St = Zt) => {
    var Ft = Kw(), Vt = Ge(Ft), dn = v(Vt, 2);
    let Fn;
    var or = v(dn, 2);
    {
      var Xr = (va) => {
        var gn = Yw();
        I(() => ve(gn, "src", e(Je))), Lt("load", gn, (Sn) => {
          const Bn = (
            /** @type {HTMLImageElement} */
            Sn.currentTarget
          );
          Bn.classList.add("loaded"), m(Z, Math.max(Bn.naturalWidth, Bn.naturalHeight), !0), m(me, vw(Bn.naturalWidth, Bn.naturalHeight, Md));
        }), Lt("error", gn, He), _(va, gn);
      };
      W(or, (va) => {
        ze().id === e(ce) && e(Je) && e(et) === e(ce) && va(Xr);
      });
    }
    I(
      (va, gn, Sn) => {
        ve(Vt, "src", va), ve(Vt, "decoding", mn && !St() ? "async" : "sync"), ve(dn, "src", gn), ve(dn, "decoding", e(G) >= 0 ? "sync" : "async"), Fn = Xe(dn, 1, "svelte-5g1i2z", null, Fn, Sn);
      },
      [
        () => Es(ze().s),
        () => Qo(ze().s, Math.max(We().w, We().h) * devicePixelRatio),
        () => ({ loaded: e(te).has(ze().id) })
      ]
    ), Lt("load", dn, () => m(te, new Set(e(te)).add(ze().id), !0)), _(ae, Ft);
  };
  let r = re(t, "frames", 19, () => []), s = re(t, "cover", 3, null), o = re(t, "origin", 3, null), l = re(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = re(t, "caption", 3, async () => null), c = re(t, "onsameday", 3, null), u = re(t, "name", 3, null), d = re(t, "onfix", 3, () => {
  }), g = re(t, "fixing", 3, !1), h = re(t, "still", 3, !1), w = re(t, "back", 3, !1), k = re(t, "forward", 3, !1), b = re(t, "onstep", 3, () => {
  }), p = re(t, "onreveal", 3, null), y = re(t, "ontakeout", 3, null), S = re(t, "seeingOut", 3, !1), E = re(t, "onclose", 3, () => {
  }), R = /* @__PURE__ */ J(qt(document.documentElement.clientWidth)), L = /* @__PURE__ */ J(qt(document.documentElement.clientHeight));
  const T = 84, z = 44, j = /* @__PURE__ */ q(() => e(R) < 640), D = /* @__PURE__ */ q(() => e(j) ? 64 : 28), A = /* @__PURE__ */ q(() => e(j) ? 12 : 72), U = /* @__PURE__ */ q(() => r().length > 1), N = /* @__PURE__ */ q(() => e(U) ? `${r().length} photos in this stack` : "One photo"), H = /* @__PURE__ */ q(() => r().findIndex((ae) => ae.id === s()));
  let F = /* @__PURE__ */ J(null), te = /* @__PURE__ */ J(qt(/* @__PURE__ */ new Set()));
  const ie = /* @__PURE__ */ q(() => Math.max(0, e(R) - e(A) * 2)), $ = /* @__PURE__ */ q(() => Math.max(0, e(L) - e(D) - T)), se = /* @__PURE__ */ q(() => Wc(r(), e(ie), e($)));
  let ge = /* @__PURE__ */ J(null);
  const G = /* @__PURE__ */ q(() => Rw(r(), e(ge))), K = /* @__PURE__ */ q(() => e(se).map((ae, ze) => ze === e(G) ? Wc([r()[ze]], e(ie), e($))[0] : ae)), ee = /* @__PURE__ */ q(() => e(G) >= 0 ? `${e(G) + 1} of ${r().length}` : `${r().length} photos`), X = /* @__PURE__ */ q(() => r()[e(G) >= 0 ? e(G) : Math.max(0, e(H))]), be = 200, ye = 500, ue = /* @__PURE__ */ q(() => e(U) ? e(G) : 0);
  let fe = /* @__PURE__ */ J($r), pe = /* @__PURE__ */ J(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), qe = /* @__PURE__ */ J(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), Z = /* @__PURE__ */ J(
    0
    // the longer side of the photograph at its own size, once it is here
  ), we = /* @__PURE__ */ J(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ce = /* @__PURE__ */ J(null), me = /* @__PURE__ */ J(
    { state: null }
    // what has become of that one, for `Detail`
  ), Je = /* @__PURE__ */ J(null), et = /* @__PURE__ */ J(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const De = /* @__PURE__ */ q(() => ({ w: e(R), h: e(L) })), Oe = (ae) => ({
    ...e(K)[ae],
    x: e(K)[ae].x + e(A),
    y: e(K)[ae].y + e(D)
  });
  function Ze(ae) {
    e(ue) < 0 || e(Rt) || (ae.preventDefault(), !e(we) && (Ee(), Ot(), Te(Dw(ae), { x: ae.clientX, y: ae.clientY })));
  }
  function Te(ae, ze) {
    const We = Oe(e(ue)), St = Nw(We, e(Le) === e(ce) ? e(Z) : 0, devicePixelRatio);
    m(fe, jw(e(fe), ae, ze, We, e(De), St)), e(Le) === e(ce) && e(me).state === "failed" && performance.now() - ke > gt && Mi(Q);
  }
  const Ye = 300, rt = 300;
  let bt = 1, Ie = null, Qe = !1, he = 0, xe = 0, Re = 0, Ue = !1, nt = !1, wt = /* @__PURE__ */ J(
    !1
    // a double tap's change of size is seen to happen
  );
  const Et = Uw({
    onpinch(ae, ze, We, St) {
      if (e(Rt) || e(pe) > 1.01) return;
      if (e(ue) >= 0) {
        const dn = Oe(e(ue)), Fn = Ie && {
          x: dn.x + dn.w / 2 + e(fe).x + Ie.x * dn.w * e(fe).scale,
          y: dn.y + dn.h / 2 + e(fe).y + Ie.y * dn.h * e(fe).scale
        };
        Te(ae, Fn ?? ze), m(fe, io(e(fe), We, St, dn, e(De)));
        return;
      }
      if (bt *= ae, bt < 1.06) return;
      const Ft = ct(ze), Vt = Oe(Ft);
      Ie = {
        x: (ze.x - Vt.x) / Vt.w - 0.5,
        y: (ze.y - Vt.y) / Vt.h - 0.5
      }, $e(Ft, !1);
    },
    onpan(ae, ze) {
      e(ue) >= 0 && e(pe) <= 1.01 && m(fe, io(e(fe), ae, ze, Oe(e(ue)), e(De)));
    },
    onthrow(ae, ze) {
      if (e(ue) < 0 || e(fe).scale <= 1 || jt()) return;
      let We = performance.now();
      const St = (Ft) => {
        const Vt = Math.min(Math.max(Ft - We, 0), 32);
        if (We = Ft, Re = 0, e(ue) < 0 || e(Rt)) return;
        const dn = e(fe);
        if (m(fe, io(e(fe), ae * Vt, ze * Vt, Oe(e(ue)), e(De))), Vt && e(
          fe
          // at its edge
        ).x === dn.x && e(fe).y === dn.y) return;
        const Fn = Math.exp(-Vt / rt);
        [ae, ze] = [ae * Fn, ze * Fn], Math.hypot(ae, ze) > 0.03 && (Re = requestAnimationFrame(St));
      };
      Re = requestAnimationFrame(St);
    },
    ontap(ae, ze) {
      if (Qe) return Wt();
      !ze || e(ue) < 0 || e(Rt) || e(pe) > 1.01 || (he = performance.now() + Ye, Ee(), m(wt, !jt()), e(fe).scale > 1 ? m(fe, $r) : Te(Iw, ae));
    }
  });
  function le() {
    cancelAnimationFrame(Re), Re = 0, clearTimeout(xe);
  }
  function ne(ae) {
    ae.target.closest(".lane, .actions, .tools") || (Ue = Re !== 0, le(), m(wt, !1), bt = 1, Ie = null, Qe = !ae.target.closest(".frame"), Et.down(ae));
  }
  function Ae(ae) {
    if (ae.pointerType !== "touch") return Be();
    Et.up(ae), (Et.moved() || Ue) && (he = performance.now() + Ye);
  }
  function je(ae, ze) {
    performance.now() < he || (ae !== e(G) ? $e(ae, ze.detail === 0) : nt && ze.detail !== 0 ? (clearTimeout(xe), xe = setTimeout(() => e(G) >= 0 && !e(Rt) && st(), Ye)) : st());
  }
  function it(ae) {
    e(fe).scale <= 1 || m(we, { x: ae.clientX, y: ae.clientY, gone: !1 }, !0);
  }
  function yt(ae) {
    if (!e(we)) return;
    const [ze, We] = [ae.clientX - e(we).x, ae.clientY - e(we).y];
    !e(we).gone && Math.hypot(ze, We) < 4 || (m(fe, io(e(fe), ze, We, Oe(e(ue)), e(De))), m(we, { x: ae.clientX, y: ae.clientY, gone: !0 }, !0));
  }
  function Be() {
    if (e(we)?.gone) {
      const ae = (ze) => ze.stopPropagation();
      window.addEventListener("click", ae, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", ae, { capture: !0 }));
    }
    m(we, null);
  }
  const Le = /* @__PURE__ */ q(() => r()[e(ue)]?.id);
  zt(() => {
    e(Le), m(fe, $r), m(we, null), m(wt, !1), le(), wn(() => e(me).state) === "loading" && m(ce, null);
  });
  function ct({ x: ae, y: ze }) {
    const We = (St) => {
      const Ft = Oe(St);
      return Math.hypot(Ft.x + Ft.w / 2 - ae, Ft.y + Ft.h / 2 - ze);
    };
    return r().reduce((St, Ft, Vt) => We(Vt) < We(St) ? Vt : St, 0);
  }
  const ht = () => !mn || gw(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), kt = /* @__PURE__ */ q(() => {
    const ae = e(fe).scale * e(pe);
    if (e(Rt) || ae <= 1.01 && (e(ue) < 0 || !ht())) return null;
    const { x: ze, y: We } = e(qe), St = window.visualViewport, Ft = e(ue) < 0 ? ct({ x: ze + St.width / 2, y: We + St.height / 2 }) : e(ue);
    return e(K)[Ft] && Uh(Math.max(e(K)[Ft].w, e(K)[Ft].h) * devicePixelRatio * ae) ? r()[Ft].id : null;
  });
  zt(() => {
    const ae = e(kt) ?? (e(ue) >= 0 && !e(Rt) && ht() ? e(Le) : null);
    if (!ae) return;
    const ze = setTimeout(() => m(ce, ae, !0), e(kt) ? be : ye);
    return () => clearTimeout(ze);
  }), zt(() => {
    e(kt) && m(et, e(kt), !0);
  });
  const gt = 1e3;
  let Q = /* @__PURE__ */ J(0), ke = 0;
  function He() {
    ke = performance.now(), m(me, { state: "failed" });
  }
  zt(() => {
    e(Q);
    const ae = e(ce), ze = wn(() => r().find((Ft) => Ft.id === ae)?.s);
    if (m(Z, 0), m(me, { state: null }), !ze) return;
    const We = new AbortController();
    let St = null;
    return m(me, { state: "loading", share: null }), fw(Wh(ze), (Ft) => !We.signal.aborted && m(me, { state: "loading", share: Ft }), We.signal).then((Ft) => {
      We.signal.aborted || (Ft ? m(Je, St = URL.createObjectURL(Ft), !0) : m(me, { state: "most" }));
    }).catch(() => We.signal.aborted || He()), () => {
      We.abort(), m(Je, null), St && URL.revokeObjectURL(St);
    };
  }), bn(() => {
    const ae = window.visualViewport, ze = () => {
      e(pe) !== ae.scale && Ot(), m(pe, ae.scale, !0), m(qe, { x: ae.offsetLeft, y: ae.offsetTop });
    };
    ze();
    for (const We of ["resize", "scroll"]) ae.addEventListener(We, ze);
    return () => {
      for (const We of ["resize", "scroll"]) ae.removeEventListener(We, ze);
    };
  });
  function tt(ae, ze, We) {
    const St = ae.id === s() || We === e(G) ? o() : l().get(ae.id);
    return St ? Yc(
      {
        x: St.left - e(A),
        y: St.top - e(mt) - e(D),
        w: St.width,
        h: St.height
      },
      ze
    ) : null;
  }
  let pt = window.scrollY, mt = /* @__PURE__ */ J(0);
  zt(() => {
    o(), pt = window.scrollY;
  });
  let ut = /* @__PURE__ */ J(null);
  const At = /* @__PURE__ */ q(() => e(X)?.id);
  zt(() => {
    const ae = e(At);
    let ze = !0;
    const We = setTimeout(
      async () => {
        const St = await i()(ae);
        ze && m(ut, St, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(We);
    };
  });
  const Ce = 220, vt = 110, jt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Pt = /* @__PURE__ */ J(null), xt = null, Xt = 0;
  const Se = (ae) => e(F)?.querySelectorAll(".frame")[ae];
  function Ee() {
    xt?.cancel(), xt = null, m(Pt, null);
  }
  async function Ne(ae, ze) {
    const We = e(F).querySelector(".frames").getBoundingClientRect(), St = Se(ae).getBoundingClientRect();
    if (Ee(), m(ge, ze, !0), jt() || (m(Pt, r()[ae].id, !0), await Nr(), !e(
      F
      // closed meanwhile
    ))) return;
    const Ft = {
      x: St.left - We.left,
      y: St.top - We.top,
      w: St.width,
      h: St.height
    }, Vt = Se(ae)?.animate({ transform: [Yc(Ft, e(K)[ae]) ?? "none", "none"] }, {
      duration: Ce,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Vt) return Ee();
    xt = Vt, Vt.onfinish = () => xt === Vt && Ee();
  }
  let Ve = !1;
  function $e(ae, ze) {
    e(Rt) || (Ve = ze, Ne(ae, { id: r()[ae].id, at: ae }), e(F).focus({ preventScroll: !0 }));
  }
  async function st() {
    const ae = e(G);
    m(fe, $r), await Ne(ae, null), Ve && e(F) && Se(ae)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function lt(ae) {
    const ze = e(G) + ae;
    ze < 0 || ze >= r().length || (Ee(), m(ge, { id: r()[ze].id, at: ze }, !0));
  }
  zt(() => {
    e(G), r().length < 2 && m(ge, null), Nr().then(() => {
      document.activeElement === document.body && e(F)?.focus({ preventScroll: !0 });
    });
  });
  const Ht = 1600;
  let Ut = /* @__PURE__ */ J(!1), Tt = 0;
  function Ot() {
    m(Ut, !1), clearTimeout(Tt), Tt = setTimeout(() => m(Ut, !0), Ht);
  }
  const Mt = 220;
  let Rt = /* @__PURE__ */ J(!1), hn = 0;
  const zn = 2400, kn = /* @__PURE__ */ q(() => e(me).state !== null && e(me).state !== "loading");
  let Nn = /* @__PURE__ */ J(!1);
  zt(() => {
    if (!e(kn)) return;
    m(Nn, !0);
    const ae = setTimeout(() => m(Nn, !1), zn);
    return () => {
      clearTimeout(ae), m(Nn, !1);
    };
  });
  const vn = /* @__PURE__ */ q(() => e(me).state !== null && e(fe).scale * e(pe) > 1.01 && !e(Rt) && (e(ue) < 0 || e(Le) === e(ce)) && (!e(kn) || e(Nn) || !e(Ut)));
  function Wt() {
    e(Rt) || (Ee(), m(fe, $r), m(mt, window.scrollY - pt), m(Rt, !0), hn = setTimeout(E(), Mt));
  }
  function cn(ae, ze = !1) {
    if (e(Rt)) return;
    if (e(G) < 0) {
      b()(ae, ze);
      return;
    }
    const We = performance.now();
    ze && We - Xt < vt || (Xt = We, lt(ae));
  }
  function Sa(ae) {
    const ze = [...e(F).querySelectorAll("button:not(:disabled)")].filter((Ft) => Ft.checkVisibility({ visibilityProperty: !0 })), We = ze.indexOf(document.activeElement), St = We >= 0 || document.activeElement === e(F);
    (ae.shiftKey ? We > 0 : St && We < ze.length - 1) || (ae.preventDefault(), ze.at(ae.shiftKey ? -1 : 0)?.focus());
  }
  function un(ae) {
    if (!(ae.altKey || ae.ctrlKey || ae.metaKey)) {
      if (ae.key === "Tab") {
        Sa(ae);
        return;
      }
      if (ae.key === "Escape") {
        e(fe).scale > 1 ? m(fe, $r) : e(G) >= 0 && !e(Rt) ? st() : Wt();
        return;
      }
      if ((ae.key === "Enter" || ae.key === " ") && ae.target === e(F)) {
        if (ae.preventDefault(), ae.repeat || !e(U)) return;
        e(G) >= 0 ? st() : $e(Math.max(0, e(H)), !1);
        return;
      }
      ae.key !== "ArrowLeft" && ae.key !== "ArrowRight" || (ae.preventDefault(), cn(ae.key === "ArrowLeft" ? -1 : 1, ae.repeat));
    }
  }
  function $t(ae) {
    if (!(ae.button !== 0 || !e(F).contains(ae.target))) {
      if (nt = ae.pointerType === "touch", nt) return ne(ae);
      ae.target.closest(".frame.near") && it(ae), ae.target.closest(".frame, .lane, .actions") || Wt();
    }
  }
  bn(() => mo(Wt)), zt(() => e(G) >= 0 ? mo(() => !e(Rt) && st()) : void 0), bn(() => (e(F)?.focus(), Ot(), () => {
    xt?.cancel(), le(), clearTimeout(Tt), clearTimeout(hn);
  }));
  var en = s_();
  Lt("keydown", _n, un), Lt("pointerdown", _n, $t), Lt("pointermove", _n, (ae) => (Ot(), ae.pointerType === "touch" ? Et.move(ae) : yt(ae))), Lt("pointerup", _n, Ae), Lt("pointercancel", _n, (ae) => (Et.cancel(ae), Be()));
  let aa, ra;
  var yn = f(en);
  let ua, ar;
  _t(yn, 31, r, (ae) => ae.id, (ae, ze, We) => {
    var St = Qw();
    let Ft, Vt;
    var dn = f(St);
    {
      var Fn = (gn) => {
        var Sn = Gw(), Bn = f(Sn);
        a(Bn, () => e(ze), () => e(K)[e(We)], () => e(We) === e(H)), I(() => ve(Sn, "aria-label", e(We) === e(G) ? "Back to the whole stack" : `Enlarge photo ${e(We) + 1} of ${r().length}${e(We) === e(H) ? ", the cover" : ""}`)), V("click", Sn, (lr) => je(e(We), lr)), _(gn, Sn);
      }, or = (gn) => {
        var Sn = Xw(), Bn = f(Sn);
        a(Bn, () => e(ze), () => e(K)[e(We)], () => !0), _(gn, Sn);
      };
      W(dn, (gn) => {
        e(U) ? gn(Fn) : gn(or, -1);
      });
    }
    var Xr = v(dn, 2);
    {
      var va = (gn) => {
        var Sn = Zw();
        let Bn;
        var lr = f(Sn);
        {
          var Vr = (Ea) => {
            var x = Vw(), P = f(x);
            Il(P), _(Ea, x);
          }, Gs = (Ea) => {
            var x = Jw(), P = f(x);
            Il(P), V("click", x, () => d()("cover", e(ze))), _(Ea, x);
          };
          W(lr, (Ea) => {
            e(We) === e(H) ? Ea(Vr) : Ea(Gs, -1);
          });
        }
        var Er = v(lr, 2);
        I(() => Bn = Xe(Sn, 1, "tools svelte-5g1i2z", null, Bn, {
          small: e(K)[e(We)].w < 264,
          tiny: e(K)[e(We)].w < 130
        })), V("click", Er, () => d()("remove", e(ze))), _(gn, Sn);
      };
      W(Xr, (gn) => {
        e(U) && u() && gn(va);
      });
    }
    I(
      (gn, Sn) => {
        Ft = Xe(St, 1, "frame svelte-5g1i2z", null, Ft, gn), Vt = Jt(St, "", Vt, Sn);
      },
      [
        () => ({
          cover: e(We) === e(H),
          large: e(We) === e(G),
          top: e(ze).id === e(Pt),
          near: e(We) === e(ue) && e(fe).scale > 1,
          eased: e(We) === e(ue) && e(wt),
          held: e(We) === e(ue) && e(we) !== null,
          flies: e(We) === e(H) || l().has(e(ze).id) || e(Rt) && e(We) === e(G)
        }),
        () => ({
          left: `${e(K)[e(We)].x ?? ""}px`,
          top: `${e(K)[e(We)].y ?? ""}px`,
          width: `${e(K)[e(We)].w ?? ""}px`,
          height: `${e(K)[e(We)].h ?? ""}px`,
          "--flight": tt(e(ze), e(K)[e(We)], e(We)),
          scale: e(We) === e(ue) && e(fe).scale > 1 ? e(fe).scale : null,
          translate: e(We) === e(ue) && e(fe).scale > 1 ? `${e(fe).x}px ${e(fe).y}px` : null
        })
      ]
    ), Zv(St, () => cw, () => ({ duration: e(G) >= 0 || jt() ? 0 : 220 })), _(ae, St);
  });
  var Xn = v(yn, 2);
  let Fe;
  var wa = f(Xn);
  {
    var jr = (ae) => {
      var ze = $w(), We = f(ze);
      I(() => C(We, e(ee))), _(ae, ze);
    };
    W(wa, (ae) => {
      e(U) && ae(jr);
    });
  }
  var Fr = v(wa, 2), kr = f(Fr), da = v(Fr, 2);
  {
    var Br = (ae) => {
      var ze = e_(), We = Ge(ze);
      let St;
      var Ft = f(We);
      Il(Ft);
      var Vt = v(Ft, 1, !0), dn = v(We, 2), Fn = f(dn);
      I(() => {
        St = Xe(We, 1, "crown svelte-5g1i2z", null, St, { on: e(G) === e(H) }), ve(We, "aria-disabled", e(G) === e(H)), C(Vt, e(G) === e(H) ? "Cover" : "Make cover"), C(Fn, e(j) ? "Take out" : "Take out of stack");
      }), V("click", We, () => e(G) !== e(H) && d()("cover", e(X))), V("click", dn, () => d()("remove", e(X))), _(ae, ze);
    }, Sr = (ae) => {
      var ze = t_(), We = v(f(ze)), St = f(We);
      I(
        (Ft) => {
          ze.disabled = !e(ut)?.day, C(St, Ft);
        },
        [() => e(ut)?.day ? ft(e(ut).count) : ""]
      ), V("click", ze, () => c()(s())), _(ae, ze);
    };
    W(da, (ae) => {
      e(G) >= 0 && u() ? ae(Br) : c() && ae(Sr, 1);
    });
  }
  var rr = v(da, 2);
  {
    var ms = (ae) => {
      var ze = n_();
      I(() => ve(ze, "title", e(U) && e(G) < 0 ? "Show the cover in its folder" : null)), V("click", ze, () => p()(e(X))), _(ae, ze);
    };
    W(rr, (ae) => {
      p() && !(e(j) && e(G) >= 0) && ae(ms);
    });
  }
  var Hr = v(rr, 2);
  {
    var qr = (ae) => {
      var ze = a_(), We = f(ze);
      I(() => C(We, S() ? "Put back" : "Take out")), V("click", ze, () => y()(e(X))), _(ae, ze);
    };
    W(Hr, (ae) => {
      y() && (!e(U) || e(G) >= 0) && ae(qr);
    });
  }
  var sr = v(Hr, 2);
  {
    var Ur = (ae) => {
      var ze = r_(), We = f(ze);
      I(() => C(We, e(U) ? "Reset stack" : "Put back in stack")), V("click", ze, () => d()("reset")), _(ae, ze);
    }, Ks = /* @__PURE__ */ q(() => e(G) < 0 && u() && (e(U) || Tw(u())));
    W(sr, (ae) => {
      e(Ks) && ae(Ur);
    });
  }
  Rn(Xn, (ae) => Pn?.(ae));
  var Wr = v(Xn, 2);
  xw(Wr, uh(() => e(me), {
    get shown() {
      return e(vn);
    },
    get corner() {
      return e(qe);
    },
    get pinch() {
      return e(pe);
    }
  }));
  var Wa = v(Wr, 2);
  let Ma, Yr;
  var fa = f(Wa);
  Rn(fa, (ae) => Pn?.(ae));
  var Mr = v(Wa, 2);
  let Kr, Gr;
  var tn = f(Mr);
  Rn(tn, (ae) => Pn?.(ae));
  var Ia = v(Mr, 2);
  let Qn;
  var Ya = f(Ia);
  Rn(Ya, (ae) => Pn?.(ae)), Gn(en, (ae) => m(F, ae), () => e(F)), I(
    (ae) => {
      aa = Xe(en, 1, "glass pane svelte-5g1i2z", null, aa, {
        resting: e(Ut),
        leaving: e(Rt),
        still: h(),
        fixing: g()
      }), ve(en, "aria-label", e(N)), ra = Jt(en, "", ra, {
        "--leave": "220ms",
        "touch-action": e(pe) > 1.01 ? "auto" : "none"
      }), ua = Xe(yn, 1, "frames svelte-5g1i2z", null, ua, { one: e(G) >= 0, moving: e(Pt) !== null }), ar = Jt(yn, "", ar, { inset: `${e(D) ?? ""}px ${e(A) ?? ""}px 84px` }), Fe = Xe(Xn, 1, "glass actions svelte-5g1i2z", null, Fe, { narrow: e(j) }), C(kr, ae), Ma = Xe(Wa, 1, "lane svelte-5g1i2z", null, Ma, { narrow: e(j) }), Yr = Jt(Wa, "", Yr, {
        width: "44px",
        left: `${(e(j) ? e(A) : (e(A) - z) / 2) ?? ""}px`
      }), ve(fa, "title", `${e(G) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ve(fa, "aria-label", e(G) >= 0 ? "Previous in this stack" : "Previous"), fa.disabled = e(G) >= 0 ? e(G) === 0 : !w(), Kr = Xe(Mr, 1, "lane svelte-5g1i2z", null, Kr, { narrow: e(j) }), Gr = Jt(Mr, "", Gr, {
        width: "44px",
        right: `${(e(j) ? e(A) : (e(A) - z) / 2) ?? ""}px`
      }), ve(tn, "title", `${e(G) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ve(tn, "aria-label", e(G) >= 0 ? "Next in this stack" : "Next"), tn.disabled = e(G) >= 0 ? e(G) === r().length - 1 : !k(), Qn = Jt(Ia, "", Qn, {
        width: "44px",
        right: `${(e(j) ? e(A) : (e(A) - z) / 2) ?? ""}px`
      }), ve(Ya, "title", e(G) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(ut)?.day ? mr(e(ut).day, e(j) ? "short" : "long") : ""
    ]
  ), Lt("wheel", en, Ze), V("click", fa, () => cn(-1)), V("click", tn, () => cn(1)), V("click", Ya, Wt), Ir(en, "clientWidth", (ae) => m(R, ae)), Ir(en, "clientHeight", (ae) => m(L, ae)), _(n, en), Dt();
}
Bt(["click"]);
var l_ = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), i_ = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), c_ = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), u_ = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function d_(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null);
  async function o() {
    m(r, !0), m(s, null);
    try {
      m(a, await Yt.probe(), !0);
    } catch (h) {
      m(s, String(h), !0);
    } finally {
      m(r, !1);
    }
  }
  var l = u_(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var w = l_(), k = f(w);
      I(() => C(k, e(s))), _(h, w);
    }, g = (h) => {
      var w = ta(), k = Ge(w);
      {
        var b = (y) => {
          var S = i_(), E = f(S);
          I(
            (R) => C(E, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${R ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), _(y, S);
        }, p = (y) => {
          var S = c_(), E = f(S), R = f(E), L = v(E, 2), T = f(L);
          I(
            (z) => {
              C(R, z), C(T, e(a).command);
            },
            [() => ft(e(a).worklist)]
          ), _(y, S);
        };
        W(k, (y) => {
          e(a).worklist === 0 ? y(b) : y(p, -1);
        });
      }
      _(h, w);
    };
    W(u, (h) => {
      e(s) ? h(d) : e(a) && h(g, 1);
    });
  }
  I(() => {
    i.disabled = e(r), C(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), V("click", i, o), _(n, l), Dt();
}
Bt(["click"]);
var f_ = /* @__PURE__ */ M("<button> </button>"), v_ = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), h_ = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), g_ = /* @__PURE__ */ Zn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), p_ = /* @__PURE__ */ Zn('<path d="m4 4 8 8M12 4l-8 8"></path>'), m_ = /* @__PURE__ */ Zn('<circle cx="8" cy="8"></circle>'), w_ = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), __ = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), b_ = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), y_ = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function x_(n, t) {
  It(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(!1), o = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null);
  const c = /* @__PURE__ */ q(() => e(r)?.state === "running"), u = /* @__PURE__ */ q(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ q(() => e(r)?.steps.find((X) => X.state === "failed"));
  zt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function g() {
    try {
      const X = await Yt.rebuildStatus();
      m(r, X, !0), m(o, null), X.state === "done" && X.started_at !== e(i) && (m(i, X.started_at, !0), t.oncomplete?.());
    } catch (X) {
      m(o, String(X), !0);
    }
  }
  bn(() => {
    g();
  }), zt(() => {
    if (!e(c)) return;
    const X = setInterval(g, 700);
    return () => clearInterval(X);
  });
  async function h() {
    m(s, !0), m(o, null);
    try {
      m(r, await Yt.rebuild(), !0);
    } catch (X) {
      m(o, String(X), !0);
    }
  }
  var w = y_(), k = Ge(w), b = f(k), p = f(b), y = v(b, 2);
  {
    var S = (X) => {
      var be = f_();
      let ye;
      var ue = f(be);
      I(() => {
        ye = Xe(be, 1, "link svelte-1xjbga", null, ye, { bad: e(r).state === "failed" }), C(ue, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", be, () => m(s, !0)), _(X, be);
    };
    W(y, (X) => {
      e(r) && e(r).state !== "idle" && X(S);
    });
  }
  var E = v(k, 2), R = f(E), L = f(R), T = f(L), z = v(L, 2);
  {
    var j = (X) => {
      var be = v_(), ye = f(be);
      I(() => C(ye, e(o))), _(X, be);
    };
    W(z, (X) => {
      e(o) && X(j);
    });
  }
  var D = v(z, 2), A = f(D);
  {
    var U = (X) => {
      var be = fn();
      I(() => C(be, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), _(X, be);
    }, N = (X) => {
      var be = fn("The grid now matches your rules.");
      _(X, be);
    }, H = (X) => {
      var be = fn("This can take a few minutes. You can close this and it carries on.");
      _(X, be);
    };
    W(A, (X) => {
      e(r)?.state === "failed" ? X(U) : e(r)?.state === "done" ? X(N, 1) : e(c) && X(H, 2);
    });
  }
  var F = v(D, 2);
  {
    var te = (X) => {
      var be = h_(), ye = f(be);
      I(() => C(ye, e(r).error)), _(X, be);
    };
    W(F, (X) => {
      e(r)?.state === "failed" && X(te);
    });
  }
  var ie = v(F, 2);
  _t(ie, 21, () => e(r)?.steps ?? [], Fa, (X, be) => {
    var ye = __(), ue = f(ye), fe = f(ue), pe = f(fe);
    {
      var qe = (Ye) => {
        var rt = g_();
        _(Ye, rt);
      }, Z = (Ye) => {
        var rt = p_();
        _(Ye, rt);
      }, we = (Ye) => {
        var rt = m_();
        I(() => ve(rt, "r", e(be).state === "running" ? 4 : 2)), _(Ye, rt);
      };
      W(pe, (Ye) => {
        e(be).state === "done" ? Ye(qe) : e(be).state === "failed" ? Ye(Z, 1) : Ye(we, -1);
      });
    }
    var ce = v(ue, 2), me = f(ce), Je = v(me), et = f(Je), De = v(ce, 2), Oe = f(De), Ze = v(De, 2);
    {
      var Te = (Ye) => {
        var rt = w_(), bt = v(f(rt), 2), Ie = f(bt);
        I(
          (Qe) => {
            rt.open = e(be).state === "failed", C(Ie, Qe);
          },
          [() => e(be).log.join(`
`)]
        ), _(Ye, rt);
      };
      W(Ze, (Ye) => {
        e(be).log.length && Ye(Te);
      });
    }
    I(() => {
      Xe(ye, 1, vl(e(be).state), "svelte-1xjbga"), C(me, a[e(be).name] ?? e(be).name), C(et, `, ${e(be).state ?? ""}`), C(Oe, e(be).seconds === null ? "" : e(be).seconds + " s");
    }), _(X, ye);
  });
  var $ = v(ie, 2);
  {
    var se = (X) => {
      var be = b_(), ye = v(f(be), 6), ue = f(ye);
      I(() => C(ue, `python -m photolib.restore_state ${e(u) ?? ""}`)), _(X, be);
    };
    W($, (X) => {
      e(u) && X(se);
    });
  }
  var ge = v($, 2), G = f(ge), K = f(G), ee = v(G, 2);
  dl(ee, !0), Gn(E, (X) => m(l, X), () => e(l)), I(() => {
    b.disabled = e(c), C(p, e(c) ? "Applying…" : "Apply to grid"), C(T, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), C(K, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), V("click", b, h), Lt("close", E, () => m(s, !1)), V("click", E, (X) => X.target === e(l) && m(s, !1)), V("click", ee, () => m(s, !1)), _(n, w), Dt();
}
Bt(["click"]);
var k_ = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Gc = /* @__PURE__ */ M("<option> </option>"), S_ = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), M_ = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function E_(n, t) {
  It(t, !0);
  let a = re(t, "candidate", 3, null), r = re(t, "saving", 3, !1), s = re(t, "counts", 3, null), o = re(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), g = /* @__PURE__ */ q(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ q(() => !!a() && a().op !== "is null"), w = /* @__PURE__ */ q(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ q(() => {
    if (!s())
      return o() ? "Counting…" : e(w) ? "Excludes these files." : "Keeps these files.";
    const R = s().candidate_excluded_paths - s().excluded_paths, L = na(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!R) return "Changes nothing with your current rules.";
    const T = `${ft(Math.abs(R))} ${Math.abs(R) === 1 ? "file" : "files"} (${L})`;
    return R > 0 ? `Excludes ${T} more.` : `Brings back ${T}.`;
  });
  function b(R, L) {
    const T = { ...a(), [R]: L };
    if (R === "column") {
      const z = i[L] ?? ["="];
      z.includes(T.op) || (T.op = z[0]), T.value = d.has(L) ? 0 : "";
    }
    R === "op" && L === "is null" && (T.value = null), R === "value" && d.has(T.column) && (T.value = Number(L) || 0), t.onedit(T);
  }
  var p = ta(), y = Ge(p);
  {
    var S = (R) => {
      var L = k_(), T = f(L), z = f(T), j = v(T, 2);
      I((D) => C(z, `Showing ${D ?? ""}.`), [() => tl(a()).toLowerCase()]), V("click", j, function(...D) {
        t.onclear?.apply(this, D);
      }), _(R, L);
    }, E = (R) => {
      var L = M_(), T = f(L), z = f(T), j = f(z);
      j.value = j.__value = "exclude";
      var D = v(j);
      D.value = D.__value = "include";
      var A;
      zo(z);
      var U = v(z, 2);
      _t(U, 21, () => l, Fa, (Z, we) => {
        var ce = Gc(), me = f(ce), Je = {};
        I(() => {
          C(me, c[e(we)]), Je !== (Je = e(we)) && (ce.value = (ce.__value = e(we)) ?? "");
        }), _(Z, ce);
      });
      var N;
      zo(U);
      var H = v(U, 2);
      _t(H, 21, () => e(g), Fa, (Z, we) => {
        var ce = Gc(), me = f(ce), Je = {};
        I(() => {
          C(me, u[e(we)]), Je !== (Je = e(we)) && (ce.value = (ce.__value = e(we)) ?? "");
        }), _(Z, ce);
      });
      var F;
      zo(H);
      var te = v(H, 2);
      {
        var ie = (Z) => {
          var we = S_();
          I(() => hr(we, a().value ?? "")), V("input", we, (ce) => b("value", ce.currentTarget.value)), _(Z, we);
        };
        W(te, (Z) => {
          e(h) && Z(ie);
        });
      }
      var $ = v(te, 2), se = f($);
      se.value = se.__value = "end";
      var ge = v(se);
      ge.value = ge.__value = "0";
      var G;
      zo($);
      var K = v(T, 2), ee = f(K), X = f(ee), be = f(X), ye = v(X, 2), ue = f(ye), fe = v(ee, 2), pe = f(fe), qe = v(fe, 2);
      I(
        (Z, we, ce) => {
          A !== (A = a().decision ?? "exclude") && (z.value = (z.__value = a().decision ?? "exclude") ?? "", so(z, a().decision ?? "exclude")), N !== (N = a().column) && (U.value = (U.__value = a().column) ?? "", so(U, a().column)), F !== (F = a().op) && (H.value = (H.__value = a().op) ?? "", so(H, a().op)), G !== (G = Z) && ($.value = ($.__value = Z) ?? "", so($, Z)), C(be, e(k)), ve(ye, "title", we), C(ue, ce), fe.disabled = r(), C(pe, r() ? "Saving…" : e(w) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => c1(a()),
          () => tl(a())
        ]
      ), V("change", z, (Z) => b("decision", Z.currentTarget.value)), V("change", U, (Z) => b("column", Z.currentTarget.value)), V("change", H, (Z) => b("op", Z.currentTarget.value)), V("change", $, (Z) => b("at", Z.currentTarget.value)), V("click", fe, function(...Z) {
        t.onconfirm?.apply(this, Z);
      }), V("click", qe, function(...Z) {
        t.onclear?.apply(this, Z);
      }), _(R, L);
    };
    W(y, (R) => {
      a() && t.screen.rule === !1 ? R(S) : a() && R(E, 1);
    });
  }
  _(n, p), Dt();
}
Bt(["click", "change", "input"]);
var T_ = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), A_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), R_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), P_ = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function z_(n, t) {
  It(t, !0);
  let a = re(t, "rules", 19, () => []), r = re(t, "unmatched", 3, null), s = re(t, "busy", 3, !1);
  var o = P_(), l = f(o), i = v(f(l));
  {
    var c = (b) => {
      var p = T_(), y = f(p);
      I(() => C(y, a().length)), _(b, p);
    };
    W(i, (b) => {
      a().length && b(c);
    });
  }
  var u = v(l, 2), d = f(u), g = v(u, 2), h = f(g);
  _t(h, 19, a, (b) => b.id, (b, p, y) => {
    var S = A_(), E = f(S), R = f(E), L = v(E, 2), T = f(L), z = v(L, 2);
    let j;
    var D = f(z), A = v(z, 2), U = f(A), N = v(A, 2), H = f(N), F = v(H, 2), te = v(F, 2);
    I(
      (ie, $, se) => {
        C(R, e(y) + 1), ve(L, "title", e(p).predicate), C(T, ie), j = Xe(z, 1, "dec svelte-aof9c2", null, j, { exclude: e(p).decision === "exclude" }), C(D, e(p).decision === "exclude" ? "Exclude" : "Keep"), C(U, `${$ ?? ""} files · ${se ?? ""}`), H.disabled = s() || e(y) === 0, ve(H, "aria-label", `Move rule ${e(y) + 1} up`), F.disabled = s() || e(y) === a().length - 1, ve(F, "aria-label", `Move rule ${e(y) + 1} down`), te.disabled = s(), ve(te, "aria-label", `Delete rule ${e(y) + 1}`);
      },
      [
        () => tl(e(p).term),
        () => ft(e(p).paths),
        () => na(e(p).bytes)
      ]
    ), V("click", H, () => t.onmove(e(p), e(y) - 1)), V("click", F, () => t.onmove(e(p), e(y) + 1)), V("click", te, () => t.ondelete(e(p))), _(b, S);
  });
  var w = v(h, 2);
  {
    var k = (b) => {
      var p = R_(), y = v(f(p), 6), S = f(y);
      I((E, R) => C(S, `${E ?? ""} files · ${R ?? ""}`), [
        () => ft(r().paths),
        () => na(r().bytes)
      ]), _(b, p);
    };
    W(w, (b) => {
      r() && b(k);
    });
  }
  I(() => C(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), _(n, o), Dt();
}
Bt(["click"]);
function sl(n) {
  return n.k ?? n.s;
}
function ys(n) {
  const t = n.m ?? [n];
  return {
    key: sl(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function O_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || L_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function L_(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Xc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function Dl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function C_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function N_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${df(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function df(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function I_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return N_(n) + `
` + a;
}
function D_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => Yn(n[u.from]) !== Yn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, g, h, w = null, k = !1, b = Ys) {
      (!(d === r && g === s && w === o && k === l && b === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = g, o = w, l = k, i = b), n = u, !(r <= 0) && (a = Uo(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Vn(t, u, u);
      if (!d) return;
      const g = t[d[0]];
      return c(g) ? null : Dr(n, g.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => t[ff(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Vn(t, u, u);
      if (!d) return -1;
      const g = t[d[0]];
      return (g.top < u ? t[d[0] + 1] ?? g : g).from;
    },
    step: (u, d, g, h) => j_({ rows: t, items: n, width: r, look: s }, u, d, g, h)
  };
}
function ff(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function j_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = ff(n, s);
  let g;
  if (o === "ArrowUp") g = d - 1;
  else if (o === "ArrowDown") g = d + 1;
  else if (o === "PageUp") g = Math.min(d - 1, p(n[d].top - l));
  else if (o === "PageDown") g = Math.max(d + 1, p(n[d].top + l));
  else return null;
  const h = wr(n[d], t, a, r)[s - n[d].from], w = i ?? h.x + h.w / 2;
  if (g < 0 || g >= n.length) return { at: s, goal: w };
  const k = (y) => Math.max(y.x - w, w - y.x - y.w, 0);
  return { at: wr(n[g], t, a, r).reduce(
    (y, S) => k(S) < k(y) ? S : y
  ).index, goal: w };
  function p(y) {
    return Vn(n, y, y)[0];
  }
}
function F_(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: b, top: p }, y) => {
    if (!b) return;
    const S = b.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: b, top: p, end: Math.max(p, Math.min(t, n[y + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const g = d ? s.find((b) => b.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let w = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((b) => {
    const p = { year: b.year, y: w, tall: u + (b === g ? 12 * c : 0), slots: Array(12).fill(null) }, y = b === g ? c : Math.max(0, u - c) / 12;
    for (const S of b.held) {
      const E = Number(S.day.slice(5, 7)) - 1, R = l ? 11 - E : E;
      p.slots[R] = { ...S, y: w + c + R * y, tall: y };
    }
    return w += p.tall, p;
  }), pitch: c, named: d, newest: l };
}
function jl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var B_ = /* @__PURE__ */ M("<b> </b>"), H_ = /* @__PURE__ */ M("<div><span> </span> <!></div>"), q_ = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function U_(n, t) {
  It(t, !0);
  let a = re(t, "months", 19, () => []), r = re(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ J(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ J(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ J(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ J(!1), u = /* @__PURE__ */ J(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ J(
    null
    // the year that is open
  );
  const g = /* @__PURE__ */ q(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ q(() => F_(a(), e(g), e(l), e(d))), w = /* @__PURE__ */ q(() => e(h).rungs), k = /* @__PURE__ */ q(() => e(i) === null || !e(w).length ? null : jl(e(h), e(i))), b = /* @__PURE__ */ q(() => {
    const U = Array.from({ length: 12 }, (N, H) => Ag(`2001-${String(H + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? U.reverse() : U;
  });
  zt(() => {
    const U = e(o)?.slice(0, 4);
    if (e(c) || !U) return;
    const N = setTimeout(() => m(d, U, !0), s);
    return () => clearTimeout(N);
  });
  let p = null;
  zt(() => {
    r() || !a().length || (p = null, wn(S));
  });
  function y({ day: U, top: N }) {
    window.scrollTo(0, N), p = { day: U, y: window.scrollY }, S();
  }
  function S() {
    p?.y !== window.scrollY && (p = null);
    const U = p ? p.day : t.dayAt(window.scrollY);
    U !== void 0 && U?.slice(0, 7) !== e(o)?.slice(0, 7) && m(o, U, !0), e(o) && m(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), bn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const E = (U) => Math.max(0, Math.min(e(l), U.clientY - U.currentTarget.getBoundingClientRect().top));
  function R(U) {
    U.button !== 0 || !e(w).length || (U.preventDefault(), U.currentTarget.setPointerCapture(U.pointerId), m(c, !0), m(i, E(U), !0), y(jl(e(h), e(i))));
  }
  function L(U) {
    const N = e(i);
    m(i, E(U), !0), e(c) && e(i) !== N && y(jl(e(h), e(i)));
  }
  function T(U) {
    m(c, !1), m(i, null), U.pointerType !== "mouse" && m(u, !1);
  }
  function z() {
    e(c) || (m(u, !1), m(i, null));
  }
  var j = q_();
  let D, A;
  _t(j, 21, () => a().length > 1 ? e(w) : [], (U) => U.year, (U, N) => {
    const H = /* @__PURE__ */ q(() => e(o)?.startsWith(e(N).year));
    var F = H_();
    let te, ie;
    var $ = f(F);
    let se;
    var ge = f($), G = v($, 2);
    _t(G, 17, () => e(N).slots, Fa, (K, ee, X) => {
      var be = B_();
      let ye;
      Jt(be, "", {}, { "--slot": X + 1 });
      var ue = f(be);
      I(
        (fe) => {
          ye = Xe(be, 1, "svelte-13u5rpl", null, ye, fe), C(ue, e(ee) ? e(b)[X] : "");
        },
        [
          () => ({
            none: !e(ee),
            here: e(H) && e(ee)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ee) && e(ee).day === e(k)?.day
          })
        ]
      ), _(K, be);
    }), I(
      (K, ee) => {
        te = Xe(F, 1, "rung svelte-13u5rpl", null, te, { open: e(h).named && e(N).year === e(d) }), ie = Jt(F, "", ie, { "--y": `${e(N).y ?? ""}px` }), se = Xe($, 1, "svelte-13u5rpl", null, se, K), C(ge, ee);
      },
      [
        () => ({
          here: e(H),
          aim: e(k)?.day.startsWith(e(N).year)
        }),
        () => e(N).year.slice(2)
      ]
    ), _(U, F);
  }), I(() => {
    D = Xe(j, 1, "edge svelte-13u5rpl", null, D, { using: e(u) }), ve(j, "hidden", r()), A = Jt(j, "", A, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Lt("pointerenter", j, () => m(u, !0)), V("pointerdown", j, R), V("pointermove", j, L), V("pointerup", j, T), Lt("pointercancel", j, T), Lt("pointerleave", j, z), Ir(j, "clientHeight", (U) => m(l, U)), _(n, j), Dt();
}
Bt(["pointerdown", "pointermove", "pointerup"]);
const rs = 640, W_ = rs * rs / 2, ur = 32, Vc = 24, Jc = 8, Y_ = 3, K_ = 15e3, G_ = 2, X_ = 4, V_ = 80;
function J_(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let g = [], h = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), b = 0, p = 0, y = 0, S = 0, E = !1, R = !1;
  function L(N) {
    if (!R) {
      g = N.slice(0, ur * (E ? s.length : Vc)), h = new Set(g);
      for (let H = g.length - 1; H >= 0; H--) {
        const F = o.get(g[H]);
        F !== void 0 && (o.delete(g[H]), o.set(g[H], F));
      }
      T();
    }
  }
  function T() {
    const N = performance.now();
    for (; !R && y < Y_ && u.length < Jc * 2; ) {
      const H = [];
      for (const F of g)
        if (!(o.has(F) || i.has(F) || N - (c.get(F) ?? -1 / 0) < K_) && H.push(F) === Jc)
          break;
      if (!H.length) return;
      for (const F of H) i.add(F);
      z(H);
    }
  }
  async function z(N) {
    y++;
    try {
      const H = await fetch("/g?l=" + N.join("."));
      if (!H.ok) throw new Error(String(H.status));
      const F = new Uint8Array(await H.arrayBuffer());
      let te = N.length;
      N.forEach((ie, $) => {
        if (F[$] !== 1) {
          c.set(ie, performance.now()), i.delete(ie);
          return;
        }
        u.push({ hash: ie, data: F.subarray(te, te += W_) });
      });
    } catch {
      for (const H of N)
        c.set(H, performance.now()), i.delete(H);
    }
    y--, !R && (u.length && !S && (S = requestAnimationFrame(A)), T());
  }
  function j() {
    for (; !E; ) D();
    if (l.length) return l.pop();
    for (const [N, H] of o)
      if (!(h.has(N) || w.has(N)))
        return o.delete(N), H;
    return null;
  }
  function D() {
    const N = n.createTexture();
    if (n.bindTexture(r, N), n.texStorage3D(r, 1, t, rs, rs, ur), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(N), E = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const H = s.push(N) * ur - ur;
    for (let F = ur - 1; F >= 0; F--) l.push(H + F);
    E = s.length === Vc;
  }
  function A() {
    if (S = 0, R) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const N = performance.now() + 2;
    for (; u.length && d.length < X_ && performance.now() < N; ) {
      for (let H = 0; H < G_ && u.length; ) {
        const { hash: F, data: te } = u.shift();
        if (i.delete(F), !h.has(F)) continue;
        const ie = j();
        if (ie === null) {
          c.set(F, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(ie / ur)]), n.compressedTexSubImage3D(r, 0, 0, 0, ie % ur, rs, rs, 1, t, te), o.set(F, ie), k.add(F), H++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (S = requestAnimationFrame(A)), k.size && !p && (p = setTimeout(U, Math.max(0, b + V_ - performance.now()))), T();
  }
  function U() {
    p = 0, b = performance.now();
    const N = k;
    k = /* @__PURE__ */ new Set(), a(N);
  }
  return {
    SIDE: rs,
    want: L,
    /** Where a photograph's is, or null. */
    find(N) {
      const H = o.get(N);
      return H === void 0 ? null : { texture: s[Math.floor(H / ur)], layer: H % ur };
    },
    /** These stay where they are until something else is pinned. */
    pin(N) {
      w = N;
    },
    stop() {
      R = !0, cancelAnimationFrame(S), clearTimeout(p), u.length = 0, o.clear();
    }
  };
}
const Rr = 256, Zc = Rr * Rr / 2, Z_ = 0.9, xs = 256, Q_ = 128, $_ = 64, Qc = 2, eb = 2, tb = 5e3, nb = 8, ab = 16, rb = 4, sb = 5, $c = 1, eu = [4, 4, 4, 4, 3, 2], Fl = 21, Ji = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, ob = 12, lb = `#version 300 es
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
}`, ib = `#version 300 es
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
uniform highp float side; // of the pictures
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
  highp float most = max(length(across), length(down)) * side;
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
function pi(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function tu(n, t, { x: a, y: r, w: s, h: o }) {
  return Wi(n, t, s, o).map(({ rest: l }) => {
    const i = -l.y - o * (1 - l.s) / 2;
    return {
      x: a + s * (1 - l.s) / 2,
      y: r - i,
      w: s * l.s,
      h: o * l.s,
      shown: i + 6
    };
  });
}
const mi = (n) => n > Rr * Z_;
function cb(n, t, a, r, s) {
  const o = s ? a - t * (1 + $c) : t * $c;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function ub(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, lb], [n.FRAGMENT_SHADER, ib]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function db(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? ub(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), h = [];
  let w = 0, k = !1, b = !1;
  r.useProgram(o);
  const p = (Ie) => r.getUniformLocation(o, Ie), y = p("size"), S = p("from"), E = p("to"), R = p("turn"), L = p("spread"), T = p("side"), z = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, z);
  for (const Ie of eu.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const j = J_(r, l, (Ie) => {
    for (const Qe of Ie) pe.has(Qe) && (Z = !0);
    Z && t.arrived();
  }), D = [];
  let A = 0, U = !1, N = 0, H = 0;
  function F() {
    for (; !b && !k && !U && A < Qc && A + D.length < Qc + eb; ) {
      const Ie = t.next($_);
      if (!Ie.length) break;
      for (const Qe of Ie) d.add(Qe);
      ie(Ie);
    }
    b || A || D.length || (g.size && !k && !H && N < nb && (H = setTimeout(te, tb * 2 ** Math.min(N++, 4))), t.idle());
  }
  function te() {
    clearTimeout(H), H = 0, U = !1;
    for (const Ie of g) d.delete(Ie);
    g.clear(), F();
  }
  async function ie(Ie) {
    A++;
    try {
      const Qe = await fetch("/g?s=" + Ie.join("."));
      if (!Qe.ok) throw new Error(String(Qe.status));
      const he = new Uint8Array(await Qe.arrayBuffer()), xe = Ie.filter((Re, Ue) => he[Ue] === 1);
      xe.length && (D.push({ hashes: xe, data: he.subarray(Ie.length) }), N = 0), Ie.forEach((Re, Ue) => he[Ue] === 1 || g.add(Re));
    } catch {
      for (const Qe of Ie) g.add(Qe);
      U = !0;
    }
    A--, !b && (D.length && ge(), F());
  }
  const $ = [];
  let se = 0;
  function ge() {
    !se && !b && (se = requestAnimationFrame(G));
  }
  function G() {
    if (se = 0, b) return;
    for (; $.length && r.getSyncParameter($[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync($.shift());
    const Ie = performance.now() + 2;
    let Qe = !1;
    for (; D.length && !k && $.length < rb && performance.now() < Ie; ) {
      const he = D[0], xe = w % xs;
      if (xe === 0 && !K()) break;
      const Re = Math.min(ab, he.hashes.length, xs - xe);
      r.bindTexture(i, h[Math.floor(w / xs)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        xe,
        Rr,
        Rr,
        Re,
        l,
        he.data.subarray(0, Re * Zc)
      );
      for (const Ue of he.hashes.splice(0, Re))
        u.set(Ue, w++), fe.has(Ue) && (Z = !0);
      he.data = he.data.subarray(Re * Zc), he.hashes.length || D.shift(), $.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Qe = !0;
    }
    k && (D.length = 0), Qe && t.arrived(), D.length && ge(), F();
  }
  function K() {
    if (h.length >= Q_)
      return k = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Rr, Rr, xs), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ie), !0);
  }
  let ee = 0, X = 0, be = 0, ye = 0, ue = !0;
  const fe = /* @__PURE__ */ new Set(), pe = /* @__PURE__ */ new Set();
  let qe = /* @__PURE__ */ new Set(), Z = !1, we = "";
  function ce() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === we && !ue) return !1;
    we = Ie;
    const { rim: Qe, ink: he, drops: xe, shine: Re, dim: Ue } = Ji[we];
    return r.uniform1f(p("px"), ye), r.uniform4fv(p("rim"), Qe), r.uniform3fv(p("shadow"), he), r.uniform3fv(p("drops"), xe), r.uniform1f(p("shine"), Re), r.uniform1f(p("dim"), Ue), !0;
  }
  function me(Ie, Qe, he) {
    Qe === X && Ie === be && he === ye || (X = Qe, be = Ie, ye = he, a.width = Math.round(Ie * he), a.height = Math.round(Qe * he), a.style.width = Ie + "px", a.style.height = Qe + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(y, a.width, a.height), ue = !0);
  }
  function Je({ rows: Ie, items: Qe, width: he, look: xe, top: Re, upward: Ue, vh: nt, whole: wt, between: Et }) {
    if (b || he <= 0) return;
    const le = window.devicePixelRatio || 1, ne = Math.min(nt * sb, Math.ceil(wt), Math.floor(c / le));
    if (a.hidden = ne <= 0, a.hidden) return;
    me(he, ne, le), ce() && (ue = !0);
    const Ae = cb(Re, nt, X, wt, Ue), je = Re - ee < nt * (Ue ? 2 : 0.25) && ee > 0 || ee + X - Re - nt < nt * (Ue ? 0.25 : 2) && ee + X < wt;
    if (!ue && (!je || Ae === ee)) return;
    ue = !1, ee = Ae, a.style.transform = "translateY(" + ee + "px)";
    const it = [], yt = Et(ee, ee + X);
    for (let Le = yt ? yt[0] : 0; yt && Le <= yt[1]; Le++) {
      const { top: ct, height: ht } = Ie[Le];
      for (const { index: kt, x: gt, w: Q, dy: ke } of wr(Ie[Le], Qe, he, xe)) {
        const He = { x: gt, y: ct + ke, w: Q, h: ht - ke };
        it.push({ index: kt, a: He, b: He, fade: 0 });
      }
    }
    const Be = et(it, Qe, xe, ee, ee);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, z), r.bufferData(r.ARRAY_BUFFER, Be.data, r.STREAM_DRAW), De(Be);
  }
  function et(Ie, Qe, he, xe, Re) {
    const Ue = ye;
    fe.clear(), pe.clear(), qe = /* @__PURE__ */ new Set(), Z = !1;
    const nt = [[], []];
    let wt = 0;
    const Et = (je, it, yt, Be, Le, ct, ht) => {
      let kt = u.get(je.s);
      kt === void 0 && (fe.add(je.s), kt = u.get(it.s), je = it);
      let gt = kt === void 0 ? null : h[Math.floor(kt / xs)], Q = kt === void 0 ? -1 : kt % xs;
      const ke = mi(Math.max(Be.w, Be.h, Le.w, Le.h) * Ue);
      if (ct <= 0 && (ke || kt === void 0)) {
        const Ce = j.find(je.s);
        Ce && ({ texture: gt, layer: Q } = Ce), ke && (Ce ? qe : pe).add(je.s);
      }
      const [He, tt] = pi(je, Be.w, Be.h), [pt, mt] = Be === Le ? [He, tt] : pi(je, Le.w, Le.h), ut = nt[ht ? 0 : 1][Math.max(0, ct)] ??= /* @__PURE__ */ new Map();
      let At = ut.get(gt);
      At || ut.set(gt, At = []), At.push(
        Be.x * Ue,
        (Be.y - xe) * Ue,
        Be.w * Ue,
        Be.h * Ue,
        Le.x * Ue,
        (Le.y - Re) * Ue,
        Le.w * Ue,
        Le.h * Ue,
        He,
        tt,
        pt,
        mt,
        Q,
        (ct < 0 ? 3 : 5) * Ue,
        ct,
        ht,
        yt[0],
        yt[1],
        yt[2],
        Math.min(Be.shown ?? Be.h, Be.h) * Ue,
        Math.min(Le.shown ?? Le.h, Le.h) * Ue
      ), wt++;
    };
    for (const { index: je, a: it, b: yt, fade: Be } of Ie) {
      const Le = Qe[je], ct = u.has(Le.s) ? [0, 0, 0] : t.colour(Le);
      if (!ct) {
        fe.add(Le.s);
        continue;
      }
      const ht = lo(he, Le);
      if (Et(Le, Le, ct, it, yt, ht.length ? 0 : -1, Be), !ht.length) continue;
      const kt = tu(he, ht.length, it), gt = it === yt ? kt : tu(he, ht.length, yt);
      ht.forEach((Q, ke) => Et(Q, Le, ct, kt[ke], gt[ke], ke + 1, Be));
    }
    for (const je of nt) je.reverse();
    const le = new Float32Array(wt * Fl);
    let ne = 0;
    for (const je of nt.flat())
      for (const it of je?.values() ?? [])
        le.set(it, ne), ne += it.length;
    const Ae = nt.map(
      (je) => je.filter(Boolean).map(
        (it) => [...it].map(([yt, Be]) => ({ texture: yt, floats: Be.length }))
      )
    );
    return { data: le, passes: Ae };
  }
  function De({ passes: Ie }) {
    let Qe = 0;
    for (const he of Ie)
      for (const xe of he) {
        he.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(L, ob * ye), Oe(Qe, xe.reduce((Re, { floats: Ue }) => Re + Ue, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(L, 0);
        for (const { texture: Re, floats: Ue } of xe)
          r.bindTexture(i, Re), r.uniform1f(T, h.includes(Re) ? Rr : j.SIDE), Oe(Qe, Ue), Qe += Ue;
      }
  }
  function Oe(Ie, Qe) {
    let he = Ie * 4;
    eu.forEach((xe, Re) => {
      r.vertexAttribPointer(Re, xe, r.FLOAT, !1, Fl * 4, he), he += xe * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Qe / Fl);
  }
  const Ze = r.createBuffer();
  let Te = null;
  function Ye(Ie, Qe, he, { width: xe, top: Re, vh: Ue }) {
    if (b) return;
    const nt = window.devicePixelRatio || 1;
    a.hidden = !1, me(xe, Math.max(X, Ue), nt), (Re < ee || Re + Ue > ee + X) && (ee = Re < ee ? Re : Re + Ue - X, a.style.transform = "translateY(" + ee + "px)"), ce(), ue = !0, r.bindBuffer(r.ARRAY_BUFFER, Ze), (Te?.near !== Ie.near || Z) && (Te = { near: Ie.near, set: et(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Te.set.data, r.STATIC_DRAW), j.pin(qe)), r.uniform1f(S, (Qe[0] + Re - ee) * nt), r.uniform1f(E, (Qe[1] + Re - ee) * nt), r.uniform1f(R, he), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ee + X - Re - Ue) * nt), a.width, Math.ceil(Ue * nt) + 1), De(Te.set), r.disable(r.SCISSOR_TEST);
  }
  function rt() {
    Te = null, j.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(R, 0), ue = !0;
  }
  function bt() {
    b = !0, clearTimeout(H), cancelAnimationFrame(se), D.length = 0, u.clear(), j.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (bt(), t.lost());
  }), n.prepend(a), {
    paint: Je,
    glide: Ye,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: rt,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => u.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: j.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => qe.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      N = 0, U ? te() : F();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ue = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return Z && (ue = !0), Z;
    },
    destroy() {
      bt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Ln = 8, es = 18, Ar = 5, ol = 24, fb = 3, vb = 380, nu = 50, hb = 16, vf = (n, t, a) => n + (t - n) * a;
function Bl(n, t, a, r, s = () => 0) {
  return Wi(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = vf(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Ls = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, au = /* @__PURE__ */ new Map();
function gb(n, t) {
  const a = `${n} ${t}`;
  let r = au.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Ji[n];
  r = document.createElement("canvas"), r.width = Math.round((ol * 2 + 1) * t), r.height = Math.round((Ln * 2 + es + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(Ln - u, Ln - u, ol * 2 + 1 - (Ln - u) * 2, 200, Ar + u);
  };
  c(0), i.fillStyle = Ls(o);
  for (const [u, d, g] of [l.slice(3), l.slice(0, 3)])
    g && (i.shadowColor = Ls(o, g), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Ls(s, s[3]), i.fill(), au.set(a, r), r;
}
function pb({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set();
  let h = 0;
  function w(T) {
    T && u.add(T), h ||= requestAnimationFrame((z) => {
      h = 0;
      for (const A of d) A.draw(z);
      const j = performance.now() + fb, D = [...u].map((A) => ({ one: A, near: a(A.el) }));
      D.sort((A, U) => Number(U.near) - Number(A.near));
      for (const { one: A, near: U } of D) {
        if (!U && performance.now() > j) break;
        u.delete(A), A.draw(z);
      }
      (u.size || d.size) && w();
    });
  }
  function k(T, z) {
    s.set(T, z), s.size > r && s.delete(s.keys().next().value);
  }
  function b(T) {
    const z = o.get(T);
    o.delete(T);
    for (const j of z ?? []) j.came(T);
  }
  function p() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: T }) => {
      for (const [z, j] of T)
        j ? k(z, j) : o.has(z) && y(z), s.has(z) && b(z);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const T of [...o.keys()])
        y(T), s.has(T) && b(T);
    }, i;
  }
  function y(T) {
    if (l.has(T)) return;
    const z = new Image();
    if (z.fetchPriority = "low", z.src = n(T), z.complete && z.naturalWidth) {
      k(T, z);
      return;
    }
    l.set(T, z);
    const j = (D) => {
      l.get(T) === z && (l.delete(T), D && k(T, z), b(T));
    };
    z.decode().then(() => j(!0), () => j(!1));
  }
  function S(T) {
    const z = s.get(T);
    return z ? (s.delete(T), s.set(T, z), !0) : !1;
  }
  function E(T, z, j = null) {
    let D = T.filter((U) => !S(U));
    const A = D.length && j ? p() : null;
    A || D.forEach(y), D = D.filter((U) => !s.has(U));
    for (const U of D)
      o.has(U) || o.set(U, /* @__PURE__ */ new Set()), o.get(U).add(z);
    return A && A.postMessage({ need: D, list: j() }), D;
  }
  function R(T, z) {
    const j = o.get(T);
    j?.delete(z), !(!j || j.size) && (o.delete(T), l.get(T)?.removeAttribute("src"), l.delete(T));
  }
  function L() {
    const T = document.createElement("canvas");
    T.className = "deck", T.setAttribute("aria-hidden", "true"), T.hidden = !0;
    const z = T.getContext("2d", { willReadFrequently: !0 }), j = /* @__PURE__ */ new Set();
    let D = null, A = !1, U = 0, N = 0, H = [], F = [];
    const te = { el: T, came: ie, draw: $ };
    function ie(G) {
      j.delete(G), j.size || w(te);
    }
    function $(G, K = !1) {
      if (!D) return;
      const { frames: ee, w: X, h: be, look: ye, tint: ue } = D;
      let fe = !1;
      F = ee.map((Oe, Ze) => {
        const Te = Math.min(1, Math.max(0, (G - N - nu - (Ze + 1) * hb) / vb));
        return fe ||= Te < 1 && H[Ze] !== U, vf(H[Ze] ?? 0, U, 1 - (1 - Te) ** 3);
      }), fe ? d.add(te) : d.delete(te);
      const pe = window.devicePixelRatio || 1, qe = Bl(ye, ee.length, X, be, () => 1), Z = Math.ceil(Ln - qe[qe.length - 1].y), we = Math.round((X + Ln * 2) * pe), ce = Math.round((Z + es) * pe);
      (T.width !== we || T.height !== ce) && (T.width = we, T.height = ce, T.style.width = X + Ln * 2 + "px", T.style.height = Z + es + "px", T.style.top = -Z + "px", T.style.left = -Ln + "px");
      const me = document.documentElement.dataset.theme === "light" ? "light" : "dark", Je = A ? getComputedStyle(T).getPropertyValue("--accent") : "";
      z.setTransform(1, 0, 0, 1, 0, 0), z.clearRect(0, 0, we, ce), z.setTransform(pe, 0, 0, pe, Ln * pe, Z * pe);
      const et = Bl(ye, ee.length, X, be, (Oe) => F[Oe]);
      for (let Oe = et.length - 1; Oe >= 0; Oe--)
        se(et[Oe], ee[Oe], ue, Oe + 1, me, pe, Je, K);
      if (K) return;
      const De = z.createLinearGradient(0, Ar - 1, 0, es);
      De.addColorStop(0, "rgb(0 0 0 / 0)"), De.addColorStop(1, "rgb(0 0 0 / 1)"), z.globalCompositeOperation = "destination-out", z.fillStyle = De, z.fillRect(-Ln, Ar - 1, X + Ln * 2, es), z.globalCompositeOperation = "source-over";
    }
    function se({ x: G, y: K, w: ee, h: X }, be, ye, ue, fe, pe, qe, Z) {
      const { shine: we, dim: ce, rim: me } = Ji[fe];
      if (Z) {
        const Ye = (rt, bt) => {
          z.beginPath(), z.roundRect(G - rt, K - rt, ee + rt * 2, es - K + Ar * 2, Ar + rt), z.fillStyle = bt, z.fill();
        };
        Ye(1, Ls(me, me[3])), Ye(0, Ls(ye.map((rt) => rt * (1 - ce * ue))));
        return;
      }
      const Je = gb(fe, pe), et = Math.min(ol, ee / 2 + Ln) * pe, De = Math.min(X, es - K), Oe = (Ye, rt, bt, Ie, Qe) => z.drawImage(Je, Ye, 0, rt, Qe * pe, bt, K - Ln, Ie, Qe);
      Oe(0, et, G - Ln, et / pe, Ln + De), Oe(ol * pe, pe, G - Ln + et / pe, ee + Ln * 2 - et * 2 / pe, Ln + 1), Oe(Je.width - et, et, G + ee + Ln - et / pe, et / pe, Ln + De);
      const Ze = (Ye = 0) => z.roundRect(G, K + Ye, ee, De + Ar, [Ar, Ar, 0, 0]);
      z.save(), z.beginPath(), Ze(), z.fillStyle = Ls(ye), z.fill(), z.clip();
      const Te = s.get(be.s);
      if (Te) {
        const [Ye, rt] = pi({ w: Te.width, h: Te.height }, ee, X), [bt, Ie] = [Te.width * Ye, Te.height * rt], [Qe, he] = [(Te.width - bt) / 2, (Te.height - Ie) / 2];
        z.drawImage(Te, Qe, he, bt, Ie * De / X, G, K, ee, De);
      }
      z.globalAlpha = qe ? 0.5 : ce * ue, z.fillStyle = qe || "#000", z.fillRect(G, K, ee, De), we && (z.beginPath(), Ze(), Ze(1), z.globalAlpha = we, z.fillStyle = "#fff", z.fill("evenodd")), z.restore();
    }
    function ge() {
      for (const G of j) R(G, te);
      j.clear();
    }
    return {
      el: T,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(G, K, ee, X, be, ye = null) {
        ge(), D = { frames: G, w: K, h: ee, look: X, tint: be ?? [0.12, 0.12, 0.14] }, T.hidden = !1, g.add(te), [U, N, H] = [0, 0, G.map(() => 0)];
        for (const ue of E(G.map(({ s: fe }) => fe), te, ye)) j.add(ue);
        $(performance.now(), j.size > 0);
      },
      /** The cover is another size. */
      resize(G, K) {
        D && (Object.assign(D, { w: G, h: K }), $(performance.now()));
      },
      hide() {
        D && (ge(), D = null, A = !1, T.hidden = !0, g.delete(te), u.delete(te), d.delete(te));
      },
      /** Pointed at, or not any more. */
      open(G) {
        !D || U === Number(G) || ([H, U, N] = [F, Number(G), performance.now()], G || (N -= nu), d.add(te), w(te));
      },
      /** Selected, or not any more. */
      wash(G) {
        A !== G && (A = G, D && w(te));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!D) return /* @__PURE__ */ new Map();
        const G = Bl(D.look, D.frames.length, D.w, D.h, (K) => F[K]);
        return new Map(D.frames.map(({ id: K }, ee) => [K, G[ee]]));
      }
    };
  }
  return {
    create: L,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(T, z = !1) {
      if (!T.length && !i) return;
      const D = T.flatMap((A) => A.close ? A.list : []).slice(0, r / 2).reverse().filter((A) => !S(A)).reverse();
      p()?.postMessage({ lists: T.map(({ list: A }) => A), needs: D, waiting: [...o.keys()], first: z });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(T) {
      return new Promise((z) => {
        const j = /* @__PURE__ */ new Set(), D = {
          came(A) {
            j.delete(A), j.size || z();
          }
        };
        for (const A of E(T, D)) j.add(A);
        j.size || z();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const T of g) w(T);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const mb = 1.35, wb = 1.55, _b = 1.1, bb = 25, yb = 15;
function xb({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? bb : yb, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, g = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: g };
}
function ru(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Yi.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? wb : mb));
  return a ? l.find((i) => s(a(i), a(n)) >= _b) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const su = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function kb(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Sb({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function Mb(n, t, a, r) {
  const s = (b, p) => {
    const y = b.rows[p];
    return wr(y, b.items, b.width, b.look).map(({ index: S, x: E, w: R, dy: L }) => ({
      index: S,
      x: E,
      y: y.top + L,
      w: R,
      h: y.height - L,
      top: y.top
    }));
  }, o = Vn(n.rows, ...a), l = Vn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Tb(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), g = [], h = ({ x: b, w: p }) => b + p <= 0 || b >= n.width, w = (b, [p, y]) => b.top + b.height >= p && b.top <= y;
  for (const [b, p] of u) {
    if (!w(n.rows[b], a) && !w(t.rows[p], r)) continue;
    const y = s(n, b), S = s(t, p), E = Math.max(y[0].index, S[0].index), R = Math.min(y[y.length - 1].index, S[S.length - 1].index), L = (T, z) => T[z - T[0].index];
    for (const T of y) {
      const { index: z } = T, j = z >= E && z <= R, D = z < E ? E : R, A = j ? L(S, z) : ou(T, L(y, D), L(S, D));
      g.push({ index: z, a: T, b: A, only: j ? 0 : -1, fade: j || h(A) ? 0 : -1 });
    }
    for (const T of S) {
      const { index: z } = T;
      if (z >= E && z <= R) continue;
      const j = z < E ? E : R, D = ou(T, L(S, j), L(y, j));
      g.push({ index: z, a: D, b: T, only: 1, fade: h(D) ? 0 : 1 });
    }
  }
  const k = (b, p, y, S, E) => {
    const [R, L] = ll(b.rows, i, c);
    for (let T = R; T <= L; T++) {
      if (S.has(T) || !w(b.rows[T], y)) continue;
      const z = Ab(b, p, S, T);
      for (const j of s(b, T)) {
        const D = z(j);
        g.push({ index: j.index, a: E < 0 ? j : D, b: E < 0 ? D : j, only: E, fade: E });
      }
    }
  };
  return k(n, t, a, u, -1), k(t, n, r, d, 1), g;
}
function ll(n, t, a) {
  const r = (s) => {
    let o = 0, l = n.length - 1;
    for (; o < l; ) {
      const i = o + l >> 1;
      n[i].to <= s ? o = i + 1 : l = i;
    }
    return o;
  };
  return [r(t), r(a - 1)];
}
function Eb(n, t, a) {
  let [r] = ll(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function Tb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = ll(n, a, r), [c, u] = ll(t, a, r), d = [];
  for (let w = l, k = c; w <= i && k <= u; ) {
    const b = Math.min(n[w].to, t[k].to) - Math.max(n[w].from, t[k].from), p = Math.abs(n[w].top + n[w].height / 2 - s);
    b > 0 && d.push({ i: w, j: k, worth: b / (1 + 2 * p / o) }), n[w].to < t[k].to ? w++ : k++;
  }
  d.sort((w, k) => k.worth - w.worth);
  const g = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: w, j: k } of d)
    g.has(w) || h.has(k) || (g.set(w, k), h.set(k, w));
  return { ofA: g, ofB: h };
}
function ou(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function Ab(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let w = r + h; n.rows[w] && Math.abs(w - r) < 12; w += h)
      if (a.has(w)) return { here: o(n.rows[w]), there: o(t.rows[a.get(w)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, g = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + g - i, top: h.top + g - i });
}
const lu = 2500, Rb = 6e4, Pb = 1500, iu = 2, zb = 200, cu = 0.5, Ob = 2, Lb = 2, Cb = 3e3, Nb = 4, uu = 1, Hl = 2, du = 4, Ib = 3e7, Co = 1.2, No = 110, Db = 40, jb = 2200, fu = 120, Fb = 450, Bb = 4, Hb = 80, vu = 150, qb = 900, Ub = 4, Wb = 400, ks = 8, Yb = 12, Kb = 4, Gb = 48, hu = 4, gu = 1, Xb = 200, En = /* @__PURE__ */ new WeakMap();
function Vb(n) {
  return En.get(n).photo.getBoundingClientRect();
}
function Jb(n) {
  const { cards: t, photo: a, deck: r } = En.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Zb(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const g = pb({
    address: hc,
    online: mn,
    seen: (x) => ut.has(Number(x.parentElement?.dataset.index)),
    most: mn ? 1200 : 400
  });
  let h = 0;
  const w = [];
  let k = 0, b = null, p = a.look ?? "plain", y = p, S = a.order ?? null, E = a.beside ?? !1, R = a.tall ?? Ys, L = Os(R), T = 0, z = null, j = null, D = null, A = null, U = !1, N = !1, H = 0, F = 0, te = 0, ie = a.onState || (() => {
  }), $ = !0, se = 0, ge = !1, G = !1, K = null, ee = !1;
  const X = () => U || w.length > 0;
  function be(x) {
    x.length && !r.length && (k = Math.max(k, Yn(x[0])));
    for (const P of x) (Yn(P) <= k ? r : w).push(P);
    a.folded?.(w.length ? Yn(w[0]) : null, b);
  }
  function ye(x) {
    if (H <= 0) return;
    const P = s.length, B = Fe ? Fe.began : L;
    if (h = Uo(s, r, h, H, x, p, S, E, B), s.length > P) {
      const Y = s[s.length - 1];
      T = Y.top + Y.height + Cn;
      for (const oe of s.slice(P)) o.push(...zl(oe, r, H, p));
    }
    fe();
  }
  function ue() {
    const x = b ? b.reduce((oe, _e) => oe + (_e.t <= k ? _e.tiles : 0), 0) : j;
    if (x === null || X() || H <= 0 || h >= x) return 0;
    const P = s.length ? h / s.length : Math.max(1, H / L), B = s.length ? T / s.length : L + Cn, Y = Math.round((x - h) / P * B);
    return Math.max(0, Math.min(Y, Ib - T));
  }
  function fe() {
    n.style.height = T + ue() + "px", t.style.top = Math.max(0, T - 1) + "px";
  }
  function pe() {
    return window.scrollY - n.offsetTop;
  }
  function qe(x) {
    for (const oe of [c, i])
      for (let _e = oe.length - 1; _e >= 0; _e--)
        if (oe[_e].classList.contains("stacked") === x) return oe.splice(_e, 1)[0];
    const P = document.createElement("div");
    P.className = x ? "tile stacked" : "tile", P.tabIndex = -1;
    const B = document.createElement("div");
    B.className = "tile-photo";
    const Y = document.createElement("img");
    return Y.decoding = "async", Y.draggable = !1, Y.addEventListener("load", () => {
      En.get(P).thumbed = !0, Qe(P);
    }), Y.addEventListener("error", () => P.classList.add("missing")), B.appendChild(Y), P.appendChild(B), En.set(P, { img: Y, photo: B, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(P), P;
  }
  function Z(x, P, B = !1) {
    const Y = En.get(P);
    for (const oe of [Y.img, ...Y.cards.map((_e) => _e.firstChild)])
      oe.complete || oe.removeAttribute("src");
    if (Ie(Y), Y.deck?.hide(), Y.asked = Y.thumbed = !1, P.classList.remove("loaded", "missing", "error", "found"), Y.photo.style.backgroundImage = "", l.delete(x), mt.delete(x), Y.kept = B && !P.contains(document.activeElement), Y.kept) {
      c.push(P);
      return;
    }
    P.remove(), i.push(P);
  }
  function we(x) {
    const P = En.get(x);
    if (!P.asked) return;
    P.cards.slice(0, P.frames.length).every((Y) => Y.firstChild.complete) && x.classList.add("dealt");
  }
  function ce(x, P) {
    const B = En.get(x);
    for (!d && !B.deck && (B.deck = g.create(), x.insertBefore(B.deck.el, B.photo)); d && B.cards.length < P; ) {
      const Y = document.createElement("div");
      Y.className = "print", Y.hidden = !0;
      const oe = document.createElement("img");
      oe.decoding = "async", oe.draggable = !1, oe.fetchPriority = "low", oe.addEventListener("load", () => {
        Y.classList.add("in"), we(x);
      }), oe.addEventListener("error", () => we(x)), Y.appendChild(oe), x.insertBefore(Y, x.firstChild), Y.style.setProperty("--deep", String(B.cards.length + 1)), B.cards.push(Y);
    }
    B.tally || (B.tally = document.createElement("span"), B.tally.className = "tally-chip", B.tally.textContent = "0", B.photo.appendChild(B.tally));
  }
  function me(x, P, B, Y, oe, _e) {
    const Me = En.get(x);
    B.length && ce(x, B.length), x.classList.remove("dealt"), Me.frames = d ? B : [], Me.w = Y, Me.h = oe, !d && B.length && Me.deck.show(B, Y, oe, p, Be(P), _e && !ne ? null : () => Ee(Number(x.dataset.index)));
    for (const Ke of Me.cards)
      Ke.hidden || (Ke.hidden = !0, Ke.className = "print");
    Me.tally && (Me.tally.firstChild.data = String(P.n));
  }
  function Je(x, P) {
    const B = Wi(p, x.frames.length, x.w, x.h);
    x.frames.forEach((Y, oe) => {
      const _e = x.cards[oe];
      _e.dataset.id = String(Y.id), _e.className = P ? "print" : "print prompt", _e.style.setProperty("--rest", Ue(B[oe].rest)), _e.style.setProperty("--open", Ue(B[oe].open)), _e.hidden = !1, _e.firstChild.src = hc(Y.s);
    });
  }
  const et = /* @__PURE__ */ new Set(), De = /* @__PURE__ */ new Map();
  let Oe = 0;
  const Ze = (x, P) => a.sharp && !et.has(x.s) && V1(x, P.w, P.h, devicePixelRatio);
  function Te(x = pe(), P = window.innerHeight) {
    if (!a.sharp || !$ || Fe || d && ne >= Co) return;
    const B = d ? 0 : Math.min(P, ne * vu) * (ge ? -1 : 1), Y = [];
    for (const [oe, _e] of l) {
      const Me = En.get(_e), Ke = r[oe];
      if (!Me.edge && !Ze(Ke, Me)) continue;
      const ot = Me.y + Me.h / 2 - x - P / 2, at = Math.abs(ot - B) - Me.h / 2, Ct = Math.max(Me.w, Me.h) * devicePixelRatio;
      Me.edge && at > P * 2 ? (Ie(Me), Qe(_e)) : ns(Ct) > Me.edge && at < P && Y.push({ el: _e, item: Ke, away: at, long: Ct });
    }
    Y.sort((oe, _e) => oe.away - _e.away);
    for (const { el: oe, item: _e, long: Me } of Y.slice(0, Bb - Oe)) Ye(oe, _e.s, Me);
  }
  async function Ye(x, P, B) {
    const Y = En.get(x), oe = new Image();
    bt(Y), Y.coming = oe;
    const _e = new Promise((Me, Ke) => Y.halt = Ke);
    Y.edge = ns(B), oe.alt = "", oe.draggable = !1, oe.src = Qo(P, B), Oe++;
    try {
      const Me = oe.decode().catch((Ke) => {
        if (Y.coming !== oe || mn || Y.edge === ns(1 / 0)) throw Ke;
        return Y.edge = ns(1 / 0), oe.src = Qo(P), oe.decode();
      });
      await Promise.race([Me, _e]), Y.coming === oe && rt(Y, P, oe);
    } catch {
      Y.coming === oe && (Y.coming = null, Y.sharp || (Y.edge = 0, et.add(P)));
    }
    Qe(x), Oe--, Te(Ae.top, Ae.vh);
  }
  function rt(x, P, B) {
    x.sharp?.remove(), x.sharp = B, x.coming = null, x.img.after(B), De.delete(P), De.set(P, { img: B, edge: x.edge }), De.size > Hb && De.delete(De.keys().next().value);
  }
  function bt(x) {
    x.coming?.removeAttribute("src"), x.coming = null, x.halt?.();
  }
  function Ie(x) {
    x.sharp?.remove(), bt(x), x.sharp = null, x.edge = 0;
  }
  function Qe(x) {
    const P = En.get(x), B = r[Number(x.dataset.index)];
    if (!B || !P.thumbed) return;
    const Y = !P.sharp && x.classList.contains("backed") && d?.clear(B.s) && Ze(B, P);
    x.classList.toggle("loaded", !Y);
  }
  let he = null, xe = 0;
  function Re(x, P) {
    if (!d) return;
    const B = ne === 0;
    if (clearTimeout(xe), B || (xe = setTimeout(() => {
      !$ || Fe || (ne = 0, Re(pe(), window.innerHeight));
    }, No)), he && he.tall === L && he.still === B && he.count === s.length && Math.abs(he.top - x) < P / 4) return;
    he = { top: x, tall: L, still: B, count: s.length };
    const oe = ge ? -1 : 1, _e = x + P / 2 + ne * vu * oe, [Me, Ke] = ge ? [hu, gu] : [gu, hu], ot = Vn(s, _e - P * (0.5 + Me), _e + P * (0.5 + Ke));
    if (!ot) return d.want([]);
    const at = [];
    for (let rn = ot[0]; rn <= ot[1]; rn++) {
      const _a = s[rn], ba = (_a.top + _a.height / 2 - _e) * oe;
      at.push({ row: _a, away: ba < 0 ? -ba * 2 : ba });
    }
    at.sort((rn, _a) => rn.away - _a.away);
    const Ct = [];
    for (const { row: rn } of at)
      for (const { index: _a, w: ba } of wr(rn, r, H, p))
        (mi(Math.max(ba, rn.height) * devicePixelRatio) || B && Ct.length < Xb) && Ct.push(r[_a].s);
    d.want(Ct);
  }
  const Ue = ({ y: x, s: P }) => `translateY(${x.toFixed(2)}px) scale(${P.toFixed(4)})`;
  let nt = 0;
  function wt(x = pe()) {
    if (clearTimeout(nt), nt = 0, p === "plain" || !$ || !d) return;
    const P = window.innerHeight, B = x - P / 2, Y = Vn(s, B, B + P * 2);
    if (Y)
      for (let oe = s[Y[0]].from; oe < s[Y[1]].to; oe++) {
        const _e = En.get(l.get(oe));
        if (!_e || _e.asked || (_e.asked = !0, !_e.frames.length)) continue;
        const Me = l.get(oe).classList.contains("backed");
        Je(_e, ne === 0 && !_e.kept && !Me && ut.has(oe));
      }
  }
  let Et = 0, le = 0, ne = 0, Ae = { top: 0, vh: window.innerHeight };
  function je({ top: x, vh: P }) {
    ne < Co ? (wt(x), Te(x, P)) : (d || Te(x, P), clearTimeout(nt), nt = setTimeout(() => {
      ne = 0, wt(), Te();
    }, No));
  }
  function it(x, P, B, Y, oe, _e) {
    let Me = l.get(x);
    const Ke = r[x];
    if (mt.delete(x)) {
      const ot = En.get(Me);
      ot.w = Y, ot.h = oe, ot.deck?.resize(Y, oe), Me.classList.contains("loaded") || u.push(x);
    }
    if (!Me) {
      const ot = lo(p, Ke);
      Me = qe(ot.length > 0), Me.dataset.index = String(x);
      const at = En.get(Me).img;
      me(Me, Ke, ot, Y, oe, _e), at.fetchPriority = _e ? "high" : "low", Me.classList.remove("loaded", "missing"), at.src = Es(Ke.s), at.complete && at.naturalWidth && (En.get(Me).thumbed = !0, Me.classList.add("loaded"));
      const Ct = d?.has(Ke.s) ?? !1;
      Me.classList.toggle("backed", Ct);
      const rn = Ze(Ke, En.get(Me)) ? De.get(Ke.s) : null;
      rn && !rn.img.isConnected && rn.edge >= ns(Math.max(Y, oe) * devicePixelRatio) && (En.get(Me).edge = rn.edge, rt(En.get(Me), Ke.s, rn.img)), Ct || u.push(x), a.fill && a.fill(Me, Ke), yt(Me), Me.isConnected || n.appendChild(Me), l.set(x, Me);
    }
    En.get(Me).y = B, Me.style.width = Y + "px", Me.style.height = oe + "px", Me.style.transform = "translate(" + P + "px," + B + "px)";
  }
  function yt(x) {
    En.get(x).deck?.wash(x.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function Be(x) {
    return x.tint === void 0 && (x.tint = x.th ? a.average(x.th) : null), x.tint;
  }
  function Le(x, P) {
    P.th && (P.url === void 0 && (P.url = a.thumbHash(P.th)), P.url && (En.get(x).photo.style.backgroundImage = "url(" + P.url + ")"));
  }
  function ct() {
    te = 0;
    const x = performance.now() + Nb, P = [];
    for (const Y of u) {
      const oe = l.get(Y);
      oe && !oe.classList.contains("loaded") && P.push(Y);
    }
    P.sort((Y, oe) => Number(ut.has(oe)) - Number(ut.has(Y)));
    let B = 0;
    for (; B < P.length && performance.now() < x; ) {
      const Y = P[B++];
      Le(l.get(Y), r[Y]);
    }
    u.length = 0;
    for (const Y of P.slice(B)) u.push(Y);
    u.length && (te = requestAnimationFrame(ct));
  }
  const ht = /* @__PURE__ */ new Map(), kt = [];
  let gt = "";
  function Q(x, P) {
    const B = o.length ? Vn(o, x - P, x + P * 2) : null, Y = B ? B.join() : "";
    if (Y !== gt) {
      gt = Y;
      for (const [oe, _e] of ht)
        B && oe >= B[0] && oe <= B[1] || (ht.delete(oe), _e.remove(), kt.push(_e));
      for (let oe = B?.[0] ?? 0; B && oe <= B[1]; oe++) {
        if (ht.has(oe)) continue;
        const _e = o[oe], Me = kt.pop() ?? a.makeHead();
        Me.dataset.head = String(oe), ke(Me, _e), n.appendChild(Me), ht.set(oe, Me);
      }
    }
  }
  function ke(x, P) {
    x.style.width = P.w + "px", x.style.height = P.height + "px", x.style.transform = "translate(" + P.x + "px," + P.top + "px)", a.fillHead(x, P, P.part ? [] : tt(P.at));
  }
  function He() {
    for (const x of ht.values())
      x.remove(), kt.push(x);
    ht.clear(), o.length = 0, gt = "";
  }
  function tt(x) {
    let P = x + 1;
    for (; P < r.length && !fi(r, P, S); ) P++;
    return r.slice(x, P);
  }
  let pt = 0;
  const mt = /* @__PURE__ */ new Set(), ut = /* @__PURE__ */ new Set();
  let At = 0, Ce = 0;
  function vt(x, P, B) {
    cancelAnimationFrame(At), At = 0;
    const Y = B ? 1 / 0 : performance.now() + Lb, oe = s[x[0]].from, _e = s[x[1]].to, Me = [];
    for (const sn of l.keys()) (sn < oe || sn >= _e) && Me.push(sn);
    const Ke = [];
    for (let sn = x[0]; sn <= x[1]; sn++) Ke.push(sn);
    const ot = window.innerHeight, at = (sn) => sn.top < P + ot && sn.top + sn.height > P, Ct = (sn) => at(sn) ? 0 : sn.top < P === ge ? 1 : 2;
    Ke.sort((sn, Hn) => Ct(s[sn]) - Ct(s[Hn]) || (ge ? Hn - sn : sn - Hn)), ut.clear();
    for (const sn of Ke) {
      if (!at(s[sn])) break;
      for (let Hn = s[sn].from; Hn < s[sn].to; Hn++) ut.add(Hn);
    }
    let rn = !1, _a = 0;
    const ba = !Ve(P, ot);
    for (const sn of Ke) {
      const Hn = s[sn];
      if (!(!mt.size && l.has(Hn.from) && l.has(Hn.to - 1))) {
        if (!(ba && at(Hn)) && Y < 1 / 0 && (rn = _a++ >= Ob || performance.now() > Y))
          break;
        for (let Xs = Hn.from; Xs < Hn.to && Me.length; Xs++) {
          const Vs = Me.pop();
          Z(Vs, l.get(Vs), !0);
        }
        jt(Hn, at(Hn));
      }
    }
    for (const sn of c) sn.remove();
    for (i.push(...c.splice(0)); Me.length && !(rn ||= performance.now() > Y); ) {
      const sn = Me.pop();
      Z(sn, l.get(sn));
    }
    rn && (At = requestAnimationFrame(() => Pt())), u.length && !te && (te = requestAnimationFrame(ct));
  }
  function jt(x, P) {
    for (const B of wr(x, r, H, p))
      it(B.index, B.x, x.top + B.dy, B.w, x.height - B.dy, P);
  }
  function Pt(x = !1) {
    if (!$ || Fe) return;
    const P = window.innerHeight, B = window.scrollY, Y = B - n.offsetTop, oe = performance.now();
    if (Ae = { top: Y, vh: P }, B !== Et) {
      ge = B > 0 && B < Et;
      const at = Math.max(1, oe - le);
      ne += (Math.abs(B - Et) / at - ne) * (1 - Math.exp(-at / Db)), Et = se = B, le = oe;
    } else oe - le >= No && (ne = 0);
    d?.paint({
      rows: s,
      items: r,
      width: H,
      look: p,
      top: Y,
      upward: ge,
      vh: P,
      whole: T,
      between: (at, Ct) => Vn(s, at, Ct)
    }), Re(Y, P), Q(Y, P);
    const _e = Ve(Y, P), Me = _e ? cu : ge ? Hl : uu, Ke = _e ? cu : ge ? uu : Hl, ot = Vn(s, Y - P * Me, Y + P * (1 + Ke));
    if (ot) {
      if (B !== pt && (pt = B, cn = ge ? Math.max(0, s[ot[0]].from - zb) : s[ot[0]].from), clearTimeout(Ce), !x && ne >= Co && _e) {
        clearTimeout(nt), Ce = setTimeout(Pt, No);
        return;
      }
      ne && Ne(ot, P), vt(ot, Y, x), Xt(ot, P), ne || Ne(ot, P), je(Ae);
    }
  }
  const xt = /* @__PURE__ */ new Map();
  function Xt(x, P) {
    if (d || !a.readAhead || ne < Co) return;
    const B = ge ? -1 : 1, Y = Math.min(ne * qb, P * Ub), oe = s[ge ? x[0] : x[1]];
    for (let _e = (ge ? x[0] : x[1]) + B; s[_e] && !(Math.abs(s[_e].top - oe.top) > Y); _e += B)
      for (let Me = s[_e].from; Me < s[_e].to; Me++) {
        const { s: Ke } = r[Me];
        if (xt.has(Ke)) continue;
        const ot = new Image();
        ot.fetchPriority = "low", ot.src = Es(Ke), xt.set(Ke, ot);
      }
    for (const [_e, Me] of xt) {
      if (xt.size <= Wb) break;
      Me.complete || Me.removeAttribute("src"), xt.delete(_e);
    }
  }
  let Se = -1;
  function Ee(x) {
    const P = x - x % ks;
    return r.slice(P, P + ks).flatMap((B) => lo(p, B).map(({ s: Y }) => Y));
  }
  function Ne(x, P) {
    if (d || !a.readAhead || p === "plain") return;
    const B = ge ? x[0] : x[1];
    if (B === Se) return;
    Se = B;
    const Y = (at) => {
      const [Ct, rn] = Vn(s, Ae.top - P * at, Ae.top + P * (1 + at)) ?? x;
      return [Math.floor(s[Ct].from / ks), Math.ceil(s[rn].to / ks)];
    }, [oe, _e] = Y(Yb), Me = Y(Kb), Ke = Math.floor(s[B].from / ks), ot = [];
    for (let at = oe; at < _e; at++) {
      const Ct = (at - Ke) * (ge ? -1 : 1);
      ot.push({ k: at, away: Ct < 0 ? -Ct * 2 : Ct, close: at >= Me[0] && at < Me[1] });
    }
    ot.sort((at, Ct) => at.away - Ct.away), ot.length = Math.min(ot.length, Gb), g.ahead(ot.map(({ k: at, close: Ct }) => ({ list: Ee(at * ks), close: Ct })), ne > 0);
  }
  function Ve(x, P) {
    const B = d && Vn(s, x, x + P);
    if (!B) return !1;
    const Y = s[B[0]].from, oe = s[B[1]].to;
    let _e = 0;
    for (let Me = Y; Me < oe; Me++) d.has(r[Me].s) || _e++;
    return _e <= (oe - Y) * 0.1;
  }
  function $e(x = pe()) {
    return H <= 0 || !$ ? !1 : T - (x + window.innerHeight) < lu;
  }
  function st() {
    return a.readAhead && $ && H > 0 && !X() && r.length < Rb;
  }
  function lt() {
    st() ? Tt(!0) : d ? d.load() : Ht();
  }
  function Ht() {
    for (let x = 0; x < iu; x++) en();
  }
  let Ut = Promise.resolve();
  function Tt(x = !1) {
    return N || X() || ee || (N = !0, Ut = kn(x)), Ut;
  }
  function Ot(x) {
    typeof x.stacks == "number" ? (j = x.stacks, D = typeof x.total == "number" ? x.total : null, A = x.stacked ?? null) : typeof x.total == "number" && (j = x.total);
  }
  function Mt(x, P) {
    z === null && (b = x.parts ?? null), be(x.photos), z = x.next, U = z === null, Ot(x), ye(X()), d?.spoil(), Pt(), d?.load(), ie({ loading: !P, count: r.length, exhausted: X(), total: j, tiles: D, stacked: A });
  }
  async function Rt() {
    const x = F, P = K;
    let B = !1;
    ie({ loading: !0, exhausted: !1 });
    try {
      const Y = await a.fetchPage(null);
      if (x !== F) return;
      const oe = [];
      Uo(oe, Y.photos, 0, H, Y.next === null, p, P.order, P.beside, L);
      const _e = oe.findIndex((Ke) => Ke.top > window.innerHeight - n.offsetTop), Me = Y.photos.slice(0, oe[_e < 0 ? oe.length - 1 : _e]?.to ?? 0);
      if (await hn(Me, P.pictures), x !== F) return;
      zn(P.order, P.beside), Mt(Y, !1);
    } catch (Y) {
      if (B = !0, x !== F) return;
      zn(P.order, P.beside), ie({ error: String(Y) });
    } finally {
      x === F && (N = !1, ie({ loading: !1, count: r.length, exhausted: X(), total: j, tiles: D, stacked: A }), !B && !X() && $e() ? Tt() : B || lt());
    }
  }
  function hn(x, P) {
    const B = x.filter(({ s: Y }) => !d?.has(Y)).map(({ s: Y }) => {
      const oe = new Image();
      return P.push(oe), oe.fetchPriority = "high", oe.src = Es(Y), oe.decode().catch(() => {
      });
    });
    return d || B.push(g.ready(x.flatMap((Y) => lo(p, Y).map(({ s: oe }) => oe)))), Promise.race([Promise.all(B), new Promise((Y) => setTimeout(Y, Pb))]);
  }
  function zn(x, P) {
    K = null, Ma(), S = x, E = P;
    for (const [B, Y] of Array.from(l)) Z(B, Y);
    g.ahead([]), Se = -1, r.length = 0, w.length = 0, k = 0, b = null, a.folded?.(null, null), s.length = 0, He(), u.length = 0, h = 0, T = 0, yn = wa = null, z = null, j = null, D = null, A = null, U = !1, n.style.height = "0px", d?.spoil(), se = 0, $ && window.scrollTo(0, 0);
  }
  async function kn(x) {
    const P = F;
    let B = !1;
    ie({ loading: !x, count: r.length, exhausted: X(), total: j, tiles: D, stacked: A });
    try {
      do {
        const Y = await a.fetchPage(z);
        if (P !== F) return;
        Mt(Y, x);
      } while (!X() && $e());
    } catch (Y) {
      B = !0, P === F && ie({ error: String(Y) });
    } finally {
      P === F && (N = !1, ie({ loading: !1, count: r.length, exhausted: X(), total: j, tiles: D, stacked: A }), B || lt());
    }
  }
  function Nn() {
    w.length && (fa(), k = Yn(w[0]), be(w.splice(0)), ye(X()), d?.spoil(), Pt(), ie({ count: r.length, exhausted: X() }), $e() ? Tt() : lt());
  }
  const vn = /* @__PURE__ */ new Set();
  let Wt = 0, cn = 0;
  function Sa(x) {
    for (let P = 0; P < r.length; P++) {
      cn >= r.length && (cn = 0);
      const B = x(r[cn]);
      if (B) return B;
      cn++;
    }
    return null;
  }
  const un = () => Sa(({ s: x }) => vn.has(x) || d?.has(x) ? null : x);
  function $t(x) {
    const P = /* @__PURE__ */ new Set(), B = ({ s: _e }) => !P.has(_e) && !d.asked(_e), Y = (_e) => B(_e) ? _e.s : null, oe = (_e) => lo(p, _e).find(B)?.s;
    for (const _e of [Y, oe])
      for (let Me; P.size < x && (Me = Sa(_e)); ) P.add(Me);
    return [...P];
  }
  async function en() {
    if (!a.readAhead || a.sparing || Wt >= iu) return;
    Wt++;
    let x = 0;
    for (let P; $ && !N && x < 3 && (P = un()) !== null; ) {
      vn.add(P);
      try {
        await (await fetch(Es(P), { priority: "low" })).arrayBuffer(), x = 0;
      } catch {
        x++, vn.delete(P), await new Promise((B) => setTimeout(B, 1e3));
      }
    }
    Wt--;
  }
  let aa = 0;
  function ra() {
    $ && (se = window.scrollY, !aa && (aa = requestAnimationFrame(() => {
      aa = 0;
      const x = pe();
      Pt(), tn && We(), $e(x) && Tt();
    })));
  }
  let yn = null;
  function ua() {
    const x = Vn(s, pe(), pe() + window.innerHeight), P = [];
    if (x)
      for (const B of s.slice(x[0], x[1] + 1))
        for (let Y = B.from; Y < B.to; Y++)
          P.push({ id: r[Y].id, at: Y, offset: B.top - pe() });
    return P;
  }
  function ar() {
    if (yn?.y === window.scrollY) return [yn.anchor];
    const x = ua(), P = x.filter((B) => B.offset >= n.offsetTop);
    return P.length ? P : x;
  }
  function Xn(x, P = null) {
    Ma(), wa = he = null;
    const B = P ?? ua(), Y = !d && !x && p === y;
    y = p;
    for (const [Ke, ot] of Array.from(l))
      Y && !ot.classList.contains("backed") ? mt.add(Ke) : Z(Ke, ot);
    s.length = 0, He(), u.length = 0, h = 0, T = 0, d?.spoil();
    const oe = B.find((Ke) => Ke.offset >= n.offsetTop) ?? B[0];
    let _e = yn && yn.y === window.scrollY ? yn.anchor : oe;
    if (x) {
      x();
      const Ke = new Map(r.flatMap((at, Ct) => (at.m ?? [at]).map((rn) => [rn.id, Ct]))), ot = B.filter((at) => Ke.has(at.id)).map((at) => ({ ...at, at: Ke.get(at.id), by: Math.abs(Ke.get(at.id) - at.at) }));
      _e = ot.reduce((at, Ct) => Ct.by < at.by ? Ct : at, ot[0]);
    }
    ye(X());
    const Me = _e && s.find((Ke) => Ke.to > _e.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + n.offsetTop - _e.offset), yn = { anchor: _e, y: window.scrollY }) : yn = null, Pt(!0);
    for (const Ke of mt) Z(Ke, l.get(Ke));
    a.laid?.(), $e() && Tt();
  }
  let Fe = null, wa = null;
  const jr = () => $ && d !== null && Ve(pe(), window.innerHeight);
  function Fr(x, P) {
    const B = x.rows.find((Y) => Y.to > P.at) ?? x.rows[x.rows.length - 1];
    return x.middle = P.at < 0 ? 0 : B.top + B.height / 2, x;
  }
  function kr(x) {
    const P = -rr(x), B = Vn(x.rows, P, P + window.innerHeight) ?? [0, 0], { from: Y } = x.rows[B[0]], { to: oe } = x.rows[B[1]];
    return (_e) => Eb(da(_e).rows, Y, oe);
  }
  function da(x) {
    let P = Fe.views.get(x);
    if (P) return P;
    P = x === Fe.began ? { rows: s, packed: h } : { rows: [] }, P.packed ??= Uo(P.rows, r, 0, H, X(), p, S, E, x);
    const B = P.rows[P.rows.length - 1];
    return Object.assign(P, { size: x, items: r, width: H, look: p, whole: B.top + B.height + Cn }), Fe.views.set(x, Fr(P, Fe.anchor)), P;
  }
  function Br() {
    const x = window.scrollY;
    if (!Fe && wa?.y === x) return wa.anchor;
    if (x <= 0) return { at: -1, y: n.offsetTop };
    const P = (n.offsetTop + window.innerHeight) / 2, [B] = Vn(s, pe() + P, pe() + P), Y = (_e) => Math.abs(_e.x + _e.w / 2 - H / 2), { index: oe } = wr(s[B], r, H, p).reduce((_e, Me) => Y(Me) < Y(_e) ? Me : _e);
    return { at: oe, y: s[B].top + s[B].height / 2 - pe() };
  }
  function Sr(x) {
    const P = performance.now();
    if (!Fe) {
      const B = Br(), Y = n.offsetTop;
      Fe = {
        began: L,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: B,
        size: L,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: P,
        head: Y,
        foot: document.documentElement.scrollHeight - Y - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Hr)
      }, Fe.a = da(L), clearTimeout(Ce), clearTimeout(nt), cancelAnimationFrame(At);
    }
    Fe.dragged = P - Fe.since < fu, Fe.since = P, R = x, L = Os(x);
  }
  const rr = (x) => Sb({
    middle: x.middle,
    y: Fe.anchor.y,
    whole: x.whole,
    head: Fe.head,
    foot: X() ? Fe.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ms(x) {
    const P = Fe.dragged && x - Fe.since < fu;
    let B = P ? R : L;
    if (Fe.b && !P) {
      const { a: { size: Y }, b: { size: oe } } = Fe;
      if (B > Math.min(Y, oe) && B < Math.max(Y, oe)) {
        const _e = kr(Fe.a);
        B = su(_e(L), _e(Y), _e(oe)) < 0.5 ? Y : oe;
      }
    }
    for (Object.assign(Fe, xb(Fe, B, Math.min(40, x - Fe.then), P), { then: x }); ; ) {
      if (!Fe.b) {
        const { size: oe, a: _e } = Fe;
        if (oe === _e.size) return 0;
        const Me = oe > _e.size ? Math.max(oe, B) : Math.min(oe, B), Ke = ru(_e.size, Me, P ? kr(_e) : null);
        if (Ke === null) return 0;
        Fe.b = da(Ke);
      }
      const Y = su(Fe.size, Fe.a.size, Fe.b.size);
      if (Y > 0 && Y < 1) return Y;
      Y >= 1 && (Fe.a = Fe.b), Fe.b = null;
    }
  }
  function Hr() {
    const x = performance.now(), P = window.innerHeight, B = window.scrollY;
    if (Math.abs(B - Fe.y) > P) {
      Fe.anchor = Br();
      for (const Ct of Fe.views.values()) Fr(Ct, Fe.anchor);
      Fe.near = Fe.ahead = null;
    } else B !== Fe.y && (Fe.anchor = { ...Fe.anchor, y: Fe.anchor.y - (B - Fe.y) });
    Fe.y = B;
    const Y = ms(x), { a: oe } = Fe, _e = Fe.b ?? oe, Me = [oe, _e].map(rr), Ke = (Ct) => Ct?.a === oe && Ct.b === _e && Ct.spans.every(([rn, _a], ba) => -Me[ba] >= rn && P - Me[ba] <= _a);
    Ke(Fe.near) ? Fe.b && Ur(P) : (Fe.near = Ke(Fe.ahead) ? Fe.ahead : qr(oe, _e, P), Fe.ahead = null, sr(Fe.near, P), Ks());
    const { near: ot } = Fe, at = B - Fe.head;
    n.classList.add("zooming"), d.glide(ot, Me.map((Ct, rn) => Ct + ot.down[rn]), Y, { width: H, top: at, vh: P }), Wa(Me, Y, at), !Fe.b && Fe.size === L && x - Fe.since > Fb ? Yr() : Fe.frame = requestAnimationFrame(Hr);
  }
  function qr(x, P, B) {
    const Y = B * 0.4, oe = [x, P].map(rr).map((Ke) => [-Ke - Y, B - Ke + Y]), _e = Mb(x, P, oe[0], oe[1]), Me = Wr(P, 1, _e);
    return x !== P && Me.push(...Wr(x, 0, _e)), { a: x, b: P, near: _e, items: r, look: p, down: oe.map(([Ke]) => Ke), spans: oe, signs: Me };
  }
  function sr(x, P) {
    const [{ down: B }, Y] = [x, P / 2 + P * 0.4], oe = [];
    for (const { index: _e, a: Me, b: Ke } of x.near)
      mi(Math.max(Me.w, Me.h, Ke.w, Ke.h) * devicePixelRatio) && oe.push({ s: r[_e].s, away: Math.abs(Ke.y + Ke.h / 2 - B[1] - Y) });
    he = null, d.want(oe.sort((_e, Me) => _e.away - Me.away).map(({ s: _e }) => _e));
  }
  function Ur(x) {
    if (Fe.ahead) return;
    const { a: P, b: B } = Fe, Y = B.size > P.size ? 1 / 0 : 0;
    let oe = !1;
    const _e = kr(B), Me = ru(B.size, Y, (Ke) => Fe.views.has(Ke) ? _e(Ke) : oe ? Y : (oe = !0, _e(Ke)));
    Me !== null && !oe && (Fe.ahead = qr(B, da(Me), x));
  }
  function Ks() {
    for (const { el: x } of Fe.signs) x.remove();
    Fe.signs = Fe.near.signs, n.append(...Fe.signs.map(({ el: x }) => x));
  }
  function Wr(x, P, B) {
    const Y = /* @__PURE__ */ new Map();
    for (const ot of B)
      (P ? ot.only >= 0 : ot.only < 0) && Y.set(ot.index, ot);
    const oe = [];
    if (!Y.size) return oe;
    const _e = Math.max(...Y.keys()), Me = Math.min(...Y.keys()), Ke = x.rows.filter((ot) => ot.to > Me && ot.from <= _e);
    for (const ot of Ke.flatMap((at) => zl(at, r, H, p))) {
      const at = Y.get(ot.at);
      if (!at) continue;
      const Ct = a.makeHead();
      Ct.classList.add("adrift"), ke(Ct, ot);
      const rn = P ? at.b : at.a;
      ot.part && (Ct.style.width = ot.w + "px"), oe.push({ el: Ct, box: at, right: ot.x - rn.x, down: ot.top - rn.top });
    }
    return oe;
  }
  function Wa(x, P, B) {
    for (const { el: Y, box: oe, right: _e, down: Me } of Fe.signs) {
      const Ke = oe.a.top + x[0], ot = oe.a.x + (oe.b.x - oe.a.x) * P + _e, at = Ke + (oe.b.top + x[1] - Ke) * P + Me + B;
      Y.style.transform = "translate(" + ot.toFixed(2) + "px," + at.toFixed(2) + "px)", oe.only && (Y.style.opacity = kb(oe.only, P).toFixed(3));
    }
  }
  function Ma() {
    if (Fe) {
      cancelAnimationFrame(Fe.frame);
      for (const { el: x } of Fe.signs) x.remove();
      Fe = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Yr() {
    const { a: x, anchor: P } = Fe, B = Math.round(Fe.head - rr(x));
    if (Ma(), x.rows !== s) {
      for (const [Y, oe] of Array.from(l)) Z(Y, oe);
      He(), u.length = 0, s.length = 0;
      for (const Y of x.rows) {
        s.push(Y);
        for (const oe of zl(Y, r, H, p)) o.push(oe);
      }
      h = x.packed, T = x.whole, ye(X());
    }
    if (yn = null, !$) {
      se = B;
      return;
    }
    window.scrollY !== B && window.scrollTo(0, B), Et = se = window.scrollY, le = performance.now(), ne = 0, wa = { anchor: P, y: window.scrollY }, Pt(), a.laid?.(), $e() && Tt();
  }
  function fa() {
    Fe && (Fe.a = da(L), Yr());
  }
  async function Mr() {
    const x = ++F;
    N = !0, ie({ loading: !0 });
    const P = () => {
      if (!a.readAhead) return r.length;
      const Ke = Vn(s, pe(), pe() + window.innerHeight * (1 + Hl));
      return Ke ? s[Ke[1]].to : 0;
    }, B = [], Y = /* @__PURE__ */ new Map(), oe = () => {
      if (!ee || window.scrollY <= 0) return B.length >= P();
      const Ke = ar(), ot = Ke.filter((at) => Y.has(at.id)).map((at) => Y.get(at.id));
      return ot.length * 2 > Ke.length && B.length >= Math.max(...ot) + 2 * ua().length;
    };
    let _e = null, Me = !1;
    try {
      do {
        const ot = await a.fetchPage(_e);
        if (x !== F) return;
        _e === null && (b = ot.parts ?? null);
        for (const at of ot.photos) {
          if (ee) for (const Ct of at.m ?? [at]) Y.set(Ct.id, B.length);
          B.push(at);
        }
        _e = ot.next, Ot(ot);
      } while (_e !== null && !oe());
      const Ke = ee ? ar() : null;
      ee = !1, N = !1, z = _e, U = _e === null, Xn(() => {
        r.length = 0, w.length = 0, be(B);
      }, Ke);
    } catch (Ke) {
      Me = !0, x === F && ie({ error: String(Ke) });
    } finally {
      x === F && (Me && (N = !1), ie({ loading: !1, count: r.length, exhausted: X(), total: j, tiles: D, stacked: A }), Me || lt());
    }
  }
  function Kr() {
    if (!$) return;
    const x = n.clientWidth;
    x === H || x <= 0 || (H = x, Xn());
  }
  let Gr = !1, tn = null, Ia = 0, Qn = null, Ya = !1;
  function ae(x, P) {
    const B = n.getBoundingClientRect();
    return { x: x - B.left, y: P - B.top };
  }
  function ze(x) {
    Qn || (Qn = document.createElement("div"), Qn.className = "marquee", n.appendChild(Qn)), Qn.hidden = !1, Qn.style.width = x.right - x.left + "px", Qn.style.height = x.bottom - x.top + "px", Qn.style.transform = "translate(" + x.left + "px," + x.top + "px)";
  }
  function We() {
    if (!tn) return;
    const { x, y: P } = ae(tn.cx, tn.cy);
    if (!tn.live) {
      if (Math.abs(x - tn.ax) < du && Math.abs(P - tn.ay) < du) return;
      tn.live = !0, a.sweepStart(tn.index === null ? null : r[tn.index], tn.index);
    }
    const B = {
      left: Math.min(tn.ax, x),
      right: Math.max(tn.ax, x),
      top: Math.min(tn.ay, P),
      bottom: Math.max(tn.ay, P)
    };
    ze(B), a.sweepMove(Ol(s, r, H, B, p).map((Y) => r[Y]));
  }
  function St(x) {
    if (fa(), Ya = !1, !Gr || x.button !== 0 || x.shiftKey) return;
    const { x: P, y: B } = ae(x.clientX, x.clientY), oe = Ol(s, r, H, { left: P, top: B, right: P, bottom: B }, p);
    tn = {
      ax: P,
      ay: B,
      cx: x.clientX,
      cy: x.clientY,
      index: oe.length ? oe[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ft), window.addEventListener("pointerup", Vt), window.addEventListener("pointercancel", Vt);
  }
  function Ft(x) {
    tn && (tn.cx = x.clientX, tn.cy = x.clientY, !Ia && (Ia = requestAnimationFrame(() => {
      Ia = 0, We();
    })));
  }
  function Vt(x) {
    if (!tn) return;
    window.removeEventListener("pointermove", Ft), window.removeEventListener("pointerup", Vt), window.removeEventListener("pointercancel", Vt), cancelAnimationFrame(Ia), Ia = 0, tn.cx = x.clientX, tn.cy = x.clientY, We();
    const P = tn.live;
    tn = null, Qn && (Qn.hidden = !0), P && (Ya = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", St);
  function dn(x) {
    const P = x.target.closest(".tile");
    if (P || !d) return P;
    const { x: B, y: Y } = ae(x.clientX, x.clientY), [oe] = Ol(s, r, H, { left: B, top: Y, right: B, bottom: Y }, p);
    return oe === void 0 ? null : (Pt(!0), l.get(oe) ?? null);
  }
  function Fn(x) {
    if (Ya) {
      Ya = !1;
      return;
    }
    const P = x.target.closest(".day");
    if (P) {
      a.head(o[Number(P.dataset.head)], x);
      return;
    }
    const B = dn(x);
    if (!B || !n.contains(B)) return;
    const Y = Number(B.dataset.index), oe = r[Y];
    oe && a.activate && a.activate(oe, x, B, Y);
  }
  n.addEventListener("click", Fn);
  let or = null;
  const Xr = matchMedia("(prefers-reduced-motion: reduce)");
  function va(x) {
    const P = En.get(x.target.closest(".tile"));
    for (const Y of P?.cards ?? []) Y.classList.remove("prompt");
    const B = x.type === "pointerover" && x.pointerType === "mouse" && !Xr.matches ? P?.deck : null;
    B !== or && (or?.open(!1), B?.open(!0), or = B);
  }
  n.addEventListener("pointerover", va), n.addEventListener("pointerleave", va);
  const gn = new MutationObserver(g.redraw);
  gn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Sn(x) {
    const P = a.menu && dn(x);
    if (!P) return;
    const B = Number(P.dataset.index);
    r[B] && a.menu(r[B], x, P, B);
  }
  n.addEventListener("contextmenu", Sn), window.addEventListener("scroll", ra, { passive: !0 });
  let Bn = 0;
  const lr = new ResizeObserver(() => {
    clearTimeout(Bn), Bn = setTimeout(Kr, 100);
  });
  lr.observe(n);
  const Vr = new IntersectionObserver(
    (x) => {
      $ && x.some((P) => P.isIntersecting) && Tt();
    },
    { rootMargin: "0px 0px " + lu + "px 0px" }
  );
  Vr.observe(t);
  let Gs = 3, Er = 0;
  function Ea() {
    !a.readAhead || a.sparing || Gs-- <= 0 || (he = null, d = db(n, {
      next: (x) => $ ? $t(x) : [],
      colour: Be,
      arrived: () => {
        d.freshen() && Pt();
      },
      idle: Ht,
      lost: () => {
        d = null, Ma(), Xn(), lt(), Er = setTimeout(() => {
          Ea(), lt();
        }, Cb);
      }
    }));
  }
  return H = n.clientWidth, Tt(), Ea(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(x = null, P = !1) {
      F++, ee = !1;
      for (const B of K?.pictures ?? []) B.complete || B.removeAttribute("src");
      if (a.readAhead && r.length) {
        K = { order: x, beside: P, pictures: [] }, N = !0, Ut = Rt();
        return;
      }
      N = !1, zn(x, P), Pt(), Tt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(x) {
      const P = typeof x == "number" ? x : null;
      P !== j && (j = P, fe(), ie({ total: j }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [x, P] of ht) a.fillHead(P, o[x], tt(o[x].at));
      if (a.fill)
        for (const [x, P] of l)
          a.fill(P, r[x]), yt(P);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(x, P = R, B = S, Y = E) {
      K && (Object.assign(K, { order: B, beside: Y }), [B, Y] = [S, E]);
      const oe = x === p && B === S && Y === E;
      if (!(oe && P === R)) {
        if (oe && (Fe || jr())) {
          Sr(P);
          return;
        }
        p = x, R = P, L = Os(P), S = B, E = Y, H = n.clientWidth, Xn(), lt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(x) {
      x !== $ && ($ = x, fa(), clearTimeout(nt), x && (window.scrollTo(0, se), Kr(), Pt(!0), G ? this.refresh() : $e() ? Tt() : lt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return G = !$, G ? Promise.resolve() : (K ? this.reset(K.order, K.beside) : Ut = Mr(), Ut);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ee = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(x) {
      return { item: r[x], tile: l.get(x) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(x) {
      const P = (Y) => Y.id === x || Y.m?.some((oe) => oe.id === x);
      let B = 0;
      for (; ; ) {
        for (; B < r.length; B++) if (P(r[B])) return B;
        if (w.length) {
          Nn();
          continue;
        }
        if (U) return -1;
        const Y = r.length;
        if (await Tt(), r.length === Y) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(x) {
      Fe && (fa(), Pt(!0));
      const P = l.get(x);
      P && (P.classList.add("found"), setTimeout(() => P.classList.remove("found"), jb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(x) {
      for (fa(); x >= h && !X(); ) {
        const oe = h;
        if (await Tt(), h === oe) break;
      }
      const P = s.find((oe) => oe.to > x);
      if (!P) return null;
      const B = Math.max(0, (window.innerHeight - P.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + P.top - B)), Pt(!0);
      const Y = l.get(x);
      return Y ? { item: r[x], tile: Y } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: fa,
    unfold: Nn,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(x) {
      l.get(x)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(x) {
      Gr = x;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(x) {
      const P = F, B = Dr(r, x, S);
      let Y = x;
      for (; !fi(r, Y, S); ) Y--;
      for (; ; ) {
        const oe = tt(Y), _e = r.length;
        if (X() || Y + oe.length < _e - Ui) return { from: Y, day: B, items: oe };
        if (await Tt(), P !== F || r.length === _e) return { from: x, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(x, P) {
      return r.slice(Math.min(x, P), Math.max(x, P) + 1);
    },
    destroy() {
      F++, $ = !1, n.removeEventListener("click", Fn), n.removeEventListener("pointerover", va), n.removeEventListener("pointerleave", va), gn.disconnect(), g.destroy(), n.removeEventListener("contextmenu", Sn), clearTimeout(nt), n.removeEventListener("pointerdown", St), window.removeEventListener("pointermove", Ft), window.removeEventListener("pointerup", Vt), window.removeEventListener("pointercancel", Vt), window.removeEventListener("scroll", ra), lr.disconnect(), Vr.disconnect(), clearTimeout(Bn), clearTimeout(Ce), clearTimeout(Er), cancelAnimationFrame(At), cancelAnimationFrame(te), Ma(), d?.destroy(), cancelAnimationFrame(Ia), Qn?.remove();
    }
  };
}
var Qb = /* @__PURE__ */ M("<small> </small>"), $b = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), ey = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function pu(n, t) {
  It(t, !0);
  let a = re(t, "key", 3, ""), r = re(t, "grouped", 3, ""), s = re(t, "total", 3, null), o = re(t, "triage", 3, !1), l = re(t, "look", 3, "plain"), i = re(t, "tall", 3, Ys), c = re(t, "active", 3, !0), u = re(t, "dated", 3, null), d = re(t, "dates", 3, "above"), g = re(t, "excludedDirs", 19, () => []), h = re(t, "selecting", 3, !1), w = re(t, "selectedKeys", 19, () => []), k = re(t, "onActivate", 3, () => {
  }), b = re(t, "onMenu", 3, null), p = re(t, "onDay", 3, () => {
  }), y = re(t, "onOverride", 3, async () => null), S = re(t, "onExcludeFolder", 3, () => {
  }), E = re(t, "onState", 3, () => {
  }), R = re(t, "onSweepStart", 3, () => {
  }), L = re(t, "onSweepMove", 3, () => {
  }), T = re(t, "onSweepEnd", 3, () => {
  }), z = /* @__PURE__ */ J(null), j = /* @__PURE__ */ J(null), D = /* @__PURE__ */ J(null), A = null, U = "", N = "";
  const H = /* @__PURE__ */ q(() => new Set(w())), F = { null: "exclude", exclude: "include", include: "clear" };
  function te(Q) {
    const ke = Q.toLowerCase().startsWith(Bs.toLowerCase()) ? Q.slice(Bs.length + 1) : Q;
    return ke.length > 64 ? "…" + ke.slice(-64) : ke;
  }
  function ie(Q) {
    const ke = document.createElement("div");
    ke.className = "tile-path", Q.appendChild(ke);
    const He = document.createElement("button");
    He.className = "chip", He.type = "button", Q.appendChild(He);
    const tt = document.createElement("button");
    tt.className = "dirchip", tt.type = "button", tt.textContent = "Exclude folder", Q.appendChild(tt);
  }
  function $(Q, ke) {
    const He = Q.querySelector(".tile-path");
    He && (He.textContent = ke.p ? te(ke.p) : "");
    const tt = Q.querySelector(".dirchip");
    if (tt) {
      const mt = Cd(ke.p ?? ""), ut = mt !== "" && Hi(g(), mt);
      tt.hidden = mt === "", tt.disabled = ut, tt.dataset.state = ut ? "exclude" : "none", tt.title = ut ? `Already excluded: ${mt}` : `Exclude everything in ${mt}, subfolders too`;
    }
    const pt = Q.querySelector(".chip");
    pt && (pt.dataset.state = ke.o || "none", pt.textContent = ke.o === "exclude" ? "Excluded" : ke.o === "include" ? "Kept" : "Exclude this file", pt.title = ke.o === "exclude" ? "You excluded this file. Click to keep it" : ke.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const se = /* @__PURE__ */ q(() => d() === "off" ? null : u()), ge = /* @__PURE__ */ q(() => d() === "beside"), G = D_();
  let K = !0, ee = !1;
  function X() {
    if (K && e(z).clientWidth > 0) {
      const Q = Os(i());
      G.update(A.itemsBetween(0, 1 / 0), e(z).clientWidth, l(), ee, e(se), e(ge), Q), K = !1;
    }
    return G;
  }
  const be = (Q) => c() ? X().dayAt(Q) : void 0;
  let ye = /* @__PURE__ */ J(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ue() {
    K = !0, e(se) && requestIdleCallback(() => {
      e(z) && e(se) && m(ye, X() && ee ? G.months() : []);
    });
  }
  let fe = null;
  function pe(Q) {
    const ke = Q.target.closest(".tile");
    if (!ke || Q.ctrlKey || Q.altKey || Q.metaKey) return;
    const He = Number(ke.dataset.index);
    if (Q.key === "Tab" && Q.shiftKey) {
      e(D).tabIndex = -1, setTimeout(() => e(D).tabIndex = 0);
      return;
    }
    if (Q.key === "Enter" || Q.key === " " && h()) {
      Q.preventDefault(), Q.repeat || k()(A.at(He).item, ke, He, Q.shiftKey);
      return;
    }
    const tt = X().step(He, Q.key, window.innerHeight - e(z).offsetTop, fe);
    tt && (Q.preventDefault(), fe = tt.goal, tt.at !== He && qe(tt.at));
  }
  async function qe(Q) {
    Z(Q), A.at(Q).tile || await A.walkTo(Q), A.focus(Q);
  }
  function Z(Q) {
    const { top: ke, height: He, lead: tt } = G.rowOf(Q), pt = ke - tt, mt = He + tt, ut = h() ? 78 : 14, At = pt + mt + e(z).offsetTop + ut - window.innerHeight;
    window.scrollY > pt ? window.scrollTo(0, pt) : window.scrollY < At && window.scrollTo(0, At);
  }
  function we() {
    A.finishZoom();
    const Q = X().firstBelow(window.scrollY);
    Q >= 0 && qe(Q);
  }
  function ce(Q) {
    const ke = Q.target.closest(".tile"), He = ke && A.at(Number(ke.dataset.index)).item;
    if (!He) return;
    const tt = He.d ? mr(He.d) : "No date";
    ke.setAttribute("role", "button"), ke.setAttribute("aria-label", He.n > 1 ? `${tt}, stack of ${He.n}` : tt);
  }
  function me() {
    e(D).tabIndex = 0, e(D).addEventListener("focus", we), e(z).addEventListener("keydown", pe), e(z).addEventListener("pointerdown", () => fe = null), e(z).addEventListener("focusin", ce);
  }
  function Je(Q) {
    const ke = document.createElement("span");
    ke.className = "tick", Q.appendChild(ke);
  }
  function et(Q, ke) {
    Q.dataset.selected = e(H).has(sl(ke)) ? "on" : "off";
  }
  function De() {
    const Q = document.createElement("div");
    Q.className = "day", Q.setAttribute("role", "heading"), Q.setAttribute("aria-level", "2");
    const ke = document.createElement("button");
    ke.type = "button", ke.className = "day-name", ke.tabIndex = -1;
    const He = document.createElement("button");
    return He.type = "button", He.className = "day-all", He.tabIndex = -1, Q.append(ke, He), Q;
  }
  function Oe(Q, ke, He, tt) {
    const pt = Rg(ke, He);
    Q.replaceChildren(...["date", "weekday", "month", "year"].map((mt) => {
      const ut = document.createElement("span");
      return ut.className = mt, ut.textContent = pt[mt], ut;
    })), Q.classList.toggle("first", He), Q.classList.toggle("leads", tt);
  }
  let Ze = /* @__PURE__ */ J(
    null
    // the next part that is folded away
  ), Te = /* @__PURE__ */ J(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function Ye(Q, ke) {
    const He = e(Te).find((mt) => mt.t === ke), tt = document.createElement("strong");
    tt.textContent = He?.title ?? "";
    const pt = document.createElement("span");
    pt.textContent = He?.about ?? "", Q.replaceChildren(tt, ` ${He?.photos.toLocaleString() ?? ""}`, pt), Q.title = "";
  }
  function rt(Q, { day: ke, month: He, w: tt, beside: pt, leads: mt, part: ut = 0 }, At) {
    Q.classList.toggle("beside", pt === !0), Q.classList.toggle("part", ut > 0);
    const [Ce, vt] = Q.children;
    if (Ce.disabled = ut > 0, ut) return Ye(Ce, ut);
    pt ? Oe(Ce, ke, He, mt) : Ce.replaceChildren(...Pg(ke, He, tt).flatMap(([Xt, Se], Ee) => {
      const Ne = document.createElement("strong");
      return Ne.textContent = Xt, [Ee ? " · " : "", Ne, Se && " " + Se];
    }));
    const jt = ke ? mr(ke) : "No date";
    Ce.title = h() || !ke ? "" : `See only ${jt}`;
    const Pt = h() ? At.filter((Xt) => e(H).has(sl(Xt))).length : 0, xt = Pt ? Pt === At.length ? "all" : "some" : "none";
    vt.dataset.state = xt, vt.title = xt === "all" ? "Deselect the whole day" : "Select the whole day", vt.setAttribute("aria-label", `Select the whole day, ${jt}`), vt.setAttribute("aria-pressed", xt === "some" ? "mixed" : String(xt === "all"));
  }
  bn(() => (A = Zb(e(z), e(j), {
    fetchPage: (Q) => t.fetchPage(Q),
    thumbHash: Bi,
    average: lp,
    readAhead: !o(),
    sparing: mn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ie : Je,
    fill: o() ? $ : et,
    look: wn(() => l()),
    tall: wn(() => i()),
    order: wn(() => e(se)),
    beside: wn(() => e(ge)),
    folded: (Q, ke) => {
      m(Ze, Q, !0), m(Te, ke ?? []);
    },
    makeHead: De,
    fillHead: rt,
    head: ({ day: Q, at: ke, part: He }, tt) => {
      !He && tt.target.closest(".day-all, .day-name") && p()(Q, ke);
    },
    laid: ue,
    menu: b() ? (Q, ke, He, tt) => {
      ke.preventDefault(), b()(Q, He, tt, ke.clientX, ke.clientY);
    } : null,
    onState: (Q) => {
      ee = Q.exhausted ?? ee, ue(), E()(Q);
    },
    sweepStart: (Q, ke) => R()(Q, ke),
    sweepMove: (Q) => L()(Q),
    sweepEnd: () => T()(),
    activate: async (Q, ke, He, tt) => {
      if (ke.target.closest(".dirchip")) {
        S()(Q);
        return;
      }
      if (!ke.target.closest(".chip")) {
        k()(Q, He, tt, ke.shiftKey);
        return;
      }
      const pt = F[Q.o ?? "null"];
      Q.o = await y()(Q, pt), $(He, Q);
    }
  }), U = a(), N = r(), A.setSweeping(h()), A.setActive(c()), o() || me(), () => A?.destroy())), zt(() => {
    A?.setSweeping(h());
  }), zt(() => {
    const Q = a(), ke = r(), He = s(), tt = c(), pt = l(), mt = i(), ut = e(se), At = e(ge);
    A && (A.setActive(tt), tt && (K = !0, Q !== U ? (U = Q, m(ye, []), A.setLook(pt, mt), A.reset(ut, At)) : (A.setLook(pt, mt, ut, At), ke !== N && A.regroup()), N = ke, He !== null && A.setTotal(He)));
  });
  function bt() {
    A?.finishZoom();
  }
  function Ie(Q) {
    return A?.walkTo(Q);
  }
  function Qe() {
    return A?.refresh();
  }
  function he(Q) {
    return A?.at(Q);
  }
  function xe(Q) {
    A?.focus(Q);
  }
  async function Re(Q) {
    return await A?.indexOf(Q) ?? -1;
  }
  function Ue(Q) {
    A?.flash(Q);
  }
  function nt(Q, ke) {
    return A?.itemsBetween(Q, ke) ?? [];
  }
  async function wt(Q) {
    return await A?.dayAround(Q) ?? { from: Q, day: null, items: [] };
  }
  let Et = "";
  zt(() => {
    const Q = g().join(`
`);
    !A || Q === Et || (Et = Q, A.refill());
  });
  let le = null, ne = !1;
  zt(() => {
    const Q = w(), ke = h();
    !A || Q === le && ke === ne || (le = Q, ne = ke, A.refill());
  });
  var Ae = {
    finishZoom: bt,
    walkTo: Ie,
    refresh: Qe,
    tileAt: he,
    focusTile: xe,
    indexOf: Re,
    flash: Ue,
    itemsBetween: nt,
    dayAround: wt
  }, je = ey();
  Lt("resize", _n, () => K = !0);
  var it = Ge(je);
  {
    var yt = (Q) => {
      {
        let ke = /* @__PURE__ */ q(() => !c());
        U_(Q, {
          dayAt: be,
          get months() {
            return e(ye);
          },
          get hidden() {
            return e(ke);
          }
        });
      }
    };
    W(it, (Q) => {
      e(se) && Q(yt);
    });
  }
  var Be = v(it, 2);
  Gn(Be, (Q) => m(D, Q), () => e(D));
  var Le = v(Be, 2);
  let ct;
  var ht = f(Le);
  Gn(ht, (Q) => m(j, Q), () => e(j)), Gn(Le, (Q) => m(z, Q), () => e(z));
  var kt = v(Le, 2);
  {
    var gt = (Q) => {
      const ke = /* @__PURE__ */ q(() => e(Te).find((xt) => xt.t === e(Ze))), He = /* @__PURE__ */ q(() => e(Te).filter((xt) => xt.t > e(Ze)));
      var tt = $b(), pt = f(tt), mt = f(pt), ut = v(mt), At = f(ut), Ce = v(pt, 2), vt = f(Ce), jt = v(Ce, 2);
      {
        var Pt = (xt) => {
          var Xt = Qb(), Se = f(Xt);
          I((Ee) => C(Se, `Then ${Ee ?? ""}`), [
            () => e(He).map((Ee) => `${Ee.photos.toLocaleString()} ${Ee.title.toLowerCase()}`).join(", ")
          ]), _(xt, Xt);
        };
        W(jt, (xt) => {
          e(He).length && xt(Pt);
        });
      }
      I(
        (xt, Xt) => {
          C(mt, `Show ${xt ?? ""} more: `), C(At, Xt), C(vt, e(ke)?.about);
        },
        [
          () => e(ke)?.photos.toLocaleString(),
          () => e(ke)?.title.toLowerCase()
        ]
      ), V("click", pt, () => A.unfold()), _(Q, tt);
    };
    W(kt, (Q) => {
      e(Ze) !== null && c() && Q(gt);
    });
  }
  return I(() => {
    ve(Be, "hidden", !c()), ct = Xe(Le, 1, "canvas", null, ct, { selecting: h() }), ve(Le, "hidden", !c());
  }), _(n, je), Dt(Ae);
}
Bt(["click"]);
const hf = "photos.stack", mu = { on: !0, level: null };
function ty(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...mu };
  }
  return t === null || typeof t != "object" ? { ...mu } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function ny() {
  return ty(localStorage.getItem(hf));
}
function wu({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(hf, JSON.stringify(a)), a;
}
function ay(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function ql(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var ry = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), sy = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), oy = /* @__PURE__ */ Zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), ly = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), iy = /* @__PURE__ */ Zn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), cy = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), uy = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), dy = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), fy = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function vy(n, t) {
  It(t, !0);
  let a = re(t, "rows", 19, () => []), r = re(t, "rules", 19, () => []), s = re(t, "root", 3, null), o = re(t, "picked", 3, null), l = re(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ q(() => t.screen.rule !== !1);
  function c(k) {
    const b = t.screen.id === 0 && r().find((p) => p.predicate === k.key)?.term;
    return b ? tl(b) : t.screen.label ? t.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ q(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : Nd(r(), t.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var g = ta(), h = Ge(g);
  {
    var w = (k) => {
      var b = fy(), p = f(b), y = f(p), S = f(y);
      {
        var E = (D) => {
          var A = ry();
          _(D, A);
        };
        W(S, (D) => {
          e(i) && D(E);
        });
      }
      var R = v(S), L = f(R), T = v(R, 3);
      {
        var z = (D) => {
          var A = sy(), U = f(A);
          I(() => C(U, t.screen.heading[1])), _(D, A);
        };
        W(T, (D) => {
          t.screen.heading[1] && D(z);
        });
      }
      var j = v(p);
      _t(j, 21, a, Fa, (D, A, U) => {
        const N = /* @__PURE__ */ q(() => e(u).get(e(A).key));
        var H = dy();
        let F;
        var te = f(H);
        {
          var ie = (Z) => {
            const we = /* @__PURE__ */ q(() => l().has(e(A).key));
            var ce = ly(), me = f(ce);
            let Je;
            var et = f(me);
            {
              var De = (Oe) => {
                var Ze = oy();
                _(Oe, Ze);
              };
              W(et, (Oe) => {
                e(we) && Oe(De);
              });
            }
            I(
              (Oe) => {
                Je = Xe(me, 1, "check svelte-1v3p82v", null, Je, { on: e(we) }), ve(me, "aria-checked", e(we)), ve(me, "aria-label", `Tick ${Oe ?? ""}`);
              },
              [() => c(e(A))]
            ), V("click", me, (Oe) => {
              Oe.stopPropagation(), t.oncheck(e(A), U, Oe.shiftKey);
            }), _(Z, ce);
          };
          W(te, (Z) => {
            e(i) && Z(ie);
          });
        }
        var $ = v(te), se = f($), ge = f(se);
        {
          var G = (Z) => {
            var we = iy(), ce = f(we);
            I(() => {
              ve(we, "aria-label", d[e(N)]), ve(ce, "d", e(N) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), _(Z, we);
          };
          W(ge, (Z) => {
            e(N) && Z(G);
          });
        }
        var K = v(se, 2);
        {
          var ee = (Z) => {
            var we = cy(), ce = f(we);
            I(
              (me) => {
                ve(we, "aria-pressed", o() === e(A).key), C(ce, me);
              },
              [() => c(e(A))]
            ), _(Z, we);
          }, X = (Z) => {
            var we = fn();
            I((ce) => C(we, ce), [() => c(e(A))]), _(Z, we);
          };
          W(K, (Z) => {
            t.screen.sheet !== !1 ? Z(ee) : Z(X, -1);
          });
        }
        var be = v($), ye = f(be), ue = v(be), fe = f(ue), pe = v(ue);
        {
          var qe = (Z) => {
            var we = uy(), ce = f(we);
            I(() => C(ce, e(A).detail ?? "")), _(Z, we);
          };
          W(pe, (Z) => {
            t.screen.heading[1] && Z(qe);
          });
        }
        I(
          (Z, we) => {
            F = Xe(H, 1, "svelte-1v3p82v", null, F, {
              picked: o() === e(A).key,
              clickable: t.screen.sheet !== !1
            }), Xe(se, 1, `mark ${e(N) ?? "" ?? ""}`, "svelte-1v3p82v"), ve(se, "title", d[e(N)] ?? ""), C(ye, Z), C(fe, we);
          },
          [() => ft(e(A).paths), () => na(e(A).bytes)]
        ), V("click", H, () => t.onpick(e(A))), _(D, H);
      }), I(() => C(L, t.screen.heading[0] ?? "")), _(k, b);
    };
    W(h, (k) => {
      a().length && k(w);
    });
  }
  _(n, g), Dt();
}
Bt(["click"]);
var hy = /* @__PURE__ */ Zn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), gy = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), py = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), my = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function _u(n, t) {
  It(t, !0);
  let a = re(t, "error", 3, !1), r = re(t, "action", 3, null), s = re(t, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  bn(() => (c(), i));
  var u = my();
  let d;
  var g = f(u);
  {
    var h = (E) => {
      var R = hy();
      _(E, R);
    };
    W(g, (E) => {
      a() && E(h);
    });
  }
  var w = v(g, 2), k = f(w), b = v(w, 2);
  {
    var p = (E) => {
      var R = gy(), L = f(R);
      I(() => C(L, r().label)), V("click", R, () => {
        r().run(), s()();
      }), _(E, R);
    };
    W(b, (E) => {
      r() && E(p);
    });
  }
  var y = v(b, 2);
  {
    var S = (E) => {
      var R = py();
      V("click", R, () => s()()), _(E, R);
    };
    W(y, (E) => {
      a() && E(S);
    });
  }
  Rn(u, (E) => Pn?.(E)), I(() => {
    d = Xe(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), C(k, t.text);
  }), Lt("pointerenter", u, i), Lt("pointerleave", u, c), V("focusin", u, i), V("focusout", u, c), ka(1, u, () => Fs, () => ({ duration: 180 })), ka(2, u, () => Fs, () => ({ duration: 120 })), _(n, u), Dt();
}
Bt(["focusin", "focusout", "click"]);
var wy = /* @__PURE__ */ Zn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), _y = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), by = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), yy = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), xy = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), ky = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Sy = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), My = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), Ey = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Ty = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Ay = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Ry(n, t) {
  It(t, !0);
  let a = re(t, "version", 3, 0), r = re(t, "excludedDirs", 19, () => []), s = re(t, "picked", 3, null), o = re(t, "busy", 3, !1), l = /* @__PURE__ */ J(qt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ J(qt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ J(qt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ J(qt(/* @__PURE__ */ new Set()));
  async function d(y) {
    m(c, new Set(e(c)).add(y), !0);
    const S = await t.onload(y), E = new Map(e(l)), R = new Set(e(u));
    S ? (E.set(y, S), R.delete(y)) : R.add(y), m(l, E, !0), m(u, R, !0), m(c, new Set([...e(c)].filter((L) => L !== y)), !0);
  }
  function g(y) {
    if (e(i).has(y)) {
      m(i, new Set([...e(i)].filter((S) => S !== y)), !0);
      return;
    }
    m(i, new Set(e(i)).add(y), !0), e(l).has(y) || d(y);
  }
  let h = -1;
  zt(() => {
    const y = a();
    if (y !== h) {
      h = y, e(i).has(t.root) || m(i, new Set(e(i)).add(t.root), !0);
      for (const S of e(i)) d(S);
    }
  });
  const w = /* @__PURE__ */ q(() => {
    const y = [], S = (T, z, j, D, A, U) => {
      const N = e(l).get(T), H = e(i).has(T);
      if (y.push({
        key: T,
        name: z,
        depth: j,
        paths: D,
        bytes: A,
        deeper: U,
        expanded: H,
        here: N?.here ?? null,
        truncated: !!N?.truncated,
        loading: e(c).has(T),
        failed: e(u).has(T),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Hi(r(), T)
      }), !(!H || !N))
        for (const F of N.children)
          S(F.path, F.name, j + 1, F.paths, F.bytes, F.deeper);
    }, E = e(l).get(t.root), R = E ? E.children.reduce((T, z) => T + z.paths, 0) + E.here.paths : 0, L = E ? E.children.reduce((T, z) => T + z.bytes, 0) + E.here.bytes : 0;
    return S(t.root, t.root, 0, R, L, !0), y;
  }), k = 8;
  var b = Ay(), p = v(f(b), 2);
  _t(p, 17, () => e(w), (y) => y.key, (y, S) => {
    var E = Ty(), R = Ge(E);
    let L;
    var T = f(R);
    let z;
    var j = v(T, 2);
    {
      var D = (ue) => {
        var fe = _y(), pe = f(fe);
        {
          var qe = (we) => {
            var ce = fn("…");
            _(we, ce);
          }, Z = (we) => {
            var ce = wy(), me = f(ce);
            I(() => ve(me, "d", e(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), _(we, ce);
          };
          W(pe, (we) => {
            e(S).loading ? we(qe) : we(Z, -1);
          });
        }
        I(() => {
          ve(fe, "aria-expanded", e(S).expanded), ve(fe, "aria-label", `${e(S).expanded ? "Close" : "Open"} ${e(S).name ?? ""}`), ve(fe, "title", e(S).expanded ? "Close" : "Open");
        }), V("click", fe, () => g(e(S).key)), _(ue, fe);
      }, A = (ue) => {
        var fe = by();
        _(ue, fe);
      };
      W(j, (ue) => {
        e(S).deeper ? ue(D) : ue(A, -1);
      });
    }
    var U = v(j, 2);
    {
      var N = (ue) => {
        var fe = yy(), pe = f(fe);
        I(() => C(pe, e(S).key)), _(ue, fe);
      }, H = (ue) => {
        var fe = xy(), pe = f(fe);
        I(() => {
          ve(fe, "title", `Show the kept files in ${e(S).key ?? ""}`), C(pe, e(S).name);
        }), V("click", fe, () => t.onpick(e(S))), _(ue, fe);
      };
      W(U, (ue) => {
        e(S).depth === 0 ? ue(N) : ue(H, -1);
      });
    }
    var F = v(U, 2), te = f(F), ie = v(F, 2), $ = f(ie), se = v(ie, 2), ge = f(se);
    {
      var G = (ue) => {
        var fe = ky();
        I(() => {
          fe.disabled = o() || e(S).excluded, ve(fe, "aria-label", `Exclude ${e(S).name ?? ""}`), ve(fe, "title", e(S).excluded ? "Already excluded" : `Exclude everything in ${e(S).key}, subfolders included. Saved at once.`);
        }), V("click", fe, () => t.onexclude(e(S))), _(ue, fe);
      };
      W(ge, (ue) => {
        e(S).depth > 0 && ue(G);
      });
    }
    var K = v(R, 2);
    {
      var ee = (ue) => {
        var fe = Sy();
        let pe;
        I((qe) => pe = Jt(fe, "", pe, qe), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), _(ue, fe);
      }, X = (ue) => {
        var fe = My();
        let pe;
        var qe = f(fe);
        I(
          (Z, we, ce) => {
            pe = Jt(fe, "", pe, Z), C(qe, `${we ?? ""} files directly inside · ${ce ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
            }),
            () => ft(e(S).here.paths),
            () => na(e(S).here.bytes)
          ]
        ), _(ue, fe);
      };
      W(K, (ue) => {
        e(S).expanded && e(S).failed ? ue(ee) : e(S).expanded && e(S).here && e(S).here.paths > 0 && ue(X, 1);
      });
    }
    var be = v(K, 2);
    {
      var ye = (ue) => {
        var fe = Ey();
        let pe;
        I((qe) => pe = Jt(fe, "", pe, qe), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), _(ue, fe);
      };
      W(be, (ue) => {
        e(S).truncated && ue(ye);
      });
    }
    I(
      (ue, fe, pe) => {
        L = Xe(R, 1, "row svelte-pucy57", null, L, {
          picked: s() === e(S).key,
          gone: e(S).excluded
        }), z = Jt(T, "", z, ue), C(te, fe), C($, pe);
      },
      [
        () => ({ width: `${Math.min(e(S).depth, k) * 11}px` }),
        () => ft(e(S).paths),
        () => na(e(S).bytes)
      ]
    ), _(y, E);
  }), _(n, b), Dt();
}
Bt(["click"]);
var Py = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), zy = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Oy = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Ly = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Cy = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Ny = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), Iy = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Dy = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function jy(n, t) {
  It(t, !0);
  const a = "photos.glass", r = [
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
        ["headerSide", "Sides", 0, (N) => Math.floor(N / 2), 1],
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
  let i = /* @__PURE__ */ J(qt(hh())), c = /* @__PURE__ */ J(!0), u = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(qt(Oi())), g = /* @__PURE__ */ J(qt(window.innerWidth));
  const h = (N) => e(d) === "light" ? N.light : N.dark, w = (N) => N in ts ? ts : gr, k = (N) => `rgba(${N.r}, ${N.g}, ${N.b}, ${N.a})`, b = /* @__PURE__ */ q(() => JSON.stringify(e(i), null, 2));
  bn(() => {
    const N = localStorage.getItem(a);
    if (N)
      try {
        m(i, El(JSON.parse(N)), !0);
        return;
      } catch {
      }
    zi();
  });
  function p(N) {
    m(i, El({ ...e(i), ...N }), !0), localStorage.setItem(a, JSON.stringify(e(i))), m(u, !1);
  }
  function y(N) {
    m(i, El(N), !0), localStorage.setItem(a, JSON.stringify(e(i))), m(u, !1);
  }
  function S(N) {
    p({ [N]: w(N)[N] });
  }
  function E() {
    m(d, Li(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function R() {
    await navigator.clipboard.writeText(e(b)), m(u, !0);
  }
  var L = Dy();
  let T;
  var z = f(L), j = v(f(z), 4), D = f(j), A = v(z, 2);
  {
    var U = (N) => {
      var H = Iy();
      {
        const Je = (De, Oe = Zt, Ze = Zt, Te = Zt) => {
          var Ye = Py();
          let rt;
          I(() => {
            rt = Xe(Ye, 1, "undo svelte-1hh0fwb", null, rt, { idle: !Ze() }), ve(Ye, "aria-label", `Reset ${Oe() ?? ""}`);
          }), V("click", Ye, function(...bt) {
            Te()?.apply(this, bt);
          }), _(De, Ye);
        };
        var F = v(f(H), 2);
        _t(F, 17, () => r, Fa, (De, Oe) => {
          var Ze = Oy(), Te = f(Ze), Ye = f(Te), rt = v(Te, 2), bt = f(rt), Ie = v(rt, 2);
          _t(Ie, 17, () => e(Oe).rows, Fa, (Qe, he) => {
            var xe = /* @__PURE__ */ q(() => cs(e(he), 5));
            let Re = () => e(xe)[0], Ue = () => e(xe)[1], nt = () => e(xe)[2], wt = () => e(xe)[3], Et = () => e(xe)[4];
            const le = /* @__PURE__ */ q(() => e(i)[Re()] !== w(Re())[Re()]), ne = /* @__PURE__ */ q(() => typeof wt() == "function" ? wt()(e(g)) : wt());
            var Ae = zy();
            let je;
            var it = f(Ae), yt = f(it), Be = v(it, 2), Le = v(Be, 2), ct = v(Le, 2);
            Je(ct, Ue, () => e(le), () => () => S(Re())), I(() => {
              je = Xe(Ae, 1, "row svelte-1hh0fwb", null, je, { moved: e(le) }), C(yt, Ue()), ve(Be, "min", nt()), ve(Be, "max", e(ne)), ve(Be, "step", Et()), ve(Be, "aria-label", Ue()), hr(Be, e(i)[Re()]), ve(Le, "min", nt()), ve(Le, "max", e(ne)), ve(Le, "step", Et()), ve(Le, "aria-label", `${Ue() ?? ""} value`), hr(Le, e(i)[Re()]);
            }), V("input", Be, (ht) => p({ [Re()]: Number(ht.currentTarget.value) })), V("input", Le, (ht) => p({ [Re()]: Number(ht.currentTarget.value) })), _(Qe, Ae);
          }), I(() => {
            C(Ye, e(Oe).title), C(bt, e(Oe).note);
          }), _(De, Ze);
        });
        var te = v(F, 2), ie = f(te), $ = v(te, 2), se = f($), ge = v($, 2);
        _t(ge, 17, () => vh, Fa, (De, Oe) => {
          const Ze = /* @__PURE__ */ q(() => h(e(Oe))), Te = /* @__PURE__ */ q(() => e(i)[e(Ze)]), Ye = /* @__PURE__ */ q(() => e(Oe).base[e(Ze)]);
          var rt = Cy(), bt = f(rt), Ie = f(bt), Qe = v(Ie), he = f(Qe), xe = v(bt, 2), Re = f(xe), Ue = v(xe, 2);
          _t(Ue, 17, () => o, Fa, (le, ne) => {
            var Ae = /* @__PURE__ */ q(() => cs(e(ne), 3));
            let je = () => e(Ae)[0], it = () => e(Ae)[1], yt = () => e(Ae)[2];
            const Be = /* @__PURE__ */ q(() => e(Te)[je()] !== e(Ye)[je()]);
            var Le = Ly();
            let ct;
            var ht = f(Le), kt = f(ht), gt = v(ht, 2), Q = v(gt, 2), ke = v(Q, 2);
            Je(ke, it, () => e(Be), () => () => p({
              [e(Ze)]: { ...e(Te), [je()]: e(Ye)[je()] }
            })), I(() => {
              ct = Xe(Le, 1, "row svelte-1hh0fwb", null, ct, { moved: e(Be) }), C(kt, it()), ve(gt, "max", yt()), ve(gt, "step", yt() === 1 ? 0.01 : 1), ve(gt, "aria-label", `${e(d) ?? ""} ${s[e(Oe).dark].title ?? ""} ${it() ?? ""}`), hr(gt, e(Te)[je()]), ve(Q, "max", yt()), ve(Q, "step", yt() === 1 ? 0.01 : 1), ve(Q, "aria-label", `${e(d) ?? ""} ${s[e(Oe).dark].title ?? ""} ${it() ?? ""} value`), hr(Q, e(Te)[je()]);
            }), V("input", gt, (He) => p({
              [e(Ze)]: {
                ...e(Te),
                [je()]: Number(He.currentTarget.value)
              }
            })), V("input", Q, (He) => p({
              [e(Ze)]: {
                ...e(Te),
                [je()]: Number(He.currentTarget.value)
              }
            })), _(le, Le);
          });
          var nt = v(Ue, 2);
          let wt;
          var Et = f(nt);
          I(
            (le, ne) => {
              C(Ie, `${s[e(Oe).dark].title ?? ""} `), C(he, e(d)), C(Re, s[e(Oe).dark].note), wt = Jt(nt, "", wt, le), C(Et, ne);
            },
            [
              () => ({ background: k(e(Te)) }),
              () => k(e(Te))
            ]
          ), _(De, rt);
        });
        var G = v(ge, 2), K = v(f(G), 4);
        let et;
        var ee = f(K), X = f(ee), be = v(ee, 2);
        Je(be, () => "Blur at the edge", () => e(i).blurEdge !== ts.blurEdge, () => () => S("blurEdge"));
        var ye = v(G, 2), ue = v(f(ye), 4);
        _t(ue, 21, () => l, Fa, (De, Oe) => {
          var Ze = /* @__PURE__ */ q(() => cs(e(Oe), 2));
          let Te = () => e(Ze)[0], Ye = () => e(Ze)[1];
          var rt = Ny(), bt = f(rt), Ie = f(bt), Qe = v(bt);
          I(() => {
            C(Ie, Te()), C(Qe, ` — ${Ye() ?? ""}`);
          }), _(De, rt);
        });
        var fe = v(ye, 2), pe = v(f(fe), 4), qe = f(pe), Z = v(qe, 2), we = v(Z, 2), ce = f(we), me = v(pe, 2);
        I(() => {
          C(ie, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), C(se, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), et = Xe(K, 1, "row toggle svelte-1hh0fwb", null, et, { moved: e(i).blurEdge !== ts.blurEdge }), rh(X, e(i).blurEdge), C(ce, e(u) ? "Copied" : "Copy"), hr(me, e(b));
        }), V("click", $, E), V("change", X, (De) => p({ blurEdge: De.currentTarget.checked })), V("click", qe, () => y(gr)), V("click", Z, () => y(ts)), V("click", we, R);
      }
      _(N, H);
    };
    W(A, (N) => {
      e(c) && N(U);
    });
  }
  I(() => {
    T = Xe(L, 1, "tuner svelte-1hh0fwb", null, T, { folded: !e(c) }), ve(j, "title", e(c) ? "Fold away" : "Open"), C(D, e(c) ? "–" : "+");
  }), _d("innerWidth", (N) => m(g, N, !0)), V("click", j, () => m(c, !e(c))), _(n, L), Dt();
}
Bt(["click", "input", "change"]);
function Ul(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function Fy(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function By(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var Hy = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), qy = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), Uy = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), Wy = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), Yy = /* @__PURE__ */ M("<h2> </h2>"), Ky = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Gy = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Xy = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Vy = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), Jy = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Zy = /* @__PURE__ */ M("<!> <!> <!>", 1), Qy = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), $y = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), e2 = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), t2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), n2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), a2 = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), r2 = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), s2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), o2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), l2 = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), i2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), c2 = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), u2 = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function d2(n, t) {
  It(t, !0);
  const a = location.pathname === "/tune", r = new i1("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ q(() => r.current ? q0 : Xm);
  let o = /* @__PURE__ */ J("grid"), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ J(qt([])), u = /* @__PURE__ */ J(null), d = /* @__PURE__ */ J(null), g = /* @__PURE__ */ J(qt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ J(null), w = /* @__PURE__ */ J(null), k = /* @__PURE__ */ J(null), b = /* @__PURE__ */ J(null), p = /* @__PURE__ */ J(null), y = /* @__PURE__ */ J(!1), S = /* @__PURE__ */ J(!1), E = /* @__PURE__ */ J(!1), R = /* @__PURE__ */ J(!1), L = /* @__PURE__ */ J(qt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ J(null), z = /* @__PURE__ */ J(null), j = /* @__PURE__ */ J(null), D = /* @__PURE__ */ J(0);
  function A() {
    const O = new URLSearchParams(location.search).get("person");
    return !O || !/^[1-9][0-9]*$/.test(O) ? {} : (history.replaceState(null, "", location.pathname), { person: [O] });
  }
  let U = /* @__PURE__ */ J(null), N = /* @__PURE__ */ J(qt(A())), H = /* @__PURE__ */ J("newest");
  const F = /* @__PURE__ */ q(() => e(H) === "newest" || e(H) === "oldest");
  let te = /* @__PURE__ */ J(qt(
    P1()
    // how much each style counts in Best photos, remembered too
  ));
  const ie = /* @__PURE__ */ q(() => e(U)?.mix?.sorts.includes(e(H)) ? e(U).mix.groups : null);
  let $ = /* @__PURE__ */ J(qt(
    zg()
    // "above" their days, "beside" them, or "off"
  )), se = /* @__PURE__ */ J(qt(ny())), ge = /* @__PURE__ */ J(qt(
    mm()
    // how large the photographs are drawn, remembered too
  )), G = /* @__PURE__ */ J(null), K = /* @__PURE__ */ J(null), ee = /* @__PURE__ */ J(null), X = /* @__PURE__ */ J(null), be = /* @__PURE__ */ J(qt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ye = /* @__PURE__ */ q(() => e(ee) ? e(X) : e(K)), ue = /* @__PURE__ */ q(() => e(ee) ? e(be) : e(L)), fe = /* @__PURE__ */ q(() => e(o) === "grid" && !e(ee) && e(L).total === null ? e(z) : null);
  let pe = /* @__PURE__ */ J(null), qe = /* @__PURE__ */ J(!1), Z = /* @__PURE__ */ J(qt([])), we = /* @__PURE__ */ J(null), ce = null;
  const me = /* @__PURE__ */ q(() => Pc[e(l)]), Je = /* @__PURE__ */ q(() => e(me).table !== !1), et = /* @__PURE__ */ q(() => e(Je) || e(me).tree === !0), De = /* @__PURE__ */ q(() => e(me).sheet !== !1 && (e(d) !== null || !e(et))), Oe = /* @__PURE__ */ q(() => ({
    sort: e(H),
    ...e(ie) && { mix: Cc(Lc(e(te), e(ie))) },
    ...Object.fromEntries(Object.entries(e(N)).filter(([, O]) => O.length > 0))
  })), Ze = /* @__PURE__ */ q(() => ({ ...e(Oe), ...ql(e(se)) })), Te = /* @__PURE__ */ q(() => e(N).kind?.length ? { kind: e(N).kind } : {}), Ye = /* @__PURE__ */ q(() => ({ sort: "oldest", day: e(ee)?.day, ...e(Te) })), rt = /* @__PURE__ */ q(() => ({ ...e(Ye), ...ql(e(se)) })), bt = /* @__PURE__ */ q(() => e(se).on ? "deck" : "plain"), Ie = /* @__PURE__ */ q(() => e(Z).map((O) => O.key)), Qe = /* @__PURE__ */ q(() => C_(e(Z))), he = /* @__PURE__ */ q(() => df(e(se)));
  zt(() => {
    e(he), wn(() => {
      m(Z, [], !0), e(
        j
        // it would bring back stacks that are gone
      )?.undo && m(j, null);
    });
  }), zt(() => {
    e(Ze), wn(() => {
      m(we, null);
    });
  });
  const xe = (O) => e(o) === "grid" ? `grid:${JSON.stringify(O)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Re = /* @__PURE__ */ q(() => xe(e(Oe))), Ue = /* @__PURE__ */ q(() => xe(e(Ze))), nt = /* @__PURE__ */ q(() => e(me).rule === !1 || e(g).size === 0 ? [] : e(c).filter((O) => e(g).has(O.key)).map((O) => e(me).toRule(O, e(i))).filter((O) => O && Nd(e(w)?.rules ?? [], O) !== "exclude")), wt = /* @__PURE__ */ q(() => (e(w)?.rules ?? []).filter((O) => O.decision === "exclude" && O.term?.column === "dir_under").map((O) => String(O.term.value).replace(/[\\/]+$/, "").toLowerCase())), Et = Kh();
  function le(O, de = null) {
    const { text: Pe, again: dt, soon: Nt } = lw(O, mn);
    if (mn && de && dt && e(o) === "grid" && !e(ee) && e(L).total === null) {
      const nn = String(O).includes("/api/") ? "Your photos did not load" : Pe;
      m(
        z,
        {
          text: nn,
          soon: Nt,
          retries: new Set(e(z)?.retries).add(de)
        },
        !0
      );
      return;
    }
    const ln = new Set(e(T)?.retries);
    de && dt && ln.add(de), m(T, { text: Pe, retries: ln }, !0);
  }
  function ne() {
    const { retries: O } = e(T);
    m(T, null);
    for (const de of O) de();
  }
  function Ae() {
    for (const O of e(z).retries) O();
  }
  zt(() => {
    if (!e(fe)?.soon) return;
    const O = setInterval(() => document.hidden || Ae(), 2e4);
    return () => clearInterval(O);
  });
  async function je(O, de = null) {
    try {
      return e(T)?.retries.size || m(T, null), await O();
    } catch (Pe) {
      return le(Pe, de), null;
    }
  }
  function it(O, { undo: de = null } = {}) {
    m(j, { text: O, undo: de }, !0);
  }
  const yt = () => e(ye)?.refresh();
  async function Be(O) {
    const de = await O;
    return e(T)?.retries.has(yt) && m(T, null), de;
  }
  function Le({ error: O, ...de }) {
    return O && le(O, yt), de;
  }
  const ct = Ed(
    () => {
      m(S, !0), je(async () => {
        const O = e(d), de = O?.at === "end" || O?.at === void 0 ? void 0 : 0, { stale: Pe, value: dt } = await Et(() => Yt.counts(O, de));
        Pe || (m(w, dt, !0), m(k, O, !0));
      }).finally(() => {
        m(S, !1);
      });
    },
    220
  );
  async function ht() {
    m(b, "loading");
    const O = await je(() => Yt.files());
    m(b, O, !0), m(y, !1), m(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function kt(O = !1) {
    if (e(o) !== "triage" || !e(Je)) {
      m(c, [], !0);
      return;
    }
    m(R, !0);
    const de = e(me).name === "source_folder" && e(i) ? { root: e(i) } : {};
    O && (de.live = "1");
    const Pe = await je(() => Yt.screen(e(me).name, de));
    m(c, Pe?.rows ?? [], !0), m(R, !1);
  }
  let gt = !1;
  zt(() => {
    e(l), e(o), wn(() => {
      m(u, null), m(d, null), m(i, null), pt(), e(o) === "triage" && (kt(), ct.now(), gt || (gt = !0, ht()));
    });
  }), zt(() => {
    e(i), wn(() => {
      e(o) === "triage" && (pt(), kt());
    });
  });
  async function Q() {
    await je(
      async () => {
        m(U, await Yt.facets(), !0);
      },
      Q
    );
  }
  bn(Q), zt(() => {
    if (!e(U)) return;
    const O = e(U).stacking?.levels ?? [];
    wn(() => {
      const de = ay(e(se), O);
      de !== e(se) && m(se, wu(de), !0);
    });
  });
  function ke(O, de) {
    m(N, { ...e(N), [O]: de }, !0);
  }
  function He(O) {
    if (e(me).sheet !== !1) {
      if (e(me).drill && !e(i)) {
        m(u, O.key, !0), m(
          d,
          {
            ...e(me).toRule(O, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), m(i, O.key, !0), ct();
        return;
      }
      m(u, O.key, !0), m(
        d,
        {
          ...e(me).toRule(O, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ct();
    }
  }
  function tt(O, de, Pe) {
    const dt = new Set(e(g)), Nt = !dt.has(O.key), ln = Pe && e(h) !== null ? e(c).findIndex((on) => on.key === e(h)) : -1, [nn, an] = ln < 0 ? [de, de] : ln < de ? [ln, de] : [de, ln];
    for (let on = nn; on <= an; on++)
      Nt ? dt.add(e(c)[on].key) : dt.delete(e(c)[on].key);
    m(g, dt, !0), m(h, O.key, !0);
  }
  function pt() {
    m(g, /* @__PURE__ */ new Set(), !0), m(h, null);
  }
  function mt(O) {
    m(d, O, !0), m(
      u,
      null
      // it no longer corresponds to a row
    ), ct();
  }
  function ut(O = !1) {
    m(d, null), m(u, null), O && m(i, null), ct.now();
  }
  async function At() {
    m(
      y,
      !0
      // the distinct-content number now says so on its face
    ), Mi(D), await kt(), ct.now();
  }
  async function Ce() {
    if (!e(d)) return;
    m(E, !0);
    const O = e(d).at === "end" ? void 0 : 0, de = await je(() => Yt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      },
      O
    ));
    m(E, !1), de && (m(d, null), m(u, null), await At());
  }
  async function vt() {
    const O = e(nt);
    if (!O.length) {
      pt();
      return;
    }
    m(E, !0);
    for (const de of O)
      if (!await je(() => Yt.addRule({
        column: de.column,
        op: de.op,
        value: de.value,
        decision: "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      }))) break;
    m(E, !1), pt(), m(d, null), m(u, null), await At();
  }
  async function jt(O) {
    if (!O || Hi(e(wt), O)) return;
    m(E, !0);
    const de = await je(() => Yt.addRule({
      column: "dir_under",
      op: "=",
      value: O,
      decision: "exclude",
      note: `screen ${e(me).id} ${e(me).title}`
    }));
    m(E, !1), de && await At();
  }
  const Pt = (O) => jt(Cd(O.p ?? "")), xt = (O) => jt(O.key);
  async function Xt(O) {
    m(E, !0), await je(() => Yt.deleteRule(O.id)), m(E, !1), await At();
  }
  async function Se(O, de) {
    m(E, !0), await je(() => Yt.moveRule(O.id, de)), m(E, !1), await At();
  }
  async function Ee() {
    await je(async () => {
      m(U, await Yt.facets(), !0);
    });
  }
  async function Ne(O, de) {
    const Pe = await je(() => Yt.override(O.s, de));
    return Pe ? (m(y, !0), ct(), Pe.decision) : O.o ?? null;
  }
  let Ve = /* @__PURE__ */ J(null);
  const $e = 15e3;
  let st = !1;
  const lt = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Ht = mn && aw() && (lt || navigator.serviceWorker.controller) ? rw({
    onState: (O) => m(Ve, O, !0),
    onSaid: Tt,
    views: Ut
  }) : null;
  function Ut() {
    const O = ql(e(se)), de = (Pe) => ({
      sort: Pe,
      ...e(U)?.mix?.sorts.includes(Pe) && { mix: Cc(Lc(e(te), e(U).mix.groups)) }
    });
    return [
      () => ri("/api/facets"),
      ...[
        { ...de("newest"), ...O },
        { ...de("oldest"), ...O },
        { ...de("best"), ...O },
        ...e(se).on ? [de("newest")] : []
      ].map((Pe) => (dt) => ri("/api/photos", hn(Pe, dt)))
    ];
  }
  function Tt({ signedOut: O, released: de, changed: Pe }) {
    O ? location.replace("/login") : de && performance.now() < $e && !e(G) && !e(pe) && !e(qe) && !e(ee) && !window.scrollY ? location.reload() : Pe && (st = !0, Ot());
  }
  async function Ot() {
    !st || e(G) || (st = !1, e(ee) && e(K)?.refresh(), e(ye)?.refresh(), m(U, await Yt.facets().catch(() => null) ?? e(U), !0));
  }
  zt(() => {
    e(G) || wn(Ot);
  });
  let Mt = !1;
  zt(() => {
    Mt || !Ht || !e(U) || e(L).total === null || (Mt = !0, Ht.start(lt).catch(() => {
    }));
  });
  async function Rt() {
    const O = !!Ht?.halt();
    await je(() => Yt.signOut(O)) === null && Ht?.resume();
  }
  const hn = (O, de) => ({ limit: de ? 1e3 : 200, ...O, ...de || {} });
  async function zn(O) {
    if (e(o) !== "grid") return Yt.page(e(d), O);
    const de = e(Ue), Pe = await Be(Yt.photos(hn(e(Ze), O)));
    return e(Z).length && de === e(Ue) && m(Z, O_(e(Z), Pe.photos.map(ys)), !0), Pe;
  }
  const kn = (O) => O.m ?? [{ id: O.id, s: O.s, w: O.w, h: O.h }];
  function Nn(O, de, Pe, dt = !1) {
    if (e(o) === "grid") {
      if (e(qe) && !e(ee)) {
        if (dt && e(we) !== null) {
          const Nt = e(K)?.itemsBetween(e(we), Pe) ?? [];
          m(Z, Dl(e(Z), Nt.map(ys), !Wt(O)), !0);
        } else
          m(Z, Xc(e(Z), ys(O)), !0);
        m(we, Pe, !0);
        return;
      }
      vn(O, de, Pe);
      return;
    }
    je(() => Yt.revealOrigin(O.id));
  }
  function vn(O, de, Pe) {
    m(
      G,
      {
        name: O.k ?? null,
        frames: kn(O),
        cover: O.id,
        origin: de && Vb(de),
        prints: de ? Jb(de) : /* @__PURE__ */ new Map(),
        at: Pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Wt = (O) => e(Z).some((de) => de.key === sl(O));
  function cn(O, de) {
    ce = {
      from: e(Z),
      adding: O === null || !Wt(O)
    }, de !== null && m(we, de, !0);
  }
  function Sa(O) {
    m(Z, Dl(ce.from, O.map(ys), ce.adding), !0);
  }
  function un() {
    ce = null;
  }
  function $t() {
    m(Z, [], !0), m(we, null);
  }
  function en() {
    const O = e(Z);
    $t(), !(O.length < 2) && it("Selection cleared", {
      undo: () => {
        m(qe, !0), m(Z, O, !0);
      }
    });
  }
  function aa(O, de) {
    m(qe, !0), m(Z, Xc(e(Z), ys(O)), !0), m(we, de, !0);
  }
  async function ra(O, de = !1) {
    const Pe = e(Ue), { from: dt, items: Nt } = await e(K)?.dayAround(O) ?? { from: O, items: [] };
    !Nt.length || Pe !== e(Ue) || (m(qe, !0), m(Z, Dl(e(Z), Nt.map(ys), de || !Nt.every(Wt)), !0), m(we, dt, !0));
  }
  function yn(O, de) {
    e(qe) ? ra(de) : O && St({ day: O }, de);
  }
  const ua = /* @__PURE__ */ q(() => e(G) !== null && Ul(e(G).at, -1, e(ue).count, e(ue).exhausted) !== null), ar = /* @__PURE__ */ q(() => e(G) !== null && Ul(e(G).at, 1, e(ue).count, e(ue).exhausted) !== null), Xn = 120;
  let Fe = !1, wa = 0;
  async function jr(O, de = !1) {
    const Pe = performance.now();
    if (!e(G) || Fe || de && Pe - wa < Xn) return;
    const dt = Ul(e(G).at, O, e(ue).count, e(ue).exhausted);
    if (dt !== null) {
      wa = Pe, Fe = !0;
      try {
        const Nt = await e(ye)?.walkTo(dt);
        if (!Nt || !e(G)) return;
        vn(Nt.item, Nt.tile, dt), e(G).still = !0;
      } finally {
        Fe = !1;
      }
    }
  }
  zt(() => {
    const O = e(G)?.at;
    if (O === void 0 || mn && !e(G).still) return;
    const de = setTimeout(
      () => {
        for (const Pe of [O + 1, O - 1]) {
          const dt = Pe >= 0 && Pe < e(ue).count ? e(ye)?.tileAt(Pe)?.item : null;
          dt && !(mn && dt.m) && (new Image().src = Qo(dt.s));
        }
      },
      200
    );
    return () => clearTimeout(de);
  });
  async function Fr() {
    const O = e(G)?.at ?? null;
    m(G, null), await Nr(), O !== null && e(ye)?.focusTile(O);
  }
  function kr(O) {
    je(() => Yt.revealPhoto(O.id));
  }
  let da = /* @__PURE__ */ J(!1);
  const Br = (O) => Sr(() => Yt.fixStack(O));
  async function Sr(O) {
    if (e(da)) return !1;
    m(da, !0);
    try {
      return await je(async () => (await O(), !0)) ? (e(
        ee
        // hidden, so it waits until it is shown
      ) && e(K)?.refresh(), await e(ye)?.refresh(), !0) : !1;
    } finally {
      m(da, !1);
    }
  }
  async function rr(O, de) {
    const { frames: Pe, cover: dt, taken: Nt } = e(G), ln = O === "cover" ? Sw(Pe, de) : O === "remove" ? Mw(de) : Ew(Pe, Nt);
    if (!await Br(ln)) return;
    it(O === "reset" && Pe.length === 1 ? "Put back in its stack" : Hr[O]);
    const nn = O === "remove" ? Pe.filter((on) => on.id !== de.id) : Pe, an = O === "cover" ? de : nn.find((on) => on.id === dt) ?? nn[0];
    await ms(an) && (e(G).taken = O === "remove" ? [...Nt, de.s] : O === "reset" ? [] : Nt);
  }
  async function ms(O) {
    if (!e(G)) return !1;
    const de = O ? await e(ye)?.indexOf(O.id) ?? -1 : -1;
    if (!e(G)) return !1;
    if (de < 0)
      return m(G, null), !1;
    const { item: Pe, tile: dt } = e(ye).tileAt(de);
    return vn(Pe, dt, de), e(G).still = !0, !0;
  }
  const Hr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, qr = "out", sr = /* @__PURE__ */ q(() => e(N).kind?.includes(qr) ?? !1);
  async function Ur(O, de) {
    if (!await Sr(() => Yt.takeOut(O, de))) return !1;
    it(`${ft(O.length)} ${O.length === 1 ? "photo" : "photos"} ${de ? "taken out" : "put back"}`, { undo: () => Ur(O, !de) }), await Q();
    const Pe = e(U)?.dimensions.find((dt) => dt.name === "kind")?.options ?? [];
    return e(sr) && !Pe.some((dt) => dt.value === qr) && ke("kind", []), !0;
  }
  async function Ks() {
    await Ur(e(Z).flatMap((O) => O.shas), !e(sr)) && $t();
  }
  async function Wr(O) {
    const { frames: de, cover: Pe } = e(G);
    if (!await Ur([O.s], !e(sr))) return;
    const dt = de.filter((Nt) => Nt.id !== O.id);
    await ms(dt.find((Nt) => Nt.id === Pe) ?? dt[0]);
  }
  let Wa = /* @__PURE__ */ J([]), Ma = !1;
  const Yr = /* @__PURE__ */ q(() => Fy(e(Z).length ? e(Wa) : [], e(N)));
  zt(() => {
    e(Z), (!mn || ls) && wn(fa);
  });
  async function fa() {
    if (Ma) return;
    Ma = !0;
    let O = null;
    try {
      for (; O !== e(Z); )
        O = e(Z), m(Wa, O.length ? (await Yt.whoIn(O.flatMap((de) => de.shas))).people : []);
    } catch {
      m(Wa, []);
    } finally {
      Ma = !1;
    }
  }
  async function Mr({ id: O, name: de }) {
    const Pe = e(Z).flatMap((nn) => nn.shas);
    let dt;
    if (!await Sr(async () => dt = await Yt.notIn(O, Pe))) return;
    $t(), it(`${de} taken off ${ft(dt.photos)} ${dt.photos === 1 ? "photo" : "photos"}`, { undo: () => Kr(O, de, Pe, dt) }), await Q();
    const Nt = e(U)?.dimensions.find((nn) => nn.name === "person")?.options ?? [], ln = By(e(N), Nt.map((nn) => nn.value));
    ln && ke("person", ln);
  }
  async function Kr(O, de, Pe, dt) {
    await Sr(() => Yt.undoNotIn(dt.undo)) && (it(`${de} put back`), await je(async () => {
      let Nt = !1;
      for (; ; ) {
        const { people: ln, matching: nn } = await Yt.whoIn(Pe);
        if (!nn || ln.find((an) => an.id === O)?.photos >= dt.photos) break;
        Nt = !0, await new Promise((an) => setTimeout(an, 1e3));
      }
      Nt && await e(ye)?.refresh();
    }), await Q());
  }
  async function Gr() {
    const [O] = e(Z)[0].ids, { photos: de } = e(Qe);
    if (!await Br(kw(e(Z)))) return;
    $t(), it(`Stacked ${ft(de)} photos`);
    const Pe = await e(K)?.indexOf(O) ?? -1;
    Pe >= 0 && e(K).flash(Pe);
  }
  function tn(O, de, Pe, dt, Nt) {
    m(pe, { item: O, tile: de, at: Pe, x: dt, y: Nt }, !0);
  }
  function Ia() {
    const O = e(pe)?.at ?? null;
    m(pe, null), O !== null && e(ye)?.focusTile(O);
  }
  function Qn({ item: O, tile: de, at: Pe }) {
    return [
      {
        label: O.m?.length > 1 ? "Open stack" : "Open",
        run: () => vn(O, de, Pe)
      },
      ...e(ee) ? [] : [
        {
          label: "Same day",
          run: () => St({ photo: O.id }, Pe)
        }
      ],
      ...mn ? [] : [{ label: "Show in folder", run: () => kr(O) }],
      ...e(ee) ? [] : [
        {
          label: Wt(O) ? "Deselect" : "Select",
          run: () => aa(O, Pe)
        }
      ],
      ...e(qe) && !e(ee) && e(F) && e($) !== "off" ? [{ label: "Select whole day", run: () => ra(Pe, !0) }] : []
    ];
  }
  const Ya = (O) => Yt.day({ photo: O, ...e(Te) }).catch(() => null), ae = (O) => location.pathname + (O ? `?day=${O}` : "");
  async function ze(O, de) {
    const Pe = await je(() => Yt.day({ ...O, ...e(Te) }), de);
    return Pe && !Pe.day && it("That photo has no date, so it is not in any day"), Pe?.day ? Pe : null;
  }
  let We = null;
  async function St(O, de) {
    const Pe = await ze(O, () => St(O, de));
    if (!Pe || e(ee)) return;
    const dt = O.photo ?? null;
    m(G, null), We = de, e(
      K
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: dt, entered: !0 }, "", ae(Pe.day)), m(ee, { ...Pe, photo: dt }, !0);
  }
  async function Ft(O) {
    const de = await ze({ day: O }, () => Ft(O));
    !de || !e(ee) || (history.replaceState({ ...history.state, photo: null }, "", ae(de.day)), m(ee, { ...de, photo: null }, !0));
  }
  function Vt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ae(null)), dn();
  }
  async function dn() {
    m(G, null), m(pe, null), e(ee) && (m(ee, null), await Nr(), We !== null && e(K)?.flash(We), We = null);
  }
  async function Fn() {
    const O = new URLSearchParams(location.search).get("day"), de = O ? await ze({ day: O }, Fn) : null;
    if (!de) {
      dn();
      return;
    }
    m(G, null), m(pe, null), m(ee, { ...de, photo: history.state?.photo ?? null }, !0);
  }
  bn(Fn), zt(() => {
    const O = e(ee)?.photo, de = e(X);
    !O || !de || wn(async () => {
      const Pe = await de.indexOf(O);
      Pe < 0 || e(ee)?.photo !== O || (await de.walkTo(Pe), de.flash(Pe));
    });
  });
  const or = (O) => Be(Yt.photos({ limit: 500, ...e(rt), ...O || {} }));
  async function Xr() {
    const { photos: O } = e(Qe);
    try {
      await navigator.clipboard.writeText(I_(
        {
          stacking: e(se),
          sort: e(H),
          filters: e(N)
        },
        e(Z)
      )), it(`Copied the ${O === 1 ? "id" : "ids"} of ${ft(O)} ${O === 1 ? "photo" : "photos"}`);
    } catch {
      m(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function va(O) {
    O.key !== "Escape" || e(o) !== "grid" || e(G) || e(pe) || document.querySelector(".popover") || (e(ee) ? Vt() : e(Z).length ? en() : m(qe, !1));
  }
  zt(() => {
    document.title = e(ee) ? `${mr(e(ee).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var gn = u2();
  Lt("popstate", _n, Fn), Lt("keydown", _n, va, !0);
  var Sn = Ge(gn);
  {
    var Bn = (O) => {
      var de = Uy(), Pe = f(de);
      {
        var dt = (nn) => {
          var an = Hy();
          _(nn, an);
        }, Nt = (nn) => {
          var an = qy(), on = Ge(an), $n = f(on), pn = v(on, 2);
          I(() => C($n, e(fe).text)), V("click", pn, Ae), _(nn, an);
        };
        W(Pe, (nn) => {
          e(fe).soon ? nn(dt) : nn(Nt, -1);
        });
      }
      var ln = v(Pe, 2);
      V("click", ln, Rt), _(O, de);
    }, lr = (O) => {
      var de = ta(), Pe = Ge(de);
      {
        let dt = /* @__PURE__ */ q(() => e(F) ? e($) : null), Nt = /* @__PURE__ */ q(() => !mn && e(se).on && e(Z).length > 1 ? Gr : null), ln = /* @__PURE__ */ q(() => ls ? Ks : null), nn = /* @__PURE__ */ q(() => mn ? Rt : null), an = /* @__PURE__ */ q(() => ls ? () => location.assign("/people") : null);
        Kv(Pe, () => e(s), (on, $n) => {
          $n(on, {
            get facets() {
              return e(U);
            },
            get filters() {
              return e(N);
            },
            get sort() {
              return e(H);
            },
            get dates() {
              return e(dt);
            },
            get stacking() {
              return e(se);
            },
            get total() {
              return e(ue).total;
            },
            get tiles() {
              return e(ue).tiles;
            },
            get stacked() {
              return e(ue).stacked;
            },
            get loading() {
              return e(ue).loading;
            },
            get day() {
              return e(ee);
            },
            onday: Ft,
            onleaveday: Vt,
            get selecting() {
              return e(qe);
            },
            get selectedTally() {
              return e(Qe);
            },
            onfilter: ke,
            onsort: (pn) => m(H, pn, !0),
            get mixes() {
              return e(ie);
            },
            get mix() {
              return e(te);
            },
            onmix: (pn) => m(te, z1(pn), !0),
            ondates: (pn) => m($, Og(pn), !0),
            onstack: (pn) => m(se, wu(pn), !0),
            get size() {
              return e(ge);
            },
            onzoom: (pn) => m(ge, wm(pn), !0),
            onclear: () => m(N, {}, !0),
            onselecting: (pn) => {
              m(qe, pn, !0), pn || en();
            },
            oncopy: Xr,
            get onstackthese() {
              return e(Nt);
            },
            get ontakeout() {
              return e(ln);
            },
            get seeingOut() {
              return e(sr);
            },
            get who() {
              return e(Yr);
            },
            onnot: Mr,
            get fixing() {
              return e(da);
            },
            ondeselect: en,
            ontriage: () => m(o, "triage"),
            get onsignout() {
              return e(nn);
            },
            get onpeople() {
              return e(an);
            },
            get keeping() {
              return e(Ve);
            },
            onkeep: (pn) => Ht.keep(pn),
            onlookkeep: () => Ht.look(),
            onallow: () => Ht.allow()
          });
        });
      }
      _(O, de);
    };
    W(Sn, (O) => {
      e(fe) ? O(Bn) : e(o) === "grid" && O(lr, 1);
    });
  }
  var Vr = v(Sn, 2);
  {
    var Gs = (O) => {
      jy(O, {});
    };
    W(Vr, (O) => {
      a && O(Gs);
    });
  }
  var Er = v(Vr, 2);
  let Ea;
  var x = f(Er);
  {
    var P = (O) => {
      var de = Qy(), Pe = f(de), dt = v(Pe, 4);
      _t(dt, 21, () => Pc, Fa, (Mn, qn, Ga) => {
        var xn = Wy();
        let ha;
        var Da = f(xn), ir = f(Da), Un = v(Da, 1, !0);
        I(() => {
          ha = Xe(xn, 1, "nav svelte-1n46o8q", null, ha, { on: Ga === e(l) }), ve(xn, "aria-current", Ga === e(l) ? "page" : void 0), C(ir, e(qn).id), C(Un, e(qn).title);
        }), V("click", xn, () => m(l, Ga, !0)), _(Mn, xn);
      });
      var Nt = v(dt, 2);
      {
        var ln = (Mn) => {
          var qn = Yy(), Ga = f(qn);
          I(() => C(Ga, e(me).picker)), _(Mn, qn);
        };
        W(Nt, (Mn) => {
          e(me).picker && Mn(ln);
        });
      }
      var nn = v(Nt, 2);
      {
        var an = (Mn) => {
          var qn = Zy(), Ga = Ge(qn);
          {
            var xn = (Un) => {
              var sa = Vy(), oa = f(sa);
              {
                var ja = (Va) => {
                  var Ja = Ky(), la = Ge(Ja), Za = /* @__PURE__ */ q(() => ut.bind(null, !0)), Js = v(la, 2), Zs = f(Js);
                  I(() => C(Zs, `in ${e(i) ?? ""}`)), V("click", la, function(...Qs) {
                    e(Za)?.apply(this, Qs);
                  }), _(Va, Ja);
                }, Xa = (Va) => {
                  var Ja = Xy(), la = Ge(Ja), Za = f(la), Js = v(la, 2);
                  {
                    var Zs = (Qs) => {
                      var wf = Gy();
                      _(Qs, wf);
                    };
                    W(Js, (Qs) => {
                      e(c)[0]?.scope === "whole inventory" && Qs(Zs);
                    });
                  }
                  I(() => C(Za, e(me).relive)), V("click", la, () => kt(!0)), _(Va, Ja);
                };
                W(oa, (Va) => {
                  e(me).drill && e(i) ? Va(ja) : Va(Xa, -1);
                });
              }
              _(Un, sa);
            };
            W(Ga, (Un) => {
              (e(me).drill && e(i) || e(me).relive) && Un(xn);
            });
          }
          var ha = v(Ga, 2);
          {
            var Da = (Un) => {
              var sa = Jy();
              _(Un, sa);
            };
            W(ha, (Un) => {
              e(R) && Un(Da);
            });
          }
          var ir = v(ha, 2);
          {
            let Un = /* @__PURE__ */ q(() => e(w)?.rules ?? []);
            vy(ir, {
              get rows() {
                return e(c);
              },
              get screen() {
                return e(me);
              },
              get root() {
                return e(i);
              },
              get checked() {
                return e(g);
              },
              get rules() {
                return e(Un);
              },
              get picked() {
                return e(u);
              },
              onpick: He,
              oncheck: tt
            });
          }
          _(Mn, qn);
        };
        W(nn, (Mn) => {
          e(Je) && Mn(an);
        });
      }
      var on = v(nn, 2);
      {
        var $n = (Mn) => {
          Ry(Mn, {
            get root() {
              return Bs;
            },
            get version() {
              return e(D);
            },
            get excludedDirs() {
              return e(wt);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(E);
            },
            onload: (qn) => je(() => Yt.tree(qn)),
            onpick: He,
            onexclude: xt
          });
        };
        W(on, (Mn) => {
          e(me).tree && Mn($n);
        });
      }
      var pn = v(on, 2);
      {
        let Mn = /* @__PURE__ */ q(() => e(w)?.rules ?? []), qn = /* @__PURE__ */ q(() => e(w)?.unmatched ?? null);
        z_(pn, {
          get rules() {
            return e(Mn);
          },
          get unmatched() {
            return e(qn);
          },
          get busy() {
            return e(E);
          },
          ondelete: Xt,
          onmove: Se
        });
      }
      var Ka = v(pn, 2);
      x_(Ka, { oncomplete: Ee }), V("click", Pe, () => m(o, "grid")), _(O, de);
    };
    W(x, (O) => {
      e(o) === "triage" && O(P);
    });
  }
  var B = v(x, 2), Y = f(B);
  {
    var oe = (O) => {
      var de = r2(), Pe = Ge(de), dt = f(Pe), Nt = v(Pe, 2), ln = f(Nt), nn = v(Nt, 2);
      v1(nn, {
        get counts() {
          return e(w);
        },
        get files() {
          return e(b);
        },
        get filesAt() {
          return e(p);
        },
        get stale() {
          return e(y);
        },
        get busy() {
          return e(S);
        },
        onfiles: ht
      });
      var an = v(nn, 2);
      {
        var on = (xn) => {
          d_(xn, {});
        };
        W(an, (xn) => {
          e(me).name === "dimensions" && xn(on);
        });
      }
      var $n = v(an, 2);
      {
        var pn = (xn) => {
          var ha = $y(), Da = f(ha), ir = f(Da), Un = v(Da, 2), sa = f(Un);
          {
            var oa = (la) => {
              var Za = fn("Already excluded.");
              _(la, Za);
            }, ja = (la) => {
              var Za = fn();
              I(
                (Js, Zs) => C(Za, `Saves ${Js ?? ""} exclude ${e(nt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Zs ?? ""}`),
                [
                  () => ft(e(nt).length),
                  () => e(nt).length < e(g).size ? ` ${ft(e(g).size - e(nt).length)} already excluded.` : ""
                ]
              ), _(la, Za);
            };
            W(sa, (la) => {
              e(nt).length ? la(ja, -1) : la(oa);
            });
          }
          var Xa = v(Un, 2), Va = f(Xa), Ja = v(Xa, 2);
          I(
            (la, Za) => {
              C(ir, `${la ?? ""} ticked`), Xa.disabled = e(E) || !e(nt).length, C(Va, Za), Ja.disabled = e(E);
            },
            [
              () => ft(e(g).size),
              () => e(E) ? "Saving…" : `Exclude ${ft(e(nt).length)}`
            ]
          ), V("click", Xa, vt), V("click", Ja, pt), _(xn, ha);
        };
        W($n, (xn) => {
          e(g).size && xn(pn);
        });
      }
      var Ka = v($n, 2);
      {
        let xn = /* @__PURE__ */ q(() => e(k) === e(d) ? e(w) : null);
        E_(Ka, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(me);
          },
          get saving() {
            return e(E);
          },
          get counts() {
            return e(xn);
          },
          get busy() {
            return e(S);
          },
          onedit: mt,
          onconfirm: Ce,
          onclear: ut
        });
      }
      var Mn = v(Ka, 2);
      {
        var qn = (xn) => {
          var ha = e2(), Da = f(ha), ir = f(Da);
          {
            var Un = (oa) => {
              var ja = fn("No kept files match.");
              _(oa, ja);
            }, sa = (oa) => {
              var ja = fn();
              I((Xa) => C(ja, `${Xa ?? ""} files${e(L).loading ? " · loading…" : ""}`), [() => ft(e(L).total ?? e(L).count)]), _(oa, ja);
            };
            W(ir, (oa) => {
              e(L).exhausted && !e(L).count ? oa(Un) : oa(sa, -1);
            });
          }
          _(xn, ha);
        }, Ga = (xn) => {
          var ha = a2(), Da = f(ha);
          {
            var ir = (sa) => {
              var oa = t2();
              _(sa, oa);
            }, Un = (sa) => {
              var oa = n2(), ja = Ge(oa), Xa = f(ja), Va = v(ja, 2), Ja = f(Va);
              I(() => {
                C(Xa, `${e(me).prompt ?? ""} on the left`), C(Ja, `Its files appear here${e(me).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), _(sa, oa);
            };
            W(Da, (sa) => {
              e(me).sheet === !1 ? sa(ir) : sa(Un, -1);
            });
          }
          _(xn, ha);
        };
        W(Mn, (xn) => {
          e(De) ? xn(qn) : xn(Ga, -1);
        });
      }
      I(() => {
        C(dt, e(me).title), C(ln, e(me).blurb);
      }), _(O, de);
    };
    W(Y, (O) => {
      e(o) === "triage" && O(oe);
    });
  }
  var _e = v(Y, 2);
  {
    var Me = (O) => {
      var de = ta(), Pe = Ge(de);
      po(Pe, () => e(o), (dt) => {
        {
          let Nt = /* @__PURE__ */ q(() => e(o) === "grid" ? e(he) : ""), ln = /* @__PURE__ */ q(() => e(o) === "grid" ? null : e(w)?.page_paths ?? null), nn = /* @__PURE__ */ q(() => e(o) === "triage"), an = /* @__PURE__ */ q(() => e(o) === "grid" && e(qe)), on = /* @__PURE__ */ q(() => e(o) === "grid" ? e(bt) : "plain"), $n = /* @__PURE__ */ q(() => e(o) === "grid" ? e(ge) : void 0), pn = /* @__PURE__ */ q(() => !e(ee)), Ka = /* @__PURE__ */ q(() => e(o) === "grid" && e(F) ? e(H) : null), Mn = /* @__PURE__ */ q(() => e(o) === "grid" ? tn : null);
          Gn(
            pu(dt, {
              get key() {
                return e(Re);
              },
              get grouped() {
                return e(Nt);
              },
              fetchPage: zn,
              get total() {
                return e(ln);
              },
              get triage() {
                return e(nn);
              },
              get excludedDirs() {
                return e(wt);
              },
              get selecting() {
                return e(an);
              },
              get selectedKeys() {
                return e(Ie);
              },
              get look() {
                return e(on);
              },
              get tall() {
                return e($n);
              },
              get active() {
                return e(pn);
              },
              get dated() {
                return e(Ka);
              },
              get dates() {
                return e($);
              },
              onDay: yn,
              get onMenu() {
                return e(Mn);
              },
              onActivate: Nn,
              onOverride: Ne,
              onExcludeFolder: Pt,
              onSweepStart: cn,
              onSweepMove: Sa,
              onSweepEnd: un,
              onState: (qn) => m(L, { ...e(L), ...Le(qn) }, !0)
            }),
            (qn) => m(K, qn, !0),
            () => e(K)
          );
        }
      }), _(O, de);
    };
    W(_e, (O) => {
      (e(De) || e(o) === "grid") && O(Me);
    });
  }
  var Ke = v(_e, 2);
  {
    var ot = (O) => {
      var de = c2(), Pe = f(de);
      {
        var dt = (an) => {
          var on = s2(), $n = v(Ge(on), 2);
          V("click", $n, Vt), _(an, on);
        }, Nt = (an) => {
          var on = o2(), $n = v(Ge(on), 2);
          V("click", $n, () => m(N, {}, !0)), _(an, on);
        }, ln = /* @__PURE__ */ q(() => Object.values(e(N)).some((an) => an.length)), nn = (an) => {
          var on = i2(), $n = v(Ge(on), 2);
          {
            var pn = (Ka) => {
              var Mn = l2();
              V("click", Mn, () => location.assign("/add")), _(Ka, Mn);
            };
            W($n, (Ka) => {
              mn || Ka(pn);
            });
          }
          _(an, on);
        };
        W(Pe, (an) => {
          e(ee) ? an(dt) : e(ln) ? an(Nt, 1) : an(nn, -1);
        });
      }
      _(O, de);
    };
    W(Ke, (O) => {
      e(o) === "grid" && e(ue).total === 0 && !e(ue).loading && O(ot);
    });
  }
  var at = v(Ke, 2);
  {
    var Ct = (O) => {
      {
        let de = /* @__PURE__ */ q(() => JSON.stringify(e(Ye)));
        Gn(
          pu(O, {
            get key() {
              return e(de);
            },
            get grouped() {
              return e(he);
            },
            fetchPage: or,
            get look() {
              return e(bt);
            },
            get tall() {
              return e(ge);
            },
            onMenu: tn,
            onActivate: Nn,
            onState: (Pe) => m(be, { ...e(be), ...Le(Pe) }, !0)
          }),
          (Pe) => m(X, Pe, !0),
          () => e(X)
        );
      }
    };
    W(at, (O) => {
      e(ee) && O(Ct);
    });
  }
  var rn = v(Er, 2);
  {
    var _a = (O) => {
      {
        let de = /* @__PURE__ */ q(() => mn ? null : e(G).name), Pe = /* @__PURE__ */ q(() => e(ee) ? null : (ln) => St({ photo: ln }, e(G).at)), dt = /* @__PURE__ */ q(() => mn ? null : kr), Nt = /* @__PURE__ */ q(() => ls ? Wr : null);
        o_(O, {
          get frames() {
            return e(G).frames;
          },
          get cover() {
            return e(G).cover;
          },
          get origin() {
            return e(G).origin;
          },
          get prints() {
            return e(G).prints;
          },
          get name() {
            return e(de);
          },
          get still() {
            return e(G).still;
          },
          get fixing() {
            return e(da);
          },
          onfix: rr,
          caption: Ya,
          get onsameday() {
            return e(Pe);
          },
          get back() {
            return e(ua);
          },
          get forward() {
            return e(ar);
          },
          onstep: jr,
          get onreveal() {
            return e(dt);
          },
          get ontakeout() {
            return e(Nt);
          },
          get seeingOut() {
            return e(sr);
          },
          onclose: Fr
        });
      }
    };
    W(rn, (O) => {
      e(G) && O(_a);
    });
  }
  var ba = v(rn, 2);
  {
    var sn = (O) => {
      {
        let de = /* @__PURE__ */ q(() => Qn(e(pe)));
        Fi(O, {
          get x() {
            return e(pe).x;
          },
          get y() {
            return e(pe).y;
          },
          get items() {
            return e(de);
          },
          onclose: Ia
        });
      }
    };
    W(ba, (O) => {
      e(pe) && O(sn);
    });
  }
  var Hn = v(ba, 2);
  let Xs;
  var Vs = f(Hn);
  {
    var gf = (O) => {
      {
        let de = /* @__PURE__ */ q(() => e(T)?.text), Pe = /* @__PURE__ */ q(() => e(T)?.retries.size ? { label: "Try again", run: ne } : null);
        _u(O, {
          error: !0,
          get text() {
            return e(de);
          },
          get action() {
            return e(Pe);
          },
          onclose: () => m(T, null)
        });
      }
    };
    W(Vs, (O) => {
      e(T) && O(gf);
    });
  }
  var pf = v(Vs, 2);
  {
    var mf = (O) => {
      var de = ta(), Pe = Ge(de);
      po(Pe, () => e(j), (dt) => {
        {
          let Nt = /* @__PURE__ */ q(() => e(j)?.text), ln = /* @__PURE__ */ q(() => e(j)?.undo ? { label: "Undo", run: e(j).undo } : null);
          _u(dt, {
            get text() {
              return e(Nt);
            },
            get action() {
              return e(ln);
            },
            onclose: () => m(j, null)
          });
        }
      }), _(O, de);
    };
    W(pf, (O) => {
      e(j) && O(mf);
    });
  }
  I(() => {
    Ea = Xe(Er, 1, "shell", null, Ea, { bare: e(o) === "grid" }), Xs = Xe(Hn, 1, "status", null, Xs, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(G) || e(qe) && !e(ee))
    });
  }), _(n, gn), Dt();
}
Bt(["click"]);
const Io = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function bu(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function f2(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function yu({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function v2(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const h2 = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, xu = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var g2 = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), p2 = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), m2 = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), w2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), _2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), b2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), y2 = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), x2 = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), k2 = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), S2 = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), M2 = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), E2 = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), T2 = /* @__PURE__ */ M("<button><!> <!></button>"), A2 = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), R2 = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), P2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), z2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), O2 = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), L2 = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), C2 = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function N2(n, t) {
  It(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ J((() => {
    const he = new URLSearchParams(location.search).get("list");
    return Io.find((xe) => xe.list === he) ?? Io[0];
  })()), o = /* @__PURE__ */ J([]), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), c = /* @__PURE__ */ J(!1), u = /* @__PURE__ */ J(""), d = null, g = /* @__PURE__ */ J(null), h = 0, w = /* @__PURE__ */ J(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, b = /* @__PURE__ */ J(!1), p = /* @__PURE__ */ J(!1), y = /* @__PURE__ */ J([]), S = /* @__PURE__ */ J(""), E = /* @__PURE__ */ J(
    null
    // `{x, y, s}`
  );
  const R = /* @__PURE__ */ q(() => e(p) || e(s).list === "rules");
  async function L(he = !1) {
    if (he && (e(c) || !e(l))) return;
    const xe = he ? h : ++h;
    m(c, !0), m(u, "");
    try {
      const Re = await Yt.out({ list: e(s).list, ...he ? e(l) : {} });
      if (xe !== h) return;
      m(o, he ? [...e(o), ...Re.photos] : Re.photos), m(l, Re.next), Re.counts && m(i, Re.counts);
    } catch (Re) {
      xe === h && m(u, Re.message, !0);
    } finally {
      xe === h && m(c, !1);
    }
  }
  function T(he) {
    history.replaceState(null, "", he === Io[0] ? "/out" : `/out?list=${he.list}`), m(s, he), m(o, []), m(l, null), d = null, m(y, []), N(), scrollTo(0, 0), L();
  }
  async function z(he, xe) {
    N();
    const Re = he.shiftKey ? d : null;
    if (e(R)) {
      m(y, f2(e(y), bu(e(o), xe, Re))), d = xe;
      return;
    }
    const Ue = Re === null ? !e(o)[xe].hidden : e(o)[Re].hidden, nt = bu(e(o), xe, Re);
    d = xe;
    try {
      const wt = await Yt.hide(nt, Ue);
      m(o, v2(e(o), wt.photos, wt.hidden)), m(i, { ...e(i), marked: wt.marked }), m(u, "");
    } catch (wt) {
      m(u, wt.message, !0);
    }
  }
  async function j(he) {
    try {
      await navigator.clipboard.writeText(he.join(`
`)), m(S, he.length === 1 ? "ID copied" : `${ft(he.length)} IDs copied`, !0), setTimeout(() => m(S, ""), 2e3);
    } catch (xe) {
      m(u, xe.message, !0);
    }
  }
  function D(he) {
    m(p, he, !0), m(y, []), d = null;
  }
  function A() {
    m(b, !1), N();
  }
  function U(he, xe) {
    if (he.pointerType !== "mouse" || xe.hidden && !e(b) || !xe.th) return;
    const Re = he.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const Ue = Re.right + 540 < document.documentElement.clientWidth;
        m(w, {
          src: yu(xe, { large: !0, show: e(b) }),
          x: Ue ? Re.right + 10 : Math.max(10, Re.left - 530),
          y: Math.max(10, Math.min(Re.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function N() {
    clearTimeout(k), m(w, null);
  }
  bn(() => (document.title = "Triaged out", L(), N)), zt(() => {
    if (e(o), !e(g) || !e(l)) return;
    const he = new IntersectionObserver(([xe]) => xe.isIntersecting && L(!0), { rootMargin: "1200px" });
    return he.observe(e(g)), () => he.disconnect();
  });
  var H = C2();
  Lt("scroll", _n, N), Lt("blur", _n, A), Lt("visibilitychange", Zu, () => document.hidden && A());
  var F = Ge(H);
  Eo(F, { title: "Triaged out" });
  var te = v(F, 2), ie = f(te), $ = f(ie);
  _t($, 17, () => Io, (he) => he.list, (he, xe) => {
    var Re = p2(), Ue = f(Re), nt = v(Ue);
    {
      var wt = (Et) => {
        var le = g2(), ne = f(le);
        I((Ae) => C(ne, Ae), [() => ft(e(i)[e(xe).list])]), _(Et, le);
      };
      W(nt, (Et) => {
        e(i) && Et(wt);
      });
    }
    I(() => {
      ve(Re, "aria-pressed", e(xe) === e(s)), C(Ue, e(xe).title);
    }), V("click", Re, () => T(e(xe))), _(he, Re);
  });
  var se = v($, 2), ge = f(se);
  {
    var G = (he) => {
      var xe = m2();
      I(() => ve(xe, "aria-pressed", e(p))), V("click", xe, () => D(!e(p))), _(he, xe);
    };
    W(ge, (he) => {
      e(s).list !== "rules" && he(G);
    });
  }
  var K = v(ge, 2), ee = f(K), X = v(ie, 2), be = f(X), ye = v(be);
  {
    var ue = (he) => {
      var xe = fn();
      I((Re) => C(xe, `Another ${Re ?? ""} have no preview to show.`), [() => ft(e(i).no_preview)]), _(he, xe);
    };
    W(ye, (he) => {
      e(s).list === "rules" && e(i)?.no_preview && he(ue);
    });
  }
  var fe = v(X, 2);
  {
    var pe = (he) => {
      var xe = w2();
      _(he, xe);
    }, qe = (he) => {
      var xe = _2();
      _(he, xe);
    };
    W(fe, (he) => {
      e(R) ? he(pe) : e(s).list === "picked" && he(qe, 1);
    });
  }
  var Z = v(fe, 2);
  {
    var we = (he) => {
      var xe = b2();
      _(he, xe);
    };
    W(Z, (he) => {
      e(b) && he(we);
    });
  }
  var ce = v(Z, 2);
  {
    var me = (he) => {
      var xe = y2(), Re = f(xe);
      I(() => C(Re, `That did not work: ${e(u) ?? ""}`)), _(he, xe);
    };
    W(ce, (he) => {
      e(u) && he(me);
    });
  }
  var Je = v(ce, 2);
  _t(Je, 23, () => e(o), (he) => he.s, (he, xe, Re) => {
    var Ue = T2();
    let nt, wt;
    var Et = f(Ue);
    {
      var le = (Be) => {
        var Le = x2(), ct = v(f(Le), 2);
        {
          var ht = (kt) => {
            var gt = fn("Hidden from Claude");
            _(kt, gt);
          };
          W(ct, (kt) => {
            e(s).list !== "rules" && kt(ht);
          });
        }
        _(Be, Le);
      }, ne = (Be) => {
        var Le = S2(), ct = Ge(Le), ht = v(ct, 2);
        {
          var kt = (gt) => {
            var Q = k2();
            _(gt, Q);
          };
          W(ht, (gt) => {
            e(xe).hidden && e(s).list !== "rules" && gt(kt);
          });
        }
        I((gt) => ve(ct, "src", gt), [() => yu(e(xe), { show: e(b) })]), _(Be, Le);
      }, Ae = (Be) => {
        var Le = M2(), ct = f(Le);
        I(() => C(ct, e(xe).name ?? "No preview")), _(Be, Le);
      };
      W(Et, (Be) => {
        e(xe).hidden && !e(b) ? Be(le) : e(xe).th ? Be(ne, 1) : Be(Ae, -1);
      });
    }
    var je = v(Et, 2);
    {
      var it = (Be) => {
        var Le = E2(), ct = f(Le);
        I((ht) => C(ct, ht), [() => xu(e(xe))]), _(Be, Le);
      }, yt = /* @__PURE__ */ q(() => xu(e(xe)));
      W(je, (Be) => {
        e(yt) && Be(it);
      });
    }
    I(
      (Be, Le, ct) => {
        nt = Xe(Ue, 1, "photo svelte-g686va", null, nt, Be), ve(Ue, "aria-pressed", Le), ve(Ue, "aria-label", `${e(xe).name ?? "Unnamed" ?? ""}${e(xe).hidden ? ", hidden from Claude" : ""}`), ve(Ue, "title", e(xe).name), wt = Jt(Ue, "", wt, ct);
      },
      [
        () => ({
          hidden: e(xe).hidden,
          selected: e(y).includes(e(xe).s)
        }),
        () => e(R) ? e(y).includes(e(xe).s) : e(xe).hidden,
        () => ({
          "--shape": h2(e(xe)),
          "background-image": e(xe).hidden && !e(b) && e(xe).th ? `url(${Bi(e(xe).th)})` : null
        })
      ]
    ), V("click", Ue, (Be) => z(Be, e(Re))), Lt("pointerenter", Ue, (Be) => U(Be, e(xe))), Lt("pointerleave", Ue, N), V("contextmenu", Ue, (Be) => {
      Be.preventDefault(), N(), m(E, { x: Be.clientX, y: Be.clientY, s: e(xe).s });
    }), _(he, Ue);
  });
  var et = v(Je, 2);
  {
    var De = (he) => {
      var xe = A2();
      _(he, xe);
    }, Oe = (he) => {
      var xe = R2(), Re = f(xe);
      I(() => C(Re, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), _(he, xe);
    };
    W(et, (he) => {
      e(c) ? he(De) : !e(o).length && !e(u) && he(Oe, 1);
    });
  }
  var Ze = v(et, 2);
  Gn(Ze, (he) => m(g, he), () => e(g));
  var Te = v(te, 2);
  {
    var Ye = (he) => {
      var xe = ta(), Re = Ge(xe);
      po(Re, () => e(E), (Ue) => {
        {
          let nt = /* @__PURE__ */ q(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((wt) => () => j([wt]))(e(E).s)
            }
          ]);
          Fi(Ue, {
            get x() {
              return e(E).x;
            },
            get y() {
              return e(E).y;
            },
            get items() {
              return e(nt);
            },
            onclose: () => m(E, null)
          });
        }
      }), _(he, xe);
    };
    W(Te, (he) => {
      e(E) && he(Ye);
    });
  }
  var rt = v(Te, 2);
  {
    var bt = (he) => {
      var xe = O2(), Re = f(xe);
      {
        var Ue = (wt) => {
          var Et = P2(), le = f(Et);
          I(() => C(le, e(S))), _(wt, Et);
        }, nt = (wt) => {
          var Et = z2(), le = Ge(Et), ne = f(le), Ae = v(le, 2), je = f(Ae), it = v(Ae, 2);
          I(
            (yt) => {
              C(ne, `${yt ?? ""} selected`), C(je, `Copy ${e(y).length === 1 ? "ID" : "IDs"}`);
            },
            [() => ft(e(y).length)]
          ), V("click", Ae, () => j(e(y))), V("click", it, () => m(y, [])), _(wt, Et);
        };
        W(Re, (wt) => {
          e(S) ? wt(Ue) : wt(nt, -1);
        });
      }
      _(he, xe);
    };
    W(rt, (he) => {
      (e(y).length || e(S)) && he(bt);
    });
  }
  var Ie = v(rt, 2);
  {
    var Qe = (he) => {
      var xe = L2();
      let Re;
      I(() => {
        ve(xe, "src", e(w).src), Re = Jt(xe, "", Re, {
          left: `${e(w).x ?? ""}px`,
          top: `${e(w).y ?? ""}px`
        });
      }), _(he, xe);
    };
    W(Ie, (he) => {
      e(w) && he(Qe);
    });
  }
  I(() => {
    ve(K, "aria-pressed", e(b)), C(ee, e(b) ? "Blur hidden photos" : "Show hidden photos"), C(be, `${e(s).about ?? ""} `);
  }), V("click", K, () => e(b) ? A() : m(b, !0)), _(n, H), Dt();
}
Bt(["click", "contextmenu"]);
var I2 = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), D2 = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), j2 = /* @__PURE__ */ M("<div></div> <!>", 1);
function wi(n, t) {
  It(t, !0);
  let a = re(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = re(t, "onpress", 3, () => {
  }), s = re(t, "word", 3, "marked"), o = re(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ J(
    null
    // `{s, x, y}`
  ), c = 0;
  function u(p, y) {
    if (p.pointerType !== "mouse") return;
    const S = p.currentTarget.getBoundingClientRect();
    clearTimeout(c), c = setTimeout(
      () => {
        const E = S.right + 340 < document.documentElement.clientWidth;
        m(
          i,
          {
            s: y.s,
            x: E ? S.right + 10 : S.left - 330,
            y: Math.max(10, Math.min(S.top - 60, window.innerHeight - 340))
          },
          !0
        );
      },
      l
    );
  }
  function d() {
    clearTimeout(c), m(i, null);
  }
  zt(() => () => clearTimeout(c));
  var g = j2();
  Lt("scroll", _n, d);
  var h = Ge(g);
  let w;
  _t(h, 23, () => t.faces, (p) => p.id, (p, y, S) => {
    var E = I2();
    let R;
    var L = f(E);
    I(
      (T, z, j) => {
        ve(E, "aria-pressed", T), ve(E, "aria-label", `Face ${e(S) + 1}${z ?? ""}`), R = Xe(E, 1, "svelte-1v0n1ex", null, R, j), ve(L, "src", `/f/${e(y).id ?? ""}`);
      },
      [
        () => a().has(e(y).id),
        () => a().has(e(y).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(y).id) })
      ]
    ), V("click", E, () => r()(e(y))), Lt("pointerenter", E, (T) => u(T, e(y))), Lt("pointerleave", E, d), _(p, E);
  });
  var k = v(h, 2);
  {
    var b = (p) => {
      var y = D2();
      let S;
      I(
        (E) => {
          ve(y, "src", E), S = Jt(y, "", S, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => Es(e(i).s)]
      ), _(p, y);
    };
    W(k, (p) => {
      e(i) && p(b);
    });
  }
  I(() => w = Xe(h, 1, "faces svelte-1v0n1ex", null, w, { good: o() })), _(n, g), Dt();
}
Bt(["click"]);
var F2 = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), B2 = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), H2 = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function ku(n, t) {
  It(t, !0);
  let a = re(t, "busy", 3, !1), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ J(qt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      m(s, null), m(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      m(s, (await Yt.faces({ grp: t.group.grp })).faces, !0);
    } catch (T) {
      t.onfail(T);
    }
  }
  function i(T) {
    T.preventDefault(), $a(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(rg(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = H2(), u = f(c);
  _t(u, 20, () => t.group.faces.slice(0, 8), (T) => T, (T, z) => {
    var j = F2();
    I(() => ve(j, "src", `/f/${z ?? ""}`)), _(T, j);
  });
  var d = v(u, 2), g = f(d), h = v(g, 2), w = v(d, 2), k = f(w), b = f(k), p = v(k, 2), y = f(p), S = v(p, 2), E = f(S), R = v(w, 2);
  {
    var L = (T) => {
      var z = B2(), j = f(z), D = f(j), A = v(j, 2);
      wi(A, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (U) => m(o, si(e(o), U.id), !0)
      }), I((U) => C(D, U), [
        () => e(o).size ? `${ft(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), _(T, z);
    };
    W(R, (T) => {
      e(s) && T(L);
    });
  }
  I(
    (T, z) => {
      ve(g, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ve(g, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = T, C(b, `${z ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ve(p, "aria-expanded", e(s) !== null), C(y, e(s) ? "Hide them" : "See them all"), S.disabled = a(), C(E, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !$a(e(r)),
      () => ft(t.group.photos)
    ]
  ), Lt("submit", d, i), gs(g, () => e(r), (T) => m(r, T)), V("click", p, l), V("click", S, () => t.onanswer({ action: "nobody", grp: t.group.grp })), _(n, c), Dt();
}
Bt(["click"]);
var q2 = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), U2 = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), W2 = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), Y2 = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), Su = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), K2 = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), Mu = /* @__PURE__ */ M("<button> </button>"), G2 = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), X2 = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), V2 = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), J2 = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function Z2(n, t) {
  It(t, !0);
  let a = re(t, "busy", 3, !1), r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ J(qt(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ J(qt(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J(""), u = /* @__PURE__ */ J(!1);
  zt(() => {
    t.version;
    const F = t.person.id;
    let te = !0;
    return Yt.faces({ person: F }).then(
      (ie) => {
        te && (m(r, ie.faces), m(s, ie.wrong), m(o, kc(e(o), e(r)), !0), m(l, kc(e(l), e(s)), !0));
      },
      (ie) => te && t.onfail(ie)
    ), () => te = !1;
  });
  const d = /* @__PURE__ */ q(() => og(e(r) ?? [])), g = (F) => m(o, si(e(o), F.id), !0);
  async function h(F) {
    await t.onanswer(F) && (m(o, /* @__PURE__ */ new Set(), !0), m(i, ""));
  }
  async function w(F) {
    F.preventDefault();
    const te = $a(e(c));
    if (!te || te === t.person.name) return m(u, !1);
    const ie = t.people.find(($) => $.id !== t.person.id && $.name.toLowerCase() === te.toLowerCase());
    ie && !confirm(`${ie.name} is already here. Make ${t.person.name} and ${ie.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: te }) && m(u, !1);
  }
  function k() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = (F) => t.onanswer({ action: "yes", person: t.person.id, faces: F });
  var p = J2(), y = Ge(p), S = f(y);
  {
    var E = (F) => {
      var te = q2(), ie = f(te);
      dl(ie, !0);
      var $ = v(ie, 2), se = v($, 2);
      I(() => $.disabled = a()), Lt("submit", te, w), gs(ie, () => e(c), (ge) => m(c, ge)), V("click", se, () => m(u, !1)), _(F, te);
    }, R = (F) => {
      var te = U2(), ie = Ge(te), $ = f(ie), se = v(ie, 2), ge = f(se), G = v(se, 2), K = v(G, 2);
      I(
        (ee) => {
          C($, t.person.name), C(ge, `See ${ee ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), K.disabled = a();
        },
        [() => ft(t.person.photos)]
      ), V("click", se, () => location.assign(`/?person=${t.person.id}`)), V("click", G, () => (m(c, t.person.name, !0), m(u, !0))), V("click", K, k), _(F, te);
    };
    W(S, (F) => {
      e(u) ? F(E) : F(R, -1);
    });
  }
  var L = v(y, 2);
  {
    var T = (F) => {
      var te = W2();
      _(F, te);
    }, z = (F) => {
      var te = Y2(), ie = f(te);
      I(() => C(ie, `No faces are ${t.person.name ?? ""}’s any more.`)), _(F, te);
    }, j = (F) => {
      var te = K2(), ie = Ge(te), $ = f(ie);
      _t($, 17, () => e(d), (ee) => ee.level, (ee, X) => {
        var be = Su(), ye = f(be), ue = v(ye), fe = f(ue);
        I(
          (pe) => {
            C(ye, `${e(X).title ?? ""} `), C(fe, pe);
          },
          [() => ft(e(X).faces.length)]
        ), V("click", be, () => document.getElementById(e(X).level)?.scrollIntoView({ behavior: "smooth" })), _(ee, be);
      });
      var se = v($, 2);
      {
        var ge = (ee) => {
          var X = Su(), be = f(X), ye = v(be), ue = f(ye);
          I(
            (fe) => {
              C(be, `Not ${t.person.name ?? ""} `), C(ue, fe);
            },
            [() => ft(e(s).length)]
          ), V("click", X, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), _(ee, X);
        };
        W(se, (ee) => {
          e(s).length && ee(ge);
        });
      }
      var G = v(ie, 2), K = f(G);
      I(() => C(K, `Press the ones that are not ${t.person.name ?? ""}.`)), _(F, te);
    };
    W(L, (F) => {
      e(r) === null ? F(T) : e(d).length ? F(j, -1) : F(z, 1);
    });
  }
  var D = v(L, 2);
  _t(D, 17, () => e(d), (F) => F.level, (F, te) => {
    const ie = /* @__PURE__ */ q(() => e(te).faces.filter((ue) => !e(o).has(ue.id)).map((ue) => ue.id));
    var $ = G2(), se = f($), ge = f(se), G = f(ge), K = v(ge, 2);
    {
      var ee = (ue) => {
        var fe = Mu(), pe = f(fe);
        I(() => {
          fe.disabled = a() || !e(ie).length, C(pe, e(ie).length < e(te).faces.length ? "The unmarked ones are right" : "These are all right");
        }), V("click", fe, () => b(e(ie))), _(ue, fe);
      };
      W(K, (ue) => {
        e(te).level !== "said" && ue(ee);
      });
    }
    var X = v(se, 2), be = f(X), ye = v(X, 2);
    wi(ye, {
      get faces() {
        return e(te).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: g
    }), I(() => {
      ve($, "id", e(te).level), C(G, e(te).title), C(be, e(te).about);
    }), _(F, $);
  });
  var A = v(D, 2);
  {
    var U = (F) => {
      var te = X2(), ie = f(te), $ = f(ie), se = f($), ge = v($, 2);
      {
        var G = (be) => {
          var ye = Mu(), ue = f(ye);
          I(
            (fe) => {
              ye.disabled = a(), C(ue, `${fe ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${ft(e(l).size)} are`
            ]
          ), V("click", ye, () => b([...e(l)])), _(be, ye);
        };
        W(ge, (be) => {
          e(l).size && be(G);
        });
      }
      var K = v(ie, 2), ee = f(K), X = v(K, 2);
      wi(X, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (be) => m(l, si(e(l), be.id), !0)
      }), I(() => {
        C(se, `Not ${t.person.name ?? ""}`), C(ee, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), _(F, te);
    };
    W(A, (F) => {
      e(s).length && F(U);
    });
  }
  var N = v(A, 2);
  {
    var H = (F) => {
      var te = V2(), ie = f(te), $ = f(ie), se = v(ie, 2), ge = f(se), G = v(se, 2), K = v(G, 2), ee = v(K, 2);
      I(
        (X, be) => {
          C($, X), se.disabled = a(), C(ge, `Not ${t.person.name ?? ""}`), K.disabled = be;
        },
        [
          () => ft(e(o).size),
          () => a() || !$a(e(i))
        ]
      ), Lt("submit", te, (X) => {
        X.preventDefault(), $a(e(i)) && h({
          action: "name",
          name: $a(e(i)),
          faces: [...e(o)]
        });
      }), V("click", se, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), gs(G, () => e(i), (X) => m(i, X)), V("click", ee, () => m(o, /* @__PURE__ */ new Set(), !0)), _(F, te);
    };
    W(N, (F) => {
      e(o).size && F(H);
    });
  }
  _(n, p), Dt();
}
Bt(["click"]);
var Q2 = /* @__PURE__ */ M("<option></option>"), $2 = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), ex = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), tx = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), nx = /* @__PURE__ */ M('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), ax = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), rx = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), sx = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), ox = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), lx = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), ix = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), cx = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), ux = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), dx = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), fx = /* @__PURE__ */ M("<button>Show more</button>"), vx = /* @__PURE__ */ M("<button> </button>"), hx = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), gx = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function px(n, t) {
  It(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(""), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(qt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ J(qt(xc)), u = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(!1);
  const g = /* @__PURE__ */ q(() => e(r)?.people.find(($) => $.id === e(i)) ?? null), h = /* @__PURE__ */ q(() => ag(e(r)?.groups ?? [])), w = /* @__PURE__ */ q(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), k = ($) => m(s, $.message, !0);
  let b = 0;
  async function p() {
    clearTimeout(b);
    try {
      m(r, await Yt.people()), Mi(l);
    } catch ($) {
      k($);
    }
    e(r)?.matching && (b = setTimeout(p, 1200));
  }
  async function y($) {
    if (e(o)) return !1;
    m(o, !0), m(s, "");
    try {
      const { person: se } = await Yt.name($);
      return await p(), $.action === "rename" && S(se, !0), !0;
    } catch (se) {
      return k(se), !1;
    } finally {
      m(o, !1);
    }
  }
  function S($, se = !1) {
    const ge = $ ? `/people?who=${$}` : "/people";
    se ? history.replaceState(null, "", ge) : history.pushState(null, "", ge), m(i, $, !0), scrollTo(0, 0);
  }
  bn(() => {
    p();
    const $ = ({ data: se }) => se.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", $), () => {
      clearTimeout(b), navigator.serviceWorker?.removeEventListener("message", $);
    };
  }), zt(() => {
    document.title = e(g) ? `${e(g).name} · People` : "People";
  });
  var E = gx();
  Lt("popstate", _n, () => m(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var R = Ge(E);
  Eo(R, { title: "People" });
  var L = v(R, 2);
  _t(L, 21, () => e(r)?.people ?? [], ($) => $.id, ($, se) => {
    var ge = Q2(), G = {};
    I(() => {
      G !== (G = e(se).name) && (ge.value = (ge.__value = e(se).name) ?? "");
    }), _($, ge);
  });
  var T = v(L, 2), z = f(T);
  {
    var j = ($) => {
      var se = $2(), ge = f(se);
      I(() => C(ge, `That did not work: ${e(s) ?? ""}`)), _($, se);
    };
    W(z, ($) => {
      e(s) && $(j);
    });
  }
  var D = v(z, 2);
  {
    var A = ($) => {
      var se = ex();
      _($, se);
    };
    W(D, ($) => {
      e(r)?.failed && $(A);
    });
  }
  var U = v(D, 2);
  {
    var N = ($) => {
      var se = ta(), ge = Ge(se);
      {
        var G = (K) => {
          var ee = tx();
          _(K, ee);
        };
        W(ge, (K) => {
          e(s) || K(G);
        });
      }
      _($, se);
    }, H = ($) => {
      var se = nx();
      _($, se);
    }, F = ($) => {
      var se = ax();
      _($, se);
    }, te = ($) => {
      var se = rx(), ge = Ge(se), G = v(ge, 2);
      po(G, () => e(g).id, (K) => {
        Z2(K, {
          get person() {
            return e(g);
          },
          get people() {
            return e(r).people;
          },
          get version() {
            return e(l);
          },
          get busy() {
            return e(o);
          },
          onanswer: y,
          onfail: k
        });
      }), V("click", ge, () => S(null)), _($, se);
    }, ie = ($) => {
      var se = hx(), ge = Ge(se);
      {
        var G = (Te) => {
          var Ye = cx();
          _t(Ye, 21, () => e(r).people, (rt) => rt.id, (rt, bt) => {
            var Ie = ix(), Qe = f(Ie);
            {
              var he = (ne) => {
                var Ae = sx();
                I(() => ve(Ae, "src", `/f/${e(bt).face ?? ""}`)), _(ne, Ae);
              }, xe = (ne) => {
                var Ae = ox();
                _(ne, Ae);
              };
              W(Qe, (ne) => {
                e(bt).face ? ne(he) : ne(xe, -1);
              });
            }
            var Re = v(Qe, 2), Ue = f(Re), nt = v(Re, 2), wt = f(nt), Et = v(nt, 2);
            {
              var le = (ne) => {
                var Ae = lx(), je = f(Ae);
                I((it) => C(je, `${it ?? ""} to check`), [() => ft(e(bt).unsure)]), _(ne, Ae);
              };
              W(Et, (ne) => {
                e(bt).unsure && ne(le);
              });
            }
            I(
              (ne) => {
                C(Ue, e(bt).name), C(wt, `${ne ?? ""} ${e(bt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => ft(e(bt).photos)]
            ), V("click", Ie, () => S(e(bt).id)), _(rt, Ie);
          }), _(Te, Ye);
        };
        W(ge, (Te) => {
          e(r).people.length && Te(G);
        });
      }
      var K = v(ge, 2);
      {
        var ee = (Te) => {
          var Ye = dx(), rt = v(f(Ye), 4);
          _t(rt, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (Qe) => Qe.grp, (Qe, he) => {
            ku(Qe, {
              get group() {
                return e(he);
              },
              get busy() {
                return e(o);
              },
              onanswer: y,
              onfail: k
            });
          });
          var bt = v(rt, 2);
          {
            var Ie = (Qe) => {
              var he = ux(), xe = f(he), Re = f(xe);
              I((Ue) => C(Re, `Show all ${Ue ?? ""}`), [() => ft(e(h).pets.length)]), V("click", xe, () => m(d, !0)), _(Qe, he);
            };
            W(bt, (Qe) => {
              e(h).pets.length > a && !e(d) && Qe(Ie);
            });
          }
          _(Te, Ye);
        };
        W(K, (Te) => {
          e(h).pets.length && Te(ee);
        });
      }
      var X = v(K, 2), be = f(X), ye = f(be), ue = v(be, 2), fe = f(ue);
      {
        var pe = (Te) => {
          var Ye = fn("Finding more photos of the people you named…");
          _(Te, Ye);
        }, qe = (Te) => {
          var Ye = fn();
          I((rt) => C(Ye, `${rt ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => ft(e(h).likely.length)]), _(Te, Ye);
        }, Z = (Te) => {
          var Ye = fn("Everybody you seem to know has a name.");
          _(Te, Ye);
        };
        W(fe, (Te) => {
          e(r).matching ? Te(pe) : e(h).likely.length ? Te(qe, 1) : Te(Z, -1);
        });
      }
      var we = v(fe, 2);
      {
        var ce = (Te) => {
          var Ye = fn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          _(Te, Ye);
        };
        W(we, (Te) => {
          mn && Te(ce);
        });
      }
      var me = v(ue, 2);
      _t(me, 17, () => e(w).slice(0, e(c)), (Te) => Te.grp, (Te, Ye) => {
        ku(Te, {
          get group() {
            return e(Ye);
          },
          get busy() {
            return e(o);
          },
          onanswer: y,
          onfail: k
        });
      });
      var Je = v(me, 2), et = f(Je);
      {
        var De = (Te) => {
          var Ye = fx();
          V("click", Ye, () => m(c, e(c) + xc)), _(Te, Ye);
        };
        W(et, (Te) => {
          e(w).length > e(c) && Te(De);
        });
      }
      var Oe = v(et, 2);
      {
        var Ze = (Te) => {
          var Ye = vx(), rt = f(Ye);
          I((bt) => C(rt, `Include ${bt ?? ""} who look like strangers`), [() => ft(e(h).others.length)]), V("click", Ye, () => m(u, !0)), _(Te, Ye);
        };
        W(Oe, (Te) => {
          e(h).others.length && !e(u) && Te(Ze);
        });
      }
      I(() => C(ye, e(r).people.length ? "Who else is here" : "Who is here")), _($, se);
    };
    W(U, ($) => {
      e(r) === null ? $(N) : !e(r).ready && mn ? $(H, 1) : e(r).ready ? e(g) ? $(te, 3) : $(ie, -1) : $(F, 2);
    });
  }
  _(n, E), Dt();
}
Bt(["click"]);
const mx = 6e4;
async function wx() {
  return (await fetch("/api/here", { cache: "no-store" }).catch(() => null))?.status === 401;
}
function _x(n) {
  return new Promise((t) => {
    const { port1: a, port2: r } = new MessageChannel();
    a.onmessage = t, setTimeout(t, 5e3), n.postMessage({ ask: "check" }, [r]);
  });
}
function bx() {
  async function n() {
    if (document.hidden || !navigator.onLine || !await wx()) return;
    const t = navigator.serviceWorker?.controller;
    t && await _x(t), location.replace("/login");
  }
  setInterval(n, mx), document.addEventListener("visibilitychange", n), window.addEventListener("online", n);
}
Ah();
zi();
document.documentElement.dataset.hosted !== void 0 && bx();
const yx = { "/accounts": kg, "/add": r1, "/people": px, "/out": N2 };
Fv(yx[location.pathname] ?? d2, { target: document.getElementById("app") });
