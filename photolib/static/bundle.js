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
const Yn = 2, Ls = 4, ul = 8, Au = 1 << 24, za = 16, Ca = 32, _r = 64, Wl = 128, Oa = 512, Ln = 1024, Nn = 2048, qa = 4096, ia = 8192, xa = 16384, ps = 32768, Yl = 1 << 25, br = 65536, Ko = 1 << 17, Sf = 1 << 18, qs = 1 << 19, Mf = 1 << 20, Qa = 1 << 25, vs = 65536, Go = 1 << 21, Rs = 1 << 22, Or = 1 << 23, Cr = Symbol("$state"), Ru = Symbol("legacy props"), Ef = Symbol(""), Pu = Symbol("attributes"), Kl = Symbol("class"), Gl = Symbol("style"), Xl = Symbol("text"), Do = Symbol("form reset"), _o = new class extends Error {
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
function Cf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Lf(n) {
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
const Ff = 1, Bf = 2, Ou = 4, Hf = 8, qf = 16, Uf = 1, Wf = 4, Yf = 8, Kf = 16, Gf = 1, Xf = 2, Vf = 4, Cu = 1, Jf = 2, Cn = Symbol("uninitialized"), Zf = "http://www.w3.org/1999/xhtml";
function Qf() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function $f() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function ev() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Lu(n) {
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
let Vn = null;
function Ns(n) {
  Vn = n;
}
function Nt(n, t = !1, a) {
  Vn = {
    p: Vn,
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
function It(n) {
  var t = (
    /** @type {ComponentContext} */
    Vn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      nd(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Vn = t.p, n ?? /** @type {T} */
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
function Fa(n) {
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
    return $t.f |= Or, n;
  if ((t.f & ps) === 0 && (t.f & Ls) === 0)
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
  (n.f & Oa) !== 0 || n.deps === null ? An(n, Ln) : An(n, qa);
}
function Fu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Yn) === 0 || (t.f & vs) === 0 || (t.f ^= vs, Fu(
        /** @type {Derived} */
        t.deps
      ));
}
function Bu(n, t, a) {
  (n.f & Nn) !== 0 ? t.add(n) : (n.f & qa) !== 0 && a.add(n), Fu(n.deps), An(n, Ln);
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
    n.autofocus = !0, Fa(() => {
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
  var t = $t, a = Gt;
  La(null), tr(null);
  try {
    return n();
  } finally {
    La(t), tr(a);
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
    Ei() && (e(a), ko(() => (t === 0 && (r = pn(() => n(() => uo(a)))), t += 1, () => {
      Fa(() => {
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
      this.#o = Ra(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#_(t);
    Fa(s), a && (this.#i = Ra(() => {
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
    t && (this.is_pending = !0, this.#a = Ra(() => t(this.#e)), Fa(() => {
      var a = this.#s = document.createDocumentFragment(), r = pr();
      a.append(r), this.#o = this.#h(() => Ra(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, ds(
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
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Ra(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Ai(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Ra(() => a(this.#e));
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
    var a = Gt, r = $t, s = Vn;
    tr(this.#r), La(this.#r), Ns(this.#r.ctx);
    try {
      return Lr.ensure(), t();
    } catch (o) {
      return ju(o), null;
    } finally {
      tr(a), La(r), Ns(s);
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
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Fa(() => {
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
          return Ra(() => {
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
    Fa(() => {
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
      } catch (S) {
        Pr(S, i);
      }
      Xo();
    }
  }
  var p = Uu();
  if (a.length === 0) {
    u.then(() => d([])).finally(p);
    return;
  }
  function h() {
    Promise.all(a.map((w) => /* @__PURE__ */ vv(w))).then(d).catch((w) => Pr(w, i)).finally(p);
  }
  u ? u.then(() => {
    c(), h(), Xo();
  }) : h();
}
function fv() {
  var n = (
    /** @type {Effect} */
    Gt
  ), t = $t, a = Vn, r = (
    /** @type {Batch} */
    Kt
  );
  return function(o = !0) {
    tr(n), La(t), Ns(a), o && (n.f & xa) === 0 && (r?.activate(), r?.apply());
  };
}
function Xo(n = !0) {
  tr(null), La(null), Ns(null), n && Kt?.deactivate();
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
  var t = Yn | Nn;
  return Gt !== null && (Gt.f |= qs), {
    ctx: Vn,
    deps: null,
    effects: null,
    equals: Lu,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Cn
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
    Cn
  ), l = !$t, i = /* @__PURE__ */ new Set();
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
        var p = Uu();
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
    const h = (w, S = void 0) => {
      p?.(), i.delete(u), S !== no && (d.activate(), S ? (o.f |= Or, Is(o, S)) : ((o.f & Or) !== 0 && (o.f ^= Or), Is(o, w)), d.deactivate());
    };
    u.promise.then(h, (w) => h(null, w || "unknown"));
  }), xo(() => {
    for (const c of i)
      c.reject(no);
  }), new Promise((c) => {
    function u(d) {
      function p() {
        d === s ? c(o) : u(s);
      }
      d.then(p, p);
    }
    u(s);
  });
}
// @__NO_SIDE_EFFECTS__
function B(n) {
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
  if (!yr && r !== null && n.v !== Cn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (xa | ia)) !== 0)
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
    An(n, Ln);
    return;
  }
  yr || (Ba !== null ? (Ei() || Kt?.is_fork) && Ba.set(n, t) : yi(n));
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
let bl = null, ws = null, Kt = null, Vl = null, Ba = null, Jl = null, co = !1, yl = !1, Ms = null, Fo = null;
var ec = 0;
let pv = 1;
class Lr {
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
        An(s, Nn), a(s);
      for (s of r.m)
        An(s, qa), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, ec++ > 1e3 && (this.#h(), wv());
    for (const c of this.#c)
      this.#u.delete(c), An(c, Nn), this.schedule(c);
    for (const c of this.#u)
      An(c, qa), this.schedule(c);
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
      var o = Lr.ensure();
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
    t.f ^= Ln;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Ca | _r)) !== 0, i = l && (o & Ln) !== 0, c = i || (o & ia) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Ln : (o & Ls) !== 0 ? a.push(s) : So(s) && ((o & za) !== 0 && this.#u.add(s), Ds(s));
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
      if (s !== null && !((r.f & Yn) !== 0 && (r.f & (Nn | qa)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Yn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Rs | za) && !this.async_deriveds.has(l) && (this.#u.delete(l), An(l, Nn), this.schedule(l));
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
    t.v !== Cn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Or) === 0 && (this.current.set(t, [a, r]), Ba?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Kt = this;
  }
  deactivate() {
    Kt = null, Ba = null;
  }
  flush() {
    try {
      yl = !0, Kt = this, this.#m();
    } finally {
      ec = 0, Jl = null, Ms = null, Fo = null, yl = !1, Kt = null, Ba = null, us.clear();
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
    for (let p = bl; p !== null; p = p.#t) {
      var t = p.id < this.id, a = [];
      for (const [h, [w, S]] of this.current) {
        if (p.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            p.current.get(h)[0]
          );
          if (t && w !== r)
            p.current.set(h, [w, S]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, w] of this.async_deriveds) {
          const S = p.async_deriveds.get(h);
          S && w.promise.then(S.resolve).catch(S.reject);
        }
      var s = [...p.current.keys()].filter(
        (h) => !/** @type {[any, boolean]} */
        p.current.get(h)[1]
      );
      if (!(!p.#e || s.length === 0)) {
        var o = s.filter((h) => !this.current.has(h));
        if (o.length === 0)
          t && p.discard();
        else if (a.length > 0) {
          if (t)
            for (const h of this.#p)
              p.unskip_effect(h, (w) => {
                (w.f & (za | Rs)) !== 0 ? p.schedule(w) : p.#v([w]);
              });
          p.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Ku(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...p.current].filter(([h, w]) => {
            const S = this.current.get(h);
            return S ? S[0] !== w[0] || S[1] !== w[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (xa | ia | Ko)) === 0 && ki(h, u, i) && ((h.f & (Rs | za)) !== 0 ? (An(h, Nn), p.schedule(h)) : p.#c.add(h));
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
    this.#d || (this.#d = !0, Fa(() => {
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
      const t = Kt = new Lr();
      !yl && !co && Fa(() => {
        t.#e || t.flush();
      });
    }
    return Kt;
  }
  apply() {
    {
      Ba = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Jl = t, t.b?.is_pending && (t.f & (Ls | ul | Au)) !== 0 && (t.f & ps) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Ms !== null && a === Gt && ($t === null || ($t.f & Yn) === 0))
        return;
      if ((r & (_r | Ca)) !== 0) {
        if ((r & Ln) === 0)
          return;
        a.f ^= Ln;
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
    Cf();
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
      if ((r.f & (xa | ia)) === 0 && So(r) && (dr = /* @__PURE__ */ new Set(), Ds(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && rd(r), dr?.size > 0)) {
        us.clear();
        for (const s of dr) {
          if ((s.f & (xa | ia)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            dr.has(l) && (dr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (xa | ia)) === 0 && Ds(c);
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
      (o & Yn) !== 0 ? Ku(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Rs | za)) !== 0 && (o & Nn) === 0 && ki(s, t, r) && (An(s, Nn), Si(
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
      if ((s.f & Yn) !== 0 && ki(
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
  if (!((n.f & Ca) !== 0 && (n.f & Ln) !== 0)) {
    (n.f & Nn) !== 0 ? t.d.push(n) : (n.f & qa) !== 0 && t.m.push(n), An(n, Ln);
    for (var a = n.first; a !== null; )
      Gu(a, t), a = a.next;
  }
}
function Xu(n) {
  An(n, Ln);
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
    equals: Lu,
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
  $t !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ha || ($t.f & Ko) !== 0) && Iu() && ($t.f & (Yn | za | Rs | Ko)) !== 0 && (er === null || !er.has(n)) && Df();
  let r = a ? Wt(t) : t;
  return Is(n, r, Fo);
}
function Is(n, t, a = null) {
  if (!n.equals(t)) {
    us.set(n, yr ? t : n.v);
    var r = Lr.ensure();
    if (r.capture(n, t), (n.f & Yn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & Nn) !== 0 && xi(s), Ba === null && yi(s);
    }
    n.wv = cd(), Ju(n, Nn, a), Gt !== null && (Gt.f & Ln) !== 0 && (Gt.f & (Ca | _r)) === 0 && (Ta === null ? zv([n]) : Ta.push(n)), !r.is_fork && Vo.size > 0 && !Vu && bv();
  }
  return t;
}
function bv() {
  Vu = !1;
  for (const n of Vo) {
    (n.f & Ln) !== 0 && An(n, qa);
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
      var l = r[o], i = l.f, c = (i & Nn) === 0;
      if (c && An(l, t), (i & Ko) !== 0)
        Vo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Yn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Ba?.delete(u), (i & vs) === 0 && (i & Oa && (Gt === null || (Gt.f & Go) === 0) && (l.f |= vs), Ju(u, qa, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & za) !== 0 && dr !== null && dr.add(d), a !== null ? a.push(d) : Si(d);
      }
    }
}
function Wt(n) {
  if (typeof n != "object" || n === null || Cr in n)
    return n;
  const t = _i(n);
  if (t !== Eu && t !== xf)
    return n;
  var a = /* @__PURE__ */ new Map(), r = il(n), s = /* @__PURE__ */ J(0), o = fs, l = (i) => {
    if (fs === o)
      return i();
    var c = $t, u = fs;
    La(null), rc(o);
    var d = i();
    return La(c), rc(u), d;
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
          var p = /* @__PURE__ */ J(u.value);
          return a.set(c, p), p;
        }) : m(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ J(Cn));
            a.set(c, d), uo(s);
          }
        } else
          m(u, Cn), uo(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Cr)
          return n;
        var d = a.get(c), p = c in i;
        if (d === void 0 && (!p || zr(i, c)?.writable) && (d = l(() => {
          var w = Wt(p ? i[c] : Cn), S = /* @__PURE__ */ J(w);
          return S;
        }), a.set(c, d)), d !== void 0) {
          var h = e(d);
          return h === Cn ? void 0 : h;
        }
        return Reflect.get(i, c, u);
      },
      getOwnPropertyDescriptor(i, c) {
        var u = Reflect.getOwnPropertyDescriptor(i, c);
        if (u && "value" in u) {
          var d = a.get(c);
          d && (u.value = e(d));
        } else if (u === void 0) {
          var p = a.get(c), h = p?.v;
          if (p !== void 0 && h !== Cn)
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
        if (c === Cr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== Cn || Reflect.has(i, c);
        if (u !== void 0 || Gt !== null && (!d || zr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Wt(i[c]) : Cn, w = /* @__PURE__ */ J(h);
            return w;
          }), a.set(c, u));
          var p = e(u);
          if (p === Cn)
            return !1;
        }
        return d;
      },
      set(i, c, u, d) {
        var p = a.get(c), h = c in i;
        if (r && c === "length")
          for (var w = u; w < /** @type {Source<number>} */
          p.v; w += 1) {
            var S = a.get(w + "");
            S !== void 0 ? m(S, Cn) : w in i && (S = l(() => /* @__PURE__ */ J(Cn)), a.set(w + "", S));
          }
        if (p === void 0)
          (!h || zr(i, c)?.writable) && (p = l(() => /* @__PURE__ */ J(void 0)), m(p, Wt(u)), a.set(c, p));
        else {
          h = p.v !== Cn;
          var b = l(() => Wt(u));
          m(p, b);
        }
        var g = Reflect.getOwnPropertyDescriptor(i, c);
        if (g?.set && g.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var y = (
              /** @type {Source<number>} */
              a.get("length")
            ), k = Number(c);
            Number.isInteger(k) && k >= y.v && m(y, k + 1);
          }
          uo(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((p) => {
          var h = a.get(p);
          return h === void 0 || h.v !== Cn;
        });
        for (var [u, d] of a)
          d.v !== Cn && !(u in i) && c.push(u);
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
    if (n !== null && typeof n == "object" && Cr in n)
      return n[Cr];
  } catch {
  }
  return n;
}
function yv(n, t) {
  return Object.is(nc(n), nc(t));
}
var mn, Zu, Qu, $u, ed;
function xv() {
  if (mn === void 0) {
    mn = window, Zu = document, Qu = /Firefox/.test(navigator.userAgent);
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
function Ke(n, t = !1) {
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
  Gt === null && ($t === null && Of(), zf()), yr && Pf();
}
function Ev(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function xr(n, t) {
  var a = Gt;
  a !== null && (a.f & ia) !== 0 && (n |= ia);
  var r = {
    ctx: Vn,
    deps: null,
    nodes: null,
    f: n | Nn | Oa,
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
  if ((n & Ls) !== 0)
    Ms !== null ? Ms.push(r) : Lr.ensure().schedule(r);
  else if (t !== null) {
    try {
      Ds(r);
    } catch (l) {
      throw ma(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & qs) === 0 && (s = s.first, (n & za) !== 0 && (n & br) !== 0 && s !== null && (s.f |= br));
  }
  if (s !== null && (s.parent = a, a !== null && Ev(s, a), $t !== null && ($t.f & Yn) !== 0 && (n & _r) === 0)) {
    var o = (
      /** @type {Derived} */
      $t
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Ei() {
  return $t !== null && !Ha;
}
function xo(n) {
  const t = xr(ul, null);
  return An(t, Ln), t.teardown = n, t;
}
function zt(n) {
  Mv();
  var t = (
    /** @type {Effect} */
    Gt.f
  ), a = !$t && (t & Ca) !== 0 && Vn !== null && !Vn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Vn
    );
    (r.e ??= []).push(n);
  } else
    return nd(n);
}
function nd(n) {
  return xr(Ls | Mf, n);
}
function Tv(n) {
  Lr.ensure();
  const t = xr(_r | qs, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? ds(t, () => {
      ma(t), r(void 0);
    }) : (ma(t), r(void 0));
  });
}
function Us(n) {
  return xr(Ls, n);
}
function Av(n) {
  return xr(Rs | qs, n);
}
function ko(n, t = 0) {
  return xr(ul | t, n);
}
function D(n, t = [], a = [], r = []) {
  dv(r, t, a, (s) => {
    xr(ul, () => {
      n(...s.map(e));
    });
  });
}
function Ws(n, t = 0) {
  var a = xr(za | t, n);
  return a;
}
function Ra(n) {
  return xr(Ca | qs, n);
}
function ad(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = yr, r = $t;
    ac(!0), La(null);
    try {
      t.call(null);
    } finally {
      ac(a), La(r);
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
  if ((n.f & ia) === 0) {
    n.f ^= ia;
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
        (s.f & Ca) !== 0 && (n.f & za) !== 0;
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
  if ((n.f & ia) !== 0) {
    n.f ^= ia, (n.f & Ln) === 0 && (An(n, Nn), Lr.ensure().schedule(n));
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
let $t = null, Ha = !1;
function La(n) {
  $t = n;
}
let Gt = null;
function tr(n) {
  Gt = n;
}
let er = null;
function ld(n) {
  $t !== null && (er ??= /* @__PURE__ */ new Set()).add(n);
}
let ga = null, ya = 0, Ta = null;
function zv(n) {
  Ta = n;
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
  if ((t & Nn) !== 0)
    return !0;
  if (t & Yn && (n.f &= ~vs), (t & qa) !== 0) {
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
    (t & Oa) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Ba === null && An(n, Ln);
  }
  return !1;
}
function ud(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(er !== null && er.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Yn) !== 0 ? ud(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? An(o, Nn) : (o.f & Ln) !== 0 && An(o, qa), Si(
        /** @type {Effect} */
        o
      ));
    }
}
function dd(n) {
  var t = ga, a = ya, r = Ta, s = $t, o = er, l = Vn, i = Ha, c = fs, u = n.f;
  ga = /** @type {null | Value[]} */
  null, ya = 0, Ta = null, $t = (u & (Ca | _r)) === 0 ? n : null, er = null, Ns(n.ctx), Ha = !1, fs = ++os, n.ac !== null && (nr(() => {
    n.ac.abort(_o);
  }), n.ac = null);
  try {
    n.f |= Go;
    var d = (
      /** @type {Function} */
      n.fn
    ), p = d();
    n.f |= ps;
    var h = n.deps, w = Kt?.is_fork;
    if (ga !== null) {
      var S;
      if (w || go(n, ya), h !== null && ya > 0)
        for (h.length = ya + ga.length, S = 0; S < ga.length; S++)
          h[ya + S] = ga[S];
      else
        n.deps = h = ga;
      if (Ei() && (n.f & Oa) !== 0)
        for (S = ya; S < h.length; S++)
          (h[S].reactions ??= []).push(n);
    } else !w && h !== null && ya < h.length && (go(n, ya), h.length = ya);
    if (Iu() && Ta !== null && !Ha && h !== null && (n.f & (Yn | qa | Nn)) === 0)
      for (S = 0; S < /** @type {Source[]} */
      Ta.length; S++)
        ud(
          Ta[S],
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
      Ta !== null && (r === null ? r = Ta : r.push(.../** @type {Source[]} */
      Ta));
    }
    return (n.f & Or) !== 0 && (n.f ^= Or), p;
  } catch (b) {
    return ju(b);
  } finally {
    n.f ^= Go, ga = t, ya = a, Ta = r, $t = s, er = o, Ns(l), Ha = i, fs = c;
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
  if (a === null && (t.f & Yn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ga === null || !Yo.call(ga, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Oa) !== 0 && (o.f ^= Oa, o.f &= ~vs), o.v !== Cn && yi(o), o.ac !== null && nr(() => {
      o.ac.abort(_o), o.ac = null, An(o, Nn);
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
    An(n, Ln);
    var a = Gt, r = Bo;
    Gt = n, Bo = (t & (Ca | _r)) === 0;
    try {
      (t & (za | Au)) !== 0 ? Rv(n) : Ti(n), ad(n);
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
  var t = n.f, a = (t & Yn) !== 0;
  if ($t !== null && !Ha) {
    var r = Gt !== null && (Gt.f & xa) !== 0;
    if (!r && (er === null || !er.has(n))) {
      var s = $t.deps;
      if (($t.f & Go) !== 0)
        n.rv < os && (n.rv = os, ga === null && s !== null && s[ya] === n ? ya++ : ga === null ? ga = [n] : ga.push(n));
      else {
        $t.deps ??= [], Yo.call($t.deps, n) || $t.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [$t] : Yo.call(o, $t) || o.push($t);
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
      return ((l.f & Ln) === 0 && l.reactions !== null || vd(l)) && (i = xi(l)), us.set(l, i), i;
    }
    var c = (l.f & Oa) === 0 && !Ha && $t !== null && (Bo || ($t.f & Oa) !== 0), u = (l.f & ps) === 0;
    So(l) && (c && (l.f |= Oa), Wu(l)), c && !u && (Yu(l), fd(l));
  }
  if (Ba?.has(n))
    return Ba.get(n);
  if ((n.f & Or) !== 0)
    throw n.v;
  return n.v;
}
function fd(n) {
  if (n.f |= Oa, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Yn) !== 0 && (t.f & Oa) === 0 && (Yu(
        /** @type {Derived} */
        t
      ), fd(
        /** @type {Derived} */
        t
      ));
}
function vd(n) {
  if (n.v === Cn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (us.has(t) || (t.f & Yn) !== 0 && vd(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function pn(n) {
  var t = Ha;
  try {
    return Ha = !0, n();
  } finally {
    Ha = t;
  }
}
const Cv = ["touchstart", "touchmove"];
function Lv(n) {
  return Cv.includes(n);
}
const ao = Symbol("events"), hd = /* @__PURE__ */ new Set(), Zl = /* @__PURE__ */ new Set();
function gd(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Ql.call(t, o), !o.cancelBubble)
      return nr(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Fa(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function Nv(n, t, a, r = {}) {
  var s = gd(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Ot(n, t, a, r, s) {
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
    var d = $t, p = Gt;
    La(null), tr(null);
    try {
      for (var h, w = []; o !== null && o !== t; ) {
        try {
          var S = o[ao]?.[r];
          S != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && S.call(o, n);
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
      n[ao] = t, delete n.currentTarget, La(d), tr(p);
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
  var a = (t & Cu) !== 0, r = (t & Jf) !== 0, s, o = !n.startsWith("<!>");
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
  var r = !n.startsWith("<!>"), s = (t & Cu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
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
      ), p = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      js(d, p);
    } else
      js(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Jn(n, t) {
  return /* @__PURE__ */ jv(n, t, "svg");
}
function fn(n = "") {
  {
    var t = pr(n + "");
    return js(t, t), t;
  }
}
function ea() {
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
function N(n, t) {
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
        Nt({});
        var S = (
          /** @type {ComponentContext} */
          Vn
        );
        o && (S.c = o), s && (r.$$events = s), $l = l, c = n(w, r) || {}, $l = !0, It();
      },
      i
    );
    var p = /* @__PURE__ */ new Set(), h = (w) => {
      for (var S = 0; S < w.length; S++) {
        var b = w[S];
        if (!p.has(b)) {
          p.add(b);
          var g = Lv(b);
          for (const E of [t, document]) {
            var y = Ro.get(E);
            y === void 0 && (y = /* @__PURE__ */ new Map(), Ro.set(E, y));
            var k = y.get(b);
            k === void 0 ? (E.addEventListener(b, Ql, { passive: g }), y.set(b, 1)) : y.set(b, k + 1);
          }
        }
      }
    };
    return h(cl(hd)), Zl.add(h), () => {
      for (var w of p)
        for (const g of [t, document]) {
          var S = (
            /** @type {Map<string, number>} */
            Ro.get(g)
          ), b = (
            /** @type {number} */
            S.get(w)
          );
          --b == 0 ? (g.removeEventListener(w, Ql), S.delete(w), S.size === 0 && Ro.delete(g)) : S.set(w, b);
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
          effect: Ra(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Ra(() => a(this.anchor))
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
function q(n, t, a = !1) {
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
function ja(n, t) {
  return t;
}
function Uv(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let p = t[i];
    ds(
      p,
      () => {
        if (o) {
          if (o.pending.delete(p), o.done.add(p), o.pending.size === 0) {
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
function kt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & Ou) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(pr());
  }
  var d = null, p = /* @__PURE__ */ bo(() => {
    var E = a();
    return (
      /** @type {V[]} */
      il(E) ? E : E == null ? [] : cl(E)
    );
  }), h, w = /* @__PURE__ */ new Map(), S = !0;
  function b(E) {
    (k.effect.f & xa) === 0 && (k.pending.delete(E), k.fallback = d, Wv(k, h, l, t, r), d !== null && (h.length === 0 ? (d.f & Qa) === 0 ? Jo(d) : (d.f ^= Qa, ro(d, null, l)) : ds(d, () => {
      d = null;
    })));
  }
  function g(E) {
    k.pending.delete(E);
  }
  var y = Ws(() => {
    h = /** @type {V[]} */
    e(p);
    for (var E = h.length, z = /* @__PURE__ */ new Set(), I = (
      /** @type {Batch} */
      Kt
    ), T = td(), R = 0; R < E; R += 1) {
      var O = h[R], L = r(O, R), P = S ? null : i.get(L);
      P ? (P.v && Is(P.v, O), P.i && Is(P.i, R), T && I.unskip_effect(P.e)) : (P = Yv(
        i,
        S ? l : oc ??= pr(),
        O,
        L,
        R,
        s,
        t,
        a
      ), S || (P.e.f |= Qa), i.set(L, P)), z.add(L);
    }
    if (E === 0 && o && !d && (S ? d = Ra(() => o(l)) : (d = Ra(() => o(oc ??= pr())), d.f |= Qa)), E > z.size && Rf(), !S)
      if (w.set(I, z), T) {
        for (const [Y, j] of i)
          z.has(Y) || I.skip_effect(j.e);
        I.oncommit(b), I.ondiscard(g);
      } else
        b(I);
    e(p);
  }), k = { effect: y, items: i, pending: w, outrogroups: null, fallback: d };
  S = !1;
}
function $s(n) {
  for (; n !== null && (n.f & Ca) === 0; )
    n = n.next;
  return n;
}
function Wv(n, t, a, r, s) {
  var o = (r & Hf) !== 0, l = t.length, i = n.items, c = $s(n.effect.first), u, d = null, p, h = [], w = [], S, b, g, y;
  if (o)
    for (y = 0; y < l; y += 1)
      S = t[y], b = s(S, y), g = /** @type {EachItem} */
      i.get(b).e, (g.f & Qa) === 0 && (g.nodes?.a?.measure(), (p ??= /* @__PURE__ */ new Set()).add(g));
  for (y = 0; y < l; y += 1) {
    if (S = t[y], b = s(S, y), g = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const P of n.outrogroups)
        P.pending.delete(g), P.done.delete(g);
    if ((g.f & ia) !== 0 && (Jo(g), o && (g.nodes?.a?.unfix(), (p ??= /* @__PURE__ */ new Set()).delete(g))), (g.f & Qa) !== 0)
      if (g.f ^= Qa, g === c)
        ro(g, null, a);
      else {
        var k = d ? d.next : c;
        g === n.effect.last && (n.effect.last = g.prev), g.prev && (g.prev.next = g.next), g.next && (g.next.prev = g.prev), Tr(n, d, g), Tr(n, g, k), ro(g, k, a), d = g, h = [], w = [], c = $s(d.next);
        continue;
      }
    if (g !== c) {
      if (u !== void 0 && u.has(g)) {
        if (h.length < w.length) {
          var E = w[0], z;
          d = E.prev;
          var I = h[0], T = h[h.length - 1];
          for (z = 0; z < h.length; z += 1)
            ro(h[z], E, a);
          for (z = 0; z < w.length; z += 1)
            u.delete(w[z]);
          Tr(n, I.prev, T.next), Tr(n, d, I), Tr(n, T, E), c = E, d = T, y -= 1, h = [], w = [];
        } else
          u.delete(g), ro(g, c, a), Tr(n, g.prev, g.next), Tr(n, g, d === null ? n.effect.first : d.next), Tr(n, d, g), d = g;
        continue;
      }
      for (h = [], w = []; c !== null && c !== g; )
        (u ??= /* @__PURE__ */ new Set()).add(c), w.push(c), c = $s(c.next);
      if (c === null)
        continue;
    }
    (g.f & Qa) === 0 && h.push(g), d = g, c = $s(g.next);
  }
  if (n.outrogroups !== null) {
    for (const P of n.outrogroups)
      P.pending.size === 0 && (ei(n, cl(P.done)), n.outrogroups?.delete(P));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var R = [];
    if (u !== void 0)
      for (g of u)
        (g.f & ia) === 0 && R.push(g);
    for (; c !== null; )
      (c.f & ia) === 0 && c !== n.fallback && R.push(c), c = $s(c.next);
    var O = R.length;
    if (O > 0) {
      var L = (r & Ou) !== 0 && l === 0 ? a : null;
      if (o) {
        for (y = 0; y < O; y += 1)
          R[y].nodes?.a?.measure();
        for (y = 0; y < O; y += 1)
          R[y].nodes?.a?.fix();
      }
      Uv(n, R, L);
    }
  }
  o && Fa(() => {
    if (p !== void 0)
      for (g of p)
        g.nodes?.a?.apply();
  });
}
function Yv(n, t, a, r, s, o, l, i) {
  var c = (l & Ff) !== 0 ? (l & qf) === 0 ? /* @__PURE__ */ _v(a, !1, !1) : hs(a) : null, u = (l & Bf) !== 0 ? hs(s) : null;
  return {
    v: c,
    i: u,
    e: Ra(() => (o(t, c ?? a, u ?? s, i), () => {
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
        var { position: u, width: d, height: p } = getComputedStyle(n);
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
          }, h.position = "absolute", h.width = d, h.height = p;
          var w = n.getBoundingClientRect();
          if (o.left !== w.left || o.top !== w.top) {
            var S = `translate(${o.left - w.left}px, ${o.top - w.top}px)`;
            h.transform = h.transform ? `${h.transform} ${S}` : S;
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
  var s = (n & Gf) !== 0, o = (n & Xf) !== 0, l = s && o, i = (n & Vf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, p = t.style.overflow, h, w;
  function S() {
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
        S(),
        w,
        1,
        () => {
          Po(t, "introstart");
        },
        () => {
          Po(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = p;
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
        S(),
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
  }, g = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Gt
  );
  if ((g.nodes.t ??= []).push(b), s && $l) {
    var y = i;
    if (!y) {
      for (var k = (
        /** @type {Effect | null} */
        g.parent
      ); k && (k.f & br) !== 0; )
        for (; (k = k.parent) && (k.f & za) === 0; )
          ;
      y = !k || (k.f & ps) !== 0;
    }
    y && Us(() => {
      pn(() => b.in());
    });
  }
}
function Zo(n, t, a, r, s, o) {
  var l = r === 1;
  if (Ss(t)) {
    var i, c = !1;
    return Fa(() => {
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
  const { delay: u = 0, css: d, tick: p, easing: h = Jv } = t;
  var w = [];
  if (l && a === void 0 && (p && p(0, 1), d)) {
    var S = lc(d(0, 1));
    w.push(S, S);
  }
  var b = () => 1 - r, g = n.animate(w, { duration: u, fill: "forwards" });
  return g.onfinish = () => {
    g.cancel(), s();
    var y = a?.t() ?? 1 - r;
    a?.abort();
    var k = r - y, E = (
      /** @type {number} */
      t.duration * Math.abs(k)
    ), z = [];
    if (E > 0) {
      var I = !1;
      if (d)
        for (var T = Math.ceil(E / 16.666666666666668), R = 0; R <= T; R += 1) {
          var O = y + k * h(R / T), L = lc(d(O, 1 - O));
          z.push(L), I ||= L.overflow === "hidden";
        }
      I && (n.style.overflow = "hidden"), b = () => {
        var P = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          g.currentTime
        );
        return y + k * h(P / E);
      }, p && Xv(() => {
        if (g.playState !== "running") return !1;
        var P = b();
        return p(P, 1 - P), !0;
      });
    }
    g = n.animate(z, { duration: E, fill: "forwards" }), g.onfinish = () => {
      b = () => r, p?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      g && (g.cancel(), g.effect = null, g.onfinish = Zt);
    },
    deactivate: () => {
      o = Zt;
    },
    reset: () => {
      r === 0 && p?.(1, 0);
    },
    t: () => b()
  };
}
function Rn(n, t, a) {
  Us(() => {
    var r = pn(() => t(n, a?.()) || {});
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
function Ge(n, t, a, r, s, o) {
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
function Vt(n, t, a, r) {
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
function he(n, t, a, r) {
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
  pn(t) == null && n.value && (a(kl(n) ? Sl(n.value) : n.value), Kt !== null && r.add(Kt)), ko(() => {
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
  pn(t) == null && a(n.checked), ko(() => {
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
  Us(() => (pn(() => a(n[t])), r));
}
function Ml(n, t) {
  return n === t || n?.[Cr] === t;
}
function Kn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Vn.r
  ), o = (
    /** @type {Effect} */
    Gt
  );
  return Us(() => {
    var l, i;
    return ko(() => {
      l = i, i = [], pn(() => {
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
    if (t === Cr || t === Ru) return !1;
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
function ae(n, t, a, r) {
  var s = !0, o = (a & Yf) !== 0, l = (a & Kf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ ho(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? pn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let p;
  if (o) {
    var h = Cr in n || Ru in n;
    p = zr(n, t)?.set ?? (h && t in n ? (z) => n[t] = z : void 0);
  }
  var w, S = !1;
  o ? [w, S] = sv(() => (
    /** @type {V} */
    n[t]
  )) : w = /** @type {V} */
  n[t], w === void 0 && r !== void 0 && (w = d(), p && (Lf(), p(w)));
  var b;
  if (b = () => {
    var z = (
      /** @type {V} */
      n[t]
    );
    return z === void 0 ? d() : (c = !0, z);
  }, (a & Wf) === 0)
    return b;
  if (p) {
    var g = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(z, I) {
        return arguments.length > 0 ? ((!I || g || S) && p(I ? b() : z), z) : b();
      })
    );
  }
  var y = !1, k = ((a & Uf) !== 0 ? ho : bo)(() => (y = !1, b()));
  o && e(k);
  var E = (
    /** @type {Effect} */
    Gt
  );
  return (
    /** @type {() => V} */
    (function(z, I) {
      if (arguments.length > 0) {
        const T = I ? e(k) : o ? Wt(z) : z;
        return m(k, T), y = !0, i !== void 0 && (i = T), z;
      }
      return yr && y || (E.f & xa) !== 0 ? k.v : e(k);
    })
  );
}
function wn(n) {
  Vn === null && zu(), zt(() => {
    const t = pn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function dh(n) {
  Vn === null && zu(), wn(() => () => pn(n));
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
let Pa = { ...gr };
function hh() {
  return Pa;
}
function El(n) {
  Pa = mh(n), zi();
  for (const t of ni) t(Pa);
  return Pa;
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
    r: Un(oo(n.r, t.r), 0, 255),
    g: Un(oo(n.g, t.g), 0, 255),
    b: Un(oo(n.b, t.b), 0, 255),
    a: Un(oo(n.a, t.a), 0, 1)
  };
}
function mh(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(gr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = ph(t[r], s) : a[r] = oo(t[r], s);
  return a;
}
function Ea({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Tn(r, 3)})`;
}
function Tn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function fc(n, t) {
  const a = 0.4 + Un(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Un(t, 0, 100) / 100) };
}
function vc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Un(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Un(o ** (0.1 + Un(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const wh = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function _h(n, t, a) {
  const r = Un(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let w = 0; w <= u; w++) {
    const S = w / u * (Math.PI / 2);
    d.push([l * Math.cos(S) ** (2 / r), l * Math.sin(S) ** (2 / r)]);
  }
  const p = [], h = (w, S, b, g) => {
    let y = Math.atan2(w, -S);
    y < 0 && (y += Math.PI * 2);
    let k = Math.atan2(g, b);
    k < 0 && (k += Math.PI * 2);
    const E = Tn(vc(k, a), 3);
    p.push(`rgba(255, 255, 255, ${E}) ${Tn(y / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [w, S, b] of wh)
    for (let g = 0; g <= u; g++) {
      const [y, k] = d[b ? u - g : g];
      h(w * (i + y), S * (c + k), w * y ** (r - 1), -S * k ** (r - 1));
    }
  return p.push(`rgba(255, 255, 255, ${Tn(vc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${p.join(", ")})`;
}
function zi() {
  const n = Pa, t = document.documentElement.style, a = fc(n.refFresnelRange, n.refFresnelHardness), r = fc(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Tn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Tn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Ea(n.tint)), t.setProperty("--glass-tint-light", Ea(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Ea(n.sheet)), t.setProperty("--glass-tint-sheet-light", Ea(n.sheetLight)), t.setProperty("--glass-ctl-dark", Ea(n.control)), t.setProperty("--glass-ctl-light", Ea(n.controlLight)), t.setProperty("--glass-text-dark", Ea(n.ink)), t.setProperty("--glass-text-light", Ea(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Ea(n.tally)), t.setProperty("--glass-tint-tally-light", Ea(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Ea(n.tallyInk)), t.setProperty("--glass-text-tally-light", Ea(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Tn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Tn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Tn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Tn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Tn(n.shadowX)}px ${Tn(-n.shadowY)}px ${Tn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Tn(Un(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Tn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Tn(Math.log2(Un(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Tn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${Tn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Tn(Un(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Tn(r.width)}px`), t.setProperty("--glass-glare-blur", `${Tn(r.blur)}px`);
}
function Un(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function bh(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const yh = 0.75;
function xh(n, t, a) {
  const r = n / 2, s = t / 2, o = Un(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, w) => bh(h - r, w - s, r, s, l, o), d = 256, p = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const w = 1 - h / d, S = Math.asin(Un(w * w, 0, 1)), b = Math.asin(Un(Math.sin(S) / c, 0, 1));
    p[h] = Math.tan(S - b) * i;
  }
  return (h, w) => {
    const S = Math.max(-u(h, w), yh);
    if (S >= i) return null;
    const b = p[Math.round(S / i * d)];
    if (b === 0) return null;
    const g = 0.75, y = u(h + g, w) - u(h - g, w), k = u(h, w + g) - u(h, w - g), E = Math.hypot(y, k);
    if (E === 0) return null;
    const z = -b / E;
    return { dx: y * z, dy: k * z };
  };
}
function kh(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, p = new Float32Array(d), h = new Float32Array(d);
  let w = 0;
  for (let b = 0; b < o; b++)
    for (let g = 0; g < s; g++) {
      const y = r((g + 0.5) / a, (b + 0.5) / a);
      if (!y) continue;
      const k = b * s + g;
      p[k] = y.dx, h[k] = y.dy;
      const E = Math.hypot(y.dx, y.dy);
      E > w && (w = E);
    }
  const S = w > 0 ? 127 / w : 0;
  for (let b = 0; b < d; b++) {
    const g = b * 4;
    u[g] = 128 + Un(Math.round(p[b] * S), -127, 127), u[g + 1] = 128 + Un(Math.round(h[b] * S), -127, 127), u[g + 2] = 128, u[g + 3] = 255;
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
  const p = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", Pa.blurEdge ? "" : d), n.style.setProperty("--glass-post", Pa.blurEdge ? d : "");
  }
  function w() {
    const I = getComputedStyle(n), T = I.borderTopLeftRadius, R = Number.parseFloat(I.getPropertyValue("--glass-roundness"));
    return {
      ...Pa,
      shapeRadius: T.endsWith("px") ? Number.parseFloat(T) : Pa.shapeRadius,
      shapeRoundness: R ? 2 ** R : Pa.shapeRoundness
    };
  }
  function S() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", _h(r, s, w()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const I = w(), T = kh(r, s, o, xh(r, s, I)), R = I.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + Al(T.scale * (1 + R), Tl[0], "r") + Al(T.scale, Tl[1], "g") + Al(T.scale * (1 - R), Tl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const O = getComputedStyle(n).backdropFilter.includes("url(");
    O || (d = "", h()), n.classList.toggle("bends", O), u = c.map((L) => Pa[L]).join(" ");
  }
  function g() {
    p || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const y = new ResizeObserver(([I]) => {
    const T = I.borderBoxSize?.[0], R = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(I.contentRect.width), h: Math.round(I.contentRect.height) };
    R.w === r && R.h === s || (r = R.w, s = R.h, S(), g());
  });
  y.observe(n);
  let k = null;
  function E() {
    k?.removeEventListener("change", E), o = devicePixelRatio, k = matchMedia(`(resolution: ${o}dppx)`), k.addEventListener("change", E), g();
  }
  E();
  const z = gh(() => {
    S(), c.map((I) => Pa[I]).join(" ") !== u ? g() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), z(), y.disconnect(), k.removeEventListener("change", E), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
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
function Ci(n) {
  return localStorage.setItem(bd, n), xd(n);
}
var Rh = /* @__PURE__ */ Jn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Ph = /* @__PURE__ */ Jn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), zh = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ai(n, t) {
  Nt(t, !0);
  let a = /* @__PURE__ */ J(Wt(Oi()));
  const r = /* @__PURE__ */ B(() => e(a) === "dark" ? "White background" : "Black background");
  var s = zh(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Rh();
      _(u, d);
    }, c = (u) => {
      var d = Ph();
      _(u, d);
    };
    q(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  D(() => {
    he(s, "title", e(r)), he(s, "aria-label", e(r));
  }), V("click", s, () => m(a, Ci(e(a) === "dark" ? "light" : "dark"), !0)), _(n, s), It();
}
Bt(["click"]);
var Oh = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), Ch = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Eo(n, t) {
  Nt(t, !0);
  let a = ae(t, "title", 3, "Add photos"), r = ae(t, "children", 3, void 0), s = ae(t, "wide", 3, !1), o = ae(t, "height", 15, 0);
  var l = Ch();
  let i;
  var c = f(l), u = f(c), d = f(u), p = v(u, 2), h = f(p);
  {
    var w = (y) => {
      var k = ea(), E = Ke(k);
      Mo(E, r), _(y, k);
    }, S = (y) => {
      var k = Oh(), E = f(k);
      D(() => N(E, a())), _(y, k);
    };
    q(h, (y) => {
      r() ? y(w) : y(S, -1);
    });
  }
  var b = v(p, 2), g = f(b);
  ai(g, {}), Rn(c, (y) => Pn?.(y)), Us(() => Ir(c, "clientHeight", o)), D(() => i = Ge(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), V("click", d, () => location.assign("/")), _(n, l), It();
}
Bt(["click"]);
const Lh = (n) => `lists-${n}`, Nh = "X-Keep", Ih = "X-Stay", hl = 1 / 0, To = (n) => n === hl ? "full" : String(n), kd = (n) => n === "full" ? hl : Number(n), Dh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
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
const Ps = [768, 1536], Sd = 0.9, gn = globalThis.document?.documentElement.dataset.hosted !== void 0, ls = globalThis.document?.documentElement.dataset.hosted === "out", Li = /* @__PURE__ */ new Set();
function qh(n = []) {
  for (const t of n) Li.add(t);
}
const Ni = (n, t) => `/${n}/${t}.webp${Li.has(t) ? "?hidden" : ""}`, Es = (n, t = gn) => t ? `/p/384/${n}` : Ni("t", n), hc = (n, t = gn) => t ? `/p/160/${n}` : Ni("t", n), ns = (n) => Ps.find((t) => n * Sd <= t) ?? Ps[Ps.length - 1], Qo = (n, t = 1 / 0, a = gn) => a ? `/p/${ns(t)}/${n}` : Ni(ns(t) === Ps[0] ? "m" : "d", n), Md = Ps[Ps.length - 1], Uh = (n) => n * Sd > Md, Wh = (n, t = gn) => t ? `/p/full/${n}` : `/x/${n}.avif${Li.has(n) ? "?hidden" : ""}`;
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
async function la(n, t = {}) {
  const a = await fetch(ri(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && qh(r.hidden), r;
}
async function ha(n, t) {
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
  photos: (n) => la("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => la("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => la("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => la("/api/triage/counts", { ...gc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => la("/api/triage/files"),
  screen: (n, t = {}) => la("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => la("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => la("/api/triage/page", { ...gc(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => la("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => ha("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => ha("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => ha("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => ha("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => la("/api/people"),
  faces: (n) => la("/api/people/faces", n),
  name: (n) => ha("/api/people", n),
  // The grid's, on both sites: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => ha("/api/people/in", { photos: n }),
  notIn: (n, t) => ha("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => ha("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => la("/api/out", n),
  hide: (n, t) => ha("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => ha("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => ha("/api/take-out", { photos: n, out: t }),
  // The hosted site's: who else may see some of it, how many photographs some people are in, and a change.
  accounts: () => la("/api/accounts"),
  accountPhotos: (n) => la("/api/accounts/count", { person: n }),
  account: (n) => ha("/api/accounts", n),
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
  revealPhoto: (n) => ha("/api/reveal", { id: n }),
  revealOrigin: (n) => ha("/api/reveal", { origin: n }),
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
  rebuildStatus: () => la("/api/triage/rebuild")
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
function ta(n) {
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
  Nt(t, !0);
  let a = ae(t, "busy", 3, !1);
  const r = Date.now() / 1e3, s = /* @__PURE__ */ B(() => t.devices.filter((p) => !p.here)), o = /* @__PURE__ */ B(() => [
    ...t.devices.filter((p) => p.here),
    ...e(s)
  ]), l = (p) => new Date(p * 1e3).toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  var i = ea(), c = Ke(i);
  {
    var u = (p) => {
      var h = tg(), w = Ke(h);
      kt(w, 21, () => e(o), (g) => g.id, (g, y) => {
        var k = $h(), E = f(k), z = f(E), I = v(z), T = f(I), R = v(E, 2);
        {
          var O = (L) => {
            var P = Qh();
            D(() => {
              P.disabled = a(), he(P, "aria-label", `Sign out ${(e(y).device || "the unknown device") ?? ""}`);
            }), V("click", P, () => t.onend(e(y))), _(L, P);
          };
          q(R, (L) => {
            e(y).here || L(O);
          });
        }
        D(
          (L, P) => {
            N(z, `${(e(y).device || "Unknown device") ?? ""} `), N(T, `${L ?? ""} · signed in ${P ?? ""}`);
          },
          [
            () => e(y).here ? "This device" : `Last used ${Jh(e(y).used, r)}`,
            () => l(e(y).started)
          ]
        ), _(g, k);
      });
      var S = v(w, 2);
      {
        var b = (g) => {
          var y = eg(), k = f(y);
          D(() => {
            y.disabled = a(), N(k, e(s).length < t.devices.length ? "Sign out all other devices" : "Sign out everywhere");
          }), V("click", y, function(...E) {
            t.onendall?.apply(this, E);
          }), _(g, y);
        };
        q(S, (g) => {
          e(s).length > 1 && g(b);
        });
      }
      _(p, h);
    }, d = (p) => {
      var h = ng();
      _(p, h);
    };
    q(c, (p) => {
      t.devices.length ? p(u) : p(d, -1);
    });
  }
  _(n, i), It();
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
  Nt(t, !0);
  let a = ae(t, "account", 3, null), r = ae(t, "busy", 3, !1), s = ae(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ J(Wt(o?.name ?? "")), i = /* @__PURE__ */ J(Wt(o?.people.filter(($) => t.people.some((ye) => ye.id === $)) ?? [])), c = /* @__PURE__ */ J(Wt(o?.unsure ?? !1)), u = /* @__PURE__ */ J(Wt(o ? "" : wc())), d = /* @__PURE__ */ J(
    null
    // how many photographs that is: `{sure, all}`
  );
  const p = /* @__PURE__ */ B(() => e(i).join(",")), h = /* @__PURE__ */ B(() => e(u) !== "" && e(u).length < t.shortest), w = /* @__PURE__ */ B(() => $a(e(l)) && e(i).length && !e(h) && (o || e(u))), S = ($) => `${ft($)} ${$ === 1 ? "photo" : "photos"}`;
  zt(() => {
    const $ = e(p);
    if (m(d, null), !$) return;
    let ye = !0;
    return Yt.accountPhotos($).then(
      (ce) => ye && m(d, ce),
      () => {
      }
      // the number is only not shown
    ), () => ye = !1;
  });
  const b = ($) => m(
    i,
    e(i).includes($) ? e(i).filter((ye) => ye !== $) : [...e(i), $],
    !0
  );
  function g($) {
    $.preventDefault(), !(!e(w) || r()) && t.onsave({
      ...o && { id: o.id },
      name: $a(e(l)),
      people: e(i),
      unsure: e(c),
      ...e(u) && { password: e(u) }
    });
  }
  var y = ug(), k = f(y), E = v(f(k), 2);
  dl(E, !o);
  var z = v(k, 2), I = v(f(z), 2);
  kt(I, 21, () => t.people, ($) => $.id, ($, ye) => {
    const ce = /* @__PURE__ */ B(() => e(i).includes(e(ye).id));
    var me = lg();
    let Je;
    var $e = f(me), We = v($e), Oe = f(We);
    D(
      (Ze) => {
        he(me, "aria-pressed", e(ce)), Je = Ge(me, 1, "svelte-1wjmhws", null, Je, { on: e(ce) }), N($e, e(ye).name), N(Oe, Ze);
      },
      [
        () => ft(e(c) ? e(ye).all : e(ye).sure)
      ]
    ), V("click", me, () => b(e(ye).id)), _($, me);
  });
  var T = v(I, 2), R = f(T), O = v(R, 2), L = f(O), P = v(T, 2), Y = f(P);
  {
    var j = ($) => {
      var ye = fn("Choose one or more people. A photo is shown if any of them is in it.");
      _($, ye);
    }, W = ($) => {
      var ye = ig(), ce = Ke(ye), me = v(ce);
      D(
        (Je) => {
          N(ce, `They will see ${Je ?? ""}. `), he(me, "href", `/?person=${e(p) ?? ""}`);
        },
        [
          () => S(e(c) ? e(d).all : e(d).sure)
        ]
      ), _($, ye);
    }, H = ($) => {
      var ye = fn(" ");
      _($, ye);
    };
    q(Y, ($) => {
      e(i).length ? e(d) ? $(W, 1) : $(H, -1) : $(j);
    });
  }
  var se = v(z, 2), ie = f(se), Z = f(ie), re = v(ie, 2), pe = f(re), G = v(pe, 2), K = v(se, 2);
  let ee;
  var X = f(K), ue = v(K, 2);
  {
    var Se = ($) => {
      var ye = cg(), ce = f(ye);
      D(() => N(ce, s())), _($, ye);
    };
    q(ue, ($) => {
      s() && $(Se);
    });
  }
  var de = v(ue, 2), fe = f(de), we = f(fe), Le = v(fe, 2);
  D(
    ($) => {
      N(L, `Include matches that are less sure${$ ?? ""} `), N(Z, o ? "New password" : "Password"), he(pe, "placeholder", o ? "Unchanged" : ""), ee = Ge(K, 1, "svelte-1wjmhws", null, ee, { failed: e(h) }), N(X, `At least ${t.shortest ?? ""} characters${o && e(u) ? ". It signs them out everywhere, until they use the new one" : ""}.`), fe.disabled = !e(w) || r(), N(we, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${ft(e(d).all - e(d).sure)} more` : ""
    ]
  ), Ot("submit", y, g), gs(E, () => e(l), ($) => m(l, $)), oh(R, () => e(c), ($) => m(c, $)), gs(pe, () => e(u), ($) => m(u, $)), V("click", G, () => m(u, wc(), !0)), V("click", Le, function(...$) {
    t.oncancel?.apply(this, $);
  }), _(n, y), It();
}
Bt(["click"]);
var dg = /* @__PURE__ */ M('<p class="ended svelte-9lrgvc"> </p>'), fg = /* @__PURE__ */ M('<div role="status"><!></div>'), vg = /* @__PURE__ */ M('<p class="failed svelte-9lrgvc" role="alert"> </p>'), hg = /* @__PURE__ */ M('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To try it yourself, use a private window. Signing in as them here removes the photos kept on this device.</p></section>'), gg = /* @__PURE__ */ M('<p class="svelte-9lrgvc">Loading…</p>'), pg = /* @__PURE__ */ M('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), mg = /* @__PURE__ */ M("<button>New account</button>"), wg = /* @__PURE__ */ M('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!>', 1), _g = /* @__PURE__ */ M('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>Change</button> <button>Remove</button></div> <!> <!>', 1), bg = /* @__PURE__ */ M('<li class="svelte-9lrgvc"><!></li>'), yg = /* @__PURE__ */ M(
  `<!> <ul class="svelte-9lrgvc"><li class="svelte-9lrgvc"><div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc">You</strong><span class="svelte-9lrgvc">All your photos</span></div></div> <!> <!></li> <!></ul> <p class="after svelte-9lrgvc">A device you sign out can no longer load anything from the gallery. The photos it keeps are locked the next
      time it reaches the gallery. Until then, someone who can unlock the device can still see those.</p>`,
  1
), xg = /* @__PURE__ */ M('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function kg(n, t) {
  Nt(t, !0);
  const a = (j, W = Zt) => {
    var H = fg(), se = f(H);
    {
      var ie = (Z) => {
        var re = dg(), pe = f(re);
        D(() => N(pe, e(u).said)), _(Z, re);
      };
      q(se, (Z) => {
        e(u)?.id === W() && Z(ie);
      });
    }
    _(j, H);
  };
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(""), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), c = /* @__PURE__ */ J(!1), u = /* @__PURE__ */ J(null);
  const d = (j) => `${ft(j)} ${j === 1 ? "photo" : "photos"}`, p = location.origin;
  wn(async () => {
    try {
      m(r, await Yt.accounts());
    } catch (j) {
      m(s, bc(j, 0), !0);
    }
  });
  async function h(j) {
    if (e(o)) return !1;
    m(o, !0), m(s, "");
    try {
      return m(r, await Yt.account(j)), !0;
    } catch (W) {
      return m(s, bc(W, e(r).shortest), !0), !1;
    } finally {
      m(o, !1);
    }
  }
  async function w(j) {
    await h({ action: "save", ...j }) && (m(l, null), m(c, !1), m(i, j.password ? { name: j.name, password: j.password } : null), scrollTo(0, 0));
  }
  function S(j) {
    m(s, ""), m(u, null), m(i, null), m(l, j, !0);
  }
  async function b(j) {
    confirm(`Remove ${j.name}? They are signed out and their password stops working.`) && (m(i, null), m(u, null), await h({ action: "remove", id: j.id }));
  }
  async function g(j, W) {
    if (m(u, null), !await h({
      action: "sign-out",
      ...W ? { session: W.id } : j && { id: j.id }
    })) return;
    const H = W ? W.device || "The device" : j ? `${j.name}, on every device,` : "Every other device", se = j ? "Their password still works. To keep them out, change it or remove the account." : "Your password still works. If somebody else may know it, change it on your computer.";
    m(u, { id: j?.id ?? "", said: `${H} is signed out. ${se}` });
  }
  async function y() {
    try {
      await navigator.clipboard.writeText(Zh(p, e(i).password)), m(c, !0);
    } catch {
      m(s, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var k = xg(), E = Ke(k);
  Eo(E, { title: "Accounts" });
  var z = v(E, 2), I = f(z);
  {
    var T = (j) => {
      var W = vg(), H = f(W);
      D(() => N(H, e(s))), _(j, W);
    };
    q(I, (j) => {
      e(s) && !e(l) && j(T);
    });
  }
  var R = v(I, 2);
  {
    var O = (j) => {
      var W = hg(), H = f(W), se = f(H), ie = v(H, 4), Z = v(f(ie), 2), re = f(Z), pe = v(Z, 4), G = f(pe), K = v(ie, 2), ee = f(K), X = f(ee), ue = v(ee, 2);
      D(() => {
        N(se, `${e(i).name ?? ""} can sign in now`), N(re, p), N(G, e(i).password), N(X, e(c) ? "Copied" : "Copy both");
      }), V("click", ee, y), V("click", ue, () => m(i, null)), _(j, W);
    };
    q(R, (j) => {
      e(i) && j(O);
    });
  }
  var L = v(R, 2);
  {
    var P = (j) => {
      var W = ea(), H = Ke(W);
      {
        var se = (ie) => {
          var Z = gg();
          _(ie, Z);
        };
        q(H, (ie) => {
          e(s) || ie(se);
        });
      }
      _(j, W);
    }, Y = (j) => {
      var W = yg(), H = Ke(W);
      {
        var se = (ee) => {
          var X = pg();
          _(ee, X);
        }, ie = (ee) => {
          var X = wg(), ue = Ke(X), Se = v(f(ue), 2);
          {
            var de = (Le) => {
              var $ = mg();
              V("click", $, () => S("new")), _(Le, $);
            };
            q(Se, (Le) => {
              e(l) !== "new" && Le(de);
            });
          }
          var fe = v(ue, 4);
          {
            var we = (Le) => {
              Sc(Le, {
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
            q(fe, (Le) => {
              e(l) === "new" && Le(we);
            });
          }
          _(ee, X);
        };
        q(H, (ee) => {
          e(r).people.length ? ee(ie, -1) : ee(se);
        });
      }
      var Z = v(H, 2), re = f(Z), pe = v(f(re), 2);
      yc(pe, {
        get devices() {
          return e(r).devices;
        },
        get busy() {
          return e(o);
        },
        onend: (ee) => g(null, ee),
        onendall: () => g(null, null)
      });
      var G = v(pe, 2);
      a(G, () => "");
      var K = v(re, 2);
      kt(K, 17, () => e(r).accounts, (ee) => ee.id, (ee, X) => {
        var ue = bg(), Se = f(ue);
        {
          var de = (we) => {
            Sc(we, {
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
          }, fe = (we) => {
            var Le = _g(), $ = Ke(Le), ye = f($), ce = f(ye), me = f(ce), Je = v(ce, 2), $e = f(Je), We = v(ye, 2), Oe = v(We, 2), Ze = v($, 2);
            yc(Ze, {
              get devices() {
                return e(X).devices;
              },
              get busy() {
                return e(o);
              },
              onend: (Xe) => g(e(X), Xe),
              onendall: () => g(e(X), null)
            });
            var Ee = v(Ze, 2);
            a(Ee, () => e(X).id), D(
              (Xe, rt) => {
                N(me, e(X).name), N($e, `${Xe ?? ""} · ${rt ?? ""}`), We.disabled = e(o), Oe.disabled = e(o);
              },
              [
                () => Vh(e(X).people, e(r).people) || "Nobody who is still named",
                () => d(e(X).photos)
              ]
            ), V("click", We, () => S(e(X).id)), V("click", Oe, () => b(e(X))), _(we, Le);
          };
          q(Se, (we) => {
            e(l) === e(X).id ? we(de) : we(fe, -1);
          });
        }
        _(ee, ue);
      }), _(j, W);
    };
    q(L, (j) => {
      e(r) === null ? j(P) : j(Y, -1);
    });
  }
  _(n, k), It();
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
const Mc = 2e3, Aa = {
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
}, oi = (n) => `/api/import/t/${n.s}.webp`, Cg = (n) => `/api/import/p/${n.s}.webp`, Lg = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, $o = (n) => Lg[n.hint], Rd = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", li = (n) => n ? mr(n) : "No reliable date";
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
  let a = ae(t, "title", 3, ""), r = ae(t, "middle", 3, !1);
  var s = Dg();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Ig(), p = f(d);
      D(() => N(p, a())), _(u, d);
    };
    q(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  Mo(c, () => t.children), Rn(s, (u) => Pn?.(u)), D(() => o = Ge(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), _(n, s);
}
var jg = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), Fg = /* @__PURE__ */ Jn('<path d="m15 25 6.5 6.5L34 18"></path>'), Bg = /* @__PURE__ */ Jn('<path d="M24 14v13M24 33.5v.1"></path>'), Hg = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), qg = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Ug = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Wg = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), Yg = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Kg = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Gg = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Xg(n, t) {
  Nt(t, !0);
  const a = (i) => {
    var c = jg(), u = f(c);
    D(
      (d) => {
        he(c, "title", t.batch.source), N(u, d);
      },
      [() => pl(t.batch.source)]
    ), _(i, c);
  }, r = /* @__PURE__ */ B(() => t.batch.summary), s = /* @__PURE__ */ B(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ B(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ B(() => [
    [
      "Added",
      ci(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && ta(e(r).bytes)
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
      var u = Gg(), d = Ke(u);
      let p;
      var h = v(f(d));
      {
        var w = (O) => {
          var L = Fg();
          _(O, L);
        }, S = (O) => {
          var L = Bg();
          _(O, L);
        };
        q(h, (O) => {
          e(r).complete ? O(w) : O(S, -1);
        });
      }
      var b = v(d, 2);
      {
        var g = (O) => {
          var L = Hg(), P = v(Ke(L), 2), Y = v(f(P));
          a(Y), _(O, L);
        }, y = (O) => {
          var L = qg(), P = v(Ke(L), 2), Y = f(P);
          a(Y), _(O, L);
        }, k = (O) => {
          var L = Yg(), P = v(Ke(L), 2), Y = f(P), j = v(Y);
          a(j);
          var W = v(j), H = v(P, 2), se = f(H);
          kt(se, 17, () => e(r).problems, (re) => re.name + re.why, (re, pe) => {
            var G = Ug(), K = f(G), ee = f(K), X = v(K, 2), ue = f(X);
            D(() => {
              N(ee, e(pe).name), N(ue, e(pe).why);
            }), _(re, G);
          });
          var ie = v(se, 2);
          {
            var Z = (re) => {
              var pe = Wg(), G = f(pe);
              D((K) => N(G, `and ${K ?? ""} more`), [
                () => ft(e(r).problem_count - e(r).problems.length)
              ]), _(re, pe);
            };
            q(ie, (re) => {
              e(r).problem_count > e(r).problems.length && re(Z);
            });
          }
          D(
            (re) => {
              N(Y, `${re ?? ""} in `), N(W, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ii(e(r).problem_count, "file")]
          ), _(O, L);
        };
        q(b, (O) => {
          e(r).complete ? O(g) : e(r).checked ? O(k, -1) : O(y, 1);
        });
      }
      var E = v(b, 2);
      kt(E, 21, () => e(l), ([O, L]) => O, (O, L) => {
        var P = /* @__PURE__ */ B(() => cs(e(L), 2));
        let Y = () => e(P)[0], j = () => e(P)[1];
        var W = Kg(), H = f(W), se = f(H), ie = v(H), Z = f(ie);
        D(() => {
          N(se, Y()), N(Z, j());
        }), _(O, W);
      });
      var z = v(E, 2), I = f(z), T = v(I, 2), R = f(T);
      D(() => {
        p = Ge(d, 0, "mark svelte-7wjaef", null, p, { bad: !e(r).complete }), N(R, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), V("click", I, function(...O) {
        t.onread?.apply(this, O);
      }), V("click", T, () => {
        t.onread(), location.assign("/");
      }), _(i, u);
    },
    $$slots: { default: !0 }
  }), It();
}
Bt(["click"]);
const pa = (
  /** @type {any} */
  globalThis.photosApp ?? null
), as = [];
pa && addEventListener("photosback", () => {
  const n = as.pop();
  pa.over(as.length), n?.();
});
function Vg(n) {
  const t = () => n();
  return as.push(t), pa.over(as.length), () => {
    const a = as.indexOf(t);
    a < 0 || (as.splice(a, 1), pa.over(as.length));
  };
}
function mo(n) {
  if (pa) return Vg(n);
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
      const p = eo(d);
      i = o[o.indexOf(u > 0 ? p[p.length - 1] : p[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const p = [...a.querySelectorAll("[data-col]")], h = p[p.indexOf(s) + u], w = h ? eo(h) : [];
      i = w.find((S) => S.dataset.current === "true") ?? w[0];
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
  Nt(t, !0);
  let a = ae(t, "items", 19, () => []), r = ae(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), o = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(0);
  zt(() => {
    m(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), m(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), wn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), wn(() => mo(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = Qg();
  Ot("pointerdown", mn, (d) => e(s) && !e(s).contains(d.target) && r()()), Ot("scroll", mn, () => r()()), Ot("blur", mn, () => r()()), Ot("keydown", mn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  kt(c, 21, a, (d) => d.label, (d, p) => {
    var h = Zg(), w = f(h), S = f(w);
    D(() => N(S, e(p).label)), V("click", h, () => i(e(p))), _(d, h);
  }), Kn(c, (d) => m(s, d), () => e(s)), Rn(c, (d) => Pn?.(d)), D(() => u = Vt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), V("keydown", c, function(...d) {
    ml?.apply(this, d);
  }), V("contextmenu", c, (d) => d.preventDefault()), ka(1, c, () => el, () => ({ duration: 140 })), ka(2, c, () => el, () => ({ duration: 90 })), _(n, c), It();
}
Bt(["keydown", "contextmenu", "click"]);
var $g = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), ep = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Rl(n, t) {
  Nt(t, !0);
  let a = ae(t, "no", 3, "Keep reviewing"), r = ae(t, "lasting", 3, !1), s = /* @__PURE__ */ J(void 0);
  zt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = ep(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  Mo(u, () => t.children);
  var d = v(u, 2), p = f(d);
  {
    var h = (g) => {
      var y = $g(), k = f(y);
      D(() => N(k, a())), V("click", y, function(...E) {
        t.onno?.apply(this, E);
      }), _(g, y);
    };
    q(p, (g) => {
      a() && g(h);
    });
  }
  var w = v(p, 2);
  let S;
  var b = f(w);
  Rn(o, (g) => Pn?.(g)), Kn(o, (g) => m(s, g), () => e(s)), D(() => {
    he(o, "aria-label", t.title), N(c, t.title), S = Ge(w, 1, "menu svelte-boz1c", null, S, { go: !r(), lasting: r() }), N(b, t.yes);
  }), Ot("cancel", o, (g) => {
    g.preventDefault(), t.onno();
  }), V("click", o, (g) => g.target === e(s) && t.onno()), V("keydown", o, (g) => g.stopPropagation()), V("click", w, function(...g) {
    t.onyes?.apply(this, g);
  }), _(n, o), It();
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
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((p) => p.index ?? []));
    a.push({ day: i, top: r, height: Ec, indices: u }), r += Ec;
    for (const d of c) {
      const p = { unit: d, items: d.items, first: !0, last: !0 };
      if (Qr([p], t) < Zr * 0.8) {
        o();
        const S = [[]];
        for (const g of d.items)
          Qr([{ unit: d, items: S.at(-1) }], t) <= Zr && S.push([]), S.at(-1).push(g);
        const b = Qr([{ unit: d, items: S[0] }], t);
        S.forEach((g, y) => {
          const k = y === S.length - 1;
          r = Tc(a, [{ unit: d, items: g, first: !y, last: k }], r, t, b);
        });
        continue;
      }
      const h = Qr(s, t), w = Qr([...s, p], t);
      s.length && w < Zr && Zr / w > h / Zr && o(), s.push(p), Qr(s, t) <= Zr && o();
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
  const o = Qr(t, r), l = s ? Math.min(o, s) : o <= tp ? o : Zr, i = Math.round(l), c = t.some(zs), { first: u, last: d } = t[0], p = c && u ? np : 0, h = d ? Ho : Ts;
  c && n.at(-1)?.panels?.length === 0 && (a += ui - Ts);
  const w = [], S = [];
  let b = 0;
  t.forEach((y, k) => {
    k && (b += Od(t[k - 1], y));
    const E = Math.round(b);
    if (zs(y) && (b += Ho), y.items.forEach((z, I) => {
      I && (b += Ts);
      const T = Math.round(b);
      b += Pd(z) * l, w.push({ index: z.index, twin: z.twin, x: T, y: p, w: Math.round(b) - T, h: i });
    }), zs(y)) {
      b += Ho;
      const { g: z, size: I } = y.unit, T = s ? r : Math.round(b) - E;
      S.push({ g: z, size: I, x: E, w: T, h: p + i + h, label: u, last: d });
    }
  });
  const g = p + i + (c ? h : 0);
  return n.push({ top: a, height: g, tiles: w, panels: S }), a + g + (c ? d ? ui : 0 : Ts);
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
function Cd(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const op = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Ac(n, t, a, r = Cd(t)) {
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
    const t = Uint8Array.from(atob(n), (j) => j.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, p = r >> 15, h = Math.max(3, p ? c ? 5 : 7 : r & 7), w = Math.max(3, p ? r & 7 : c ? 5 : 7);
    let S = c ? 6 : 5, b = 0;
    const g = (j, W, H) => {
      const se = [];
      for (let ie = 0; ie < W; ie++)
        for (let Z = ie ? 0 : 1; Z * W < j * (W - ie); Z++) {
          const re = t[S + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          se.push((re / 7.5 - 1) * H);
        }
      return se;
    }, y = g(h, w, i), k = g(3, 3, u * 1.25), E = g(3, 3, d * 1.25), z = h / w, I = Math.max(1, Math.round(z > 1 ? 32 : 32 * z)), T = Math.max(1, Math.round(z > 1 ? 32 / z : 32)), R = document.createElement("canvas");
    R.width = I, R.height = T;
    const O = R.getContext("2d", { willReadFrequently: !0 }), L = O.createImageData(I, T), P = [], Y = [];
    for (let j = 0, W = 0; j < T; j++)
      for (let H = 0; H < I; H++, W += 4) {
        let se = s, ie = o, Z = l;
        for (let K = 0; K < h; K++) P[K] = Math.cos(Math.PI / I * (H + 0.5) * K);
        for (let K = 0; K < w; K++) Y[K] = Math.cos(Math.PI / T * (j + 0.5) * K);
        for (let K = 0, ee = 0; K < w; K++)
          for (let X = K ? 0 : 1; X * w < h * (w - K); X++, ee++)
            se += y[ee] * P[X] * Y[K] * 2;
        for (let K = 0, ee = 0; K < 3; K++)
          for (let X = K ? 0 : 1; X < 3 - K; X++, ee++) {
            const ue = P[X] * Y[K] * 2;
            ie += k[ee] * ue, Z += E[ee] * ue;
          }
        const re = se - 2 / 3 * ie, pe = (3 * se - re + Z) / 2, G = pe - Z;
        L.data[W] = Math.max(0, Math.min(255, Math.round(255 * pe))), L.data[W + 1] = Math.max(0, Math.min(255, Math.round(255 * G))), L.data[W + 2] = Math.max(0, Math.min(255, Math.round(255 * re))), L.data[W + 3] = 255;
      }
    return O.putImageData(L, 0, 0), R.toDataURL();
  } catch {
    return null;
  }
}
var ip = /* @__PURE__ */ M("<span> </span>"), cp = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), up = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function dp(n, t) {
  Nt(t, !0);
  const a = /* @__PURE__ */ B(() => [
    t.best && "Best",
    $o(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = up();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  kt(c, 20, () => e(a), (w) => w, (w, S) => {
    var b = ip();
    let g;
    var y = f(b);
    D(
      (k) => {
        g = Ge(b, 1, "svelte-1q5l86f", null, g, k), N(y, S);
      },
      [
        () => ({ best: S === "Best", hint: S === $o(t.shot) })
      ]
    ), _(w, b);
  });
  var u = v(c, 2), d = f(u);
  {
    var p = (w) => {
      var S = fn("Discard");
      _(w, S);
    }, h = (w) => {
      var S = cp(), b = Ke(S), g = f(b);
      D(() => N(g, t.shot.old ? "Turned down before" : "Discarded")), _(w, S);
    };
    q(d, (w) => {
      t.kept ? w(p) : w(h, -1);
    });
  }
  D(
    (w, S) => {
      s = Ge(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), he(r, "data-shot", t.shot.s), he(r, "data-at", t.box.index), o = Vt(r, "", o, w), he(l, "aria-label", t.shot.files[0]), he(i, "src", S), he(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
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
  }), _(n, r), It();
}
Bt(["contextmenu", "click"]);
var fp = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), vp = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), hp = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), gp = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), pp = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), mp = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), wp = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), _p = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), bp = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function yp(n, t) {
  Nt(t, !0);
  const a = 15, r = /* @__PURE__ */ B(() => t.members[t.index]), s = /* @__PURE__ */ B(() => e(r).twin ?? t.group.find((ce) => ce.twin)?.twin), o = /* @__PURE__ */ B(() => {
    const ce = t.members.findIndex((We) => We.g === e(r).g), me = t.members.filter((We) => We.g === e(r).g).length, Je = me > a ? t.index : ce + Math.floor((me - 1) / 2), $e = Math.max(0, Math.min(Je - Math.floor(a / 2), t.members.length - a));
    return t.members.slice($e, $e + a).map((We, Oe) => ({ item: We, at: $e + Oe }));
  }), l = /* @__PURE__ */ B(() => t.members.map((ce, me) => ({ item: ce, at: me })).filter(({ item: ce, at: me }) => Math.abs(me - t.index) < 2 || ce.g === e(r).g && Math.abs(me - t.index) < 12));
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
  let p = /* @__PURE__ */ J(null);
  zt(() => {
    t.index, e(p)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = bp(), w = f(h), S = f(w), b = f(S), g = v(S, 2), y = f(g), k = v(g, 2);
  {
    var E = (ce) => {
      var me = fp(), Je = f(me);
      D(($e) => N(Je, $e), [() => $o(e(r))]), _(ce, me);
    }, z = /* @__PURE__ */ B(() => $o(e(r)));
    q(k, (ce) => {
      e(z) && ce(E);
    });
  }
  var I = v(k, 4), T = f(I), R = v(I, 2);
  Rn(R, (ce) => Pn?.(ce));
  var O = v(w, 2), L = f(O);
  Rn(L, (ce) => Pn?.(ce));
  var P = v(L, 2);
  let Y;
  var j = f(P);
  kt(j, 21, () => e(l), ({ item: ce, at: me }) => ce.s, (ce, me) => {
    let Je = () => e(me).item, $e = () => e(me).at;
    const We = /* @__PURE__ */ B(() => u(Je()));
    var Oe = vp();
    let Ze, Ee;
    D(
      (Xe, rt) => {
        he(Oe, "src", Xe), Ze = Ge(Oe, 1, "svelte-nogjv9", null, Ze, { now: $e() === t.index }), Ee = Vt(Oe, "", Ee, rt);
      },
      [
        () => Cg(Je()),
        () => ({
          width: `${e(We).w ?? ""}px`,
          height: `${e(We).h ?? ""}px`,
          "background-image": `url(${oi(Je()) ?? ""})`
        })
      ]
    ), _(ce, Oe);
  });
  var W = v(j, 2);
  {
    var H = (ce) => {
      var me = hp();
      _(ce, me);
    };
    q(W, (ce) => {
      e(s) && ce(H);
    });
  }
  var se = v(P, 2);
  {
    var ie = (ce) => {
      const me = /* @__PURE__ */ B(() => u(e(s)));
      var Je = gp(), $e = f(Je), We = f($e);
      let Oe;
      var Ze = v($e, 2), Ee = f(Ze);
      D(
        (Xe) => {
          he(We, "src", `/d/${e(s).s ?? ""}.webp?now`), Oe = Vt(We, "", Oe, {
            width: `${e(me).w ?? ""}px`,
            height: `${e(me).h ?? ""}px`
          }), N(Ee, `Already in your library${Xe ?? ""}`);
        },
        [
          () => e(s).t ? `, ${li(e(s).t.slice(0, 10))}` : ""
        ]
      ), _(ce, Je);
    };
    q(se, (ce) => {
      e(s) && ce(ie);
    });
  }
  var Z = v(se, 2);
  Rn(Z, (ce) => Pn?.(ce));
  var re = v(O, 2), pe = f(re);
  kt(pe, 21, () => e(o), ({ item: ce, at: me }) => ce.s, (ce, me) => {
    let Je = () => e(me).item, $e = () => e(me).at;
    var We = pp();
    let Oe;
    var Ze = f(We);
    D(
      (Ee) => {
        Oe = Ge(We, 1, "small svelte-nogjv9", null, Oe, {
          now: $e() === t.index,
          out: !t.kept[Je().s],
          linked: $e() > 0 && t.members[$e() - 1].g === Je().g
        }), he(We, "aria-label", Je().files[0]), he(Ze, "src", Ee);
      },
      [() => oi(Je())]
    ), V("click", We, () => t.ongo($e() - t.index)), _(ce, We);
  }), Kn(pe, (ce) => m(p, ce), () => e(p));
  var G = v(pe, 2), K = f(G);
  {
    var ee = (ce) => {
      var me = wp(), Je = f(me);
      {
        var $e = (Oe) => {
          var Ze = mp(), Ee = v(Ke(Ze));
          D(() => N(Ee, ` of ${t.group.length ?? ""}`)), _(Oe, Ze);
        }, We = (Oe) => {
          var Ze = fn();
          D((Ee) => N(Ze, `${Ee ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), _(Oe, Ze);
        };
        q(Je, (Oe) => {
          t.best ? Oe($e) : Oe(We, -1);
        });
      }
      _(ce, me);
    };
    q(K, (ce) => {
      t.group.length > 1 && ce(ee);
    });
  }
  var X = v(K, 2);
  let ue;
  var Se = f(X), de = v(X, 2), fe = f(de), we = v(fe), Le = f(we), $ = v(de, 2);
  {
    var ye = (ce) => {
      var me = _p();
      V("click", me, function(...Je) {
        t.onbest?.apply(this, Je);
      }), _(ce, me);
    };
    q($, (ce) => {
      t.group.length > 1 && ce(ye);
    });
  }
  Rn(G, (ce) => Pn?.(ce)), Kn(h, (ce) => m(d, ce), () => e(d)), D(
    (ce, me, Je, $e) => {
      he(h, "aria-label", e(r).files[0]), N(b, ce), N(y, `${me ?? ""}${Je ?? ""} · ${$e ?? ""}`), N(T, `${t.index + 1} of ${t.members.length ?? ""}`), L.disabled = t.index === 0, Y = Ge(P, 1, "svelte-nogjv9", null, Y, { out: !t.kept[e(r).s] }), Z.disabled = t.index === t.members.length - 1, ue = Ge(X, 1, "state svelte-nogjv9", null, ue, { gone: !t.kept[e(r).s] }), N(Se, t.kept[e(r).s] ? "Keeping" : "Discarded"), N(fe, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), N(Le, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => li(Rd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => ta(e(r).bytes)
    ]
  ), Ot("cancel", h, (ce) => {
    ce.preventDefault(), t.onclose();
  }), Ot("wheel", h, (ce) => ce.preventDefault()), V("click", R, function(...ce) {
    t.onclose?.apply(this, ce);
  }), V("click", L, () => t.ongo(-1)), Ir(j, "clientWidth", (ce) => m(i, ce)), Ir(j, "clientHeight", (ce) => m(c, ce)), V("click", Z, () => t.ongo(1)), V("click", de, function(...ce) {
    t.onflip?.apply(this, ce);
  }), _(n, h), It();
}
Bt(["click"]);
var xp = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), kp = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Sp = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Mp = /* @__PURE__ */ M("<div><!></div>"), Ep = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Tp = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), Ap = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Rp = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), Pp = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), zp = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Rc = /* @__PURE__ */ M("<li> </li>"), Op = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Cp = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Lp = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), Np = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Ip = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Dp = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function jp(n, t) {
  Nt(t, !0);
  let a = ae(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ J([]), o = /* @__PURE__ */ J(Wt({})), l = /* @__PURE__ */ J(!1), i = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J("all"), u = /* @__PURE__ */ J([]), d = /* @__PURE__ */ J(
    0
    // what a key acts on
  ), p = /* @__PURE__ */ J(
    !1
    // drawn round it once a key has been used
  ), h = !1, w = /* @__PURE__ */ J(!1), S = /* @__PURE__ */ J(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ J([]), g = /* @__PURE__ */ J(
    null
    // `{x, y, shot}` under a right click
  ), y = /* @__PURE__ */ J(0), k = /* @__PURE__ */ J(0), E = /* @__PURE__ */ J(800), z = /* @__PURE__ */ J(56);
  const I = /* @__PURE__ */ B(() => Cd(e(s))), T = /* @__PURE__ */ B(() => new Set([...e(I).values()].filter((le) => le.length > 1).map((le) => Pl(le).s))), R = /* @__PURE__ */ B(() => ap(e(u), e(y))), O = /* @__PURE__ */ B(() => e(R).rows.filter((le) => le.top + le.height > e(k) - r && le.top < e(k) + e(E) + r)), L = /* @__PURE__ */ B(() => {
    const le = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const te of e(s))
      e(o)[te.s] ? (le.keeping += 1, le.bytes += te.bytes, te.k === "video" && (le.videos += 1)) : te.old || (le.discarding += 1);
    return le;
  }), P = /* @__PURE__ */ B(() => ci(e(L).keeping - e(L).videos, e(L).videos)), Y = /* @__PURE__ */ B(() => Object.keys(qo).map((le) => [
    le,
    e(s).reduce((te, Ae) => te + (qo[le].has(Ae, e(I), e(o)) ? 1 : 0), 0)
  ]));
  async function j() {
    try {
      m(s, op((await Aa.shots()).shots)), m(o, Object.fromEntries(e(s).map((le) => [le.s, le.keep])), !0), e(l) ? m(u, Ac(e(c), e(s), e(o))) : await ie(H.view ?? e(c)), m(l, !0);
    } catch (le) {
      m(i, le.message, !0);
    }
  }
  const W = "photos.import.places";
  let H = {};
  const se = () => {
    e(l) && (H = {
      ...H,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(W, JSON.stringify(H)));
  };
  wn(() => {
    const le = JSON.parse(sessionStorage.getItem(W) ?? "{}");
    le.of === t.batch.created_at && (H = le), j();
  });
  async function ie(le) {
    se();
    const te = le === e(c) && e(l) ? 0 : H[le] ?? 0;
    m(c, le, !0), m(u, Ac(le, e(s), e(o), e(I))), m(d, 0), m(p, h = !1, !0), await Nr(), scrollTo(0, te);
  }
  let Z = Promise.resolve();
  function re(le) {
    for (const [te, Ae] of le) e(o)[te] = Ae;
    Z = Z.then(async () => {
      try {
        for (const te of [!0, !1]) {
          const Ae = le.filter((je) => je[1] === te).map((je) => je[0]);
          Ae.length && await Aa.choose(te ? "keep" : "discard", Ae);
        }
        m(i, "");
      } catch (te) {
        await j(), m(i, `That was not saved. ${te.message}`);
      }
    });
  }
  function pe(le) {
    const te = le.filter(([Ae, je]) => e(o)[Ae.s] !== je).map(([Ae, je]) => [Ae.s, je]);
    return te.length ? (m(b, [
      ...e(b),
      te.map(([Ae, je]) => [Ae, !je])
    ]), re(te), !0) : !1;
  }
  function G() {
    const le = e(b).at(-1);
    if (!le) return;
    m(b, e(b).slice(0, -1)), re(le);
    const te = e(u).findIndex((Ae) => Ae.s === le[0][0]);
    te >= 0 && Se(te);
  }
  const K = (le, te) => pe(e(I).get(le).map((Ae) => [Ae, te]));
  function ee(le) {
    const te = Pl(e(I).get(le));
    pe(e(I).get(le).map((Ae) => [Ae, Ae === te])), e(w) && e(u).includes(te) && Se(e(u).indexOf(te));
  }
  function X(le) {
    m(d, le, !0), h = m(w, !0);
  }
  function ue(le) {
    const te = [
      { label: "Open", run: () => X(e(u).indexOf(le)) },
      {
        label: e(o)[le.s] ? "Discard" : "Keep",
        run: () => pe([[le, !e(o)[le.s]]])
      }
    ];
    return e(I).get(le.g).length < 2 ? te : [
      ...te,
      {
        label: "Keep only the best alike",
        run: () => ee(le.g)
      },
      { label: "Keep all alike", run: () => K(le.g, !0) },
      { label: "Discard all alike", run: () => K(le.g, !1) }
    ];
  }
  async function Se(le) {
    m(d, Math.min(Math.max(le, 0), e(u).length - 1), !0), m(p, h = !0, !0), e(
      w
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Nr();
    const te = de(e(d));
    if (!te) return;
    const Ae = e(z) + 30;
    te.top < scrollY ? scrollTo({ top: te.top - 12 }) : te.top + te.height + Ae > scrollY + innerHeight - 90 && scrollTo({ top: te.top + te.height + Ae - innerHeight + 90 });
  }
  const de = (le) => e(R).rows.find((te) => te.tiles?.some((Ae) => Ae.index === le));
  function fe() {
    const le = de(e(d)), te = le && le.top + e(z) + 30 - scrollY;
    return h && le && te + le.height > e(z) && te < innerHeight;
  }
  function we(le) {
    if (!le.movementX && !le.movementY) return;
    const te = le.target.closest("[data-shot]");
    te && (m(d, Number(te.dataset.at), !0), h = !0, m(p, !1));
  }
  function Le(le) {
    if (e(S) || e(g) || !e(u).length || le.altKey || le.metaKey) return;
    const te = le.key.length === 1 ? le.key.toLowerCase() : le.key, Ae = e(u)[e(d)];
    if (le.ctrlKey) {
      if (te !== "z") return;
      G();
    } else if (te === "Escape") m(w, !1);
    else if (te === "?") m(S, "keys");
    else if (te === "u") G();
    else {
      if ((te === "Enter" || te === " ") && le.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if ($.has(te)) {
        if (!e(w) && !fe()) Se(ce());
        else if (e(w) && (te === "ArrowUp" || te === "ArrowDown"))
          Se(sp(e(u), e(d), te === "ArrowDown" ? 1 : -1));
        else if (te.startsWith("Arrow")) Se(rp(e(R).rows, e(d), te));
        else if (te === "Enter" || te === " ")
          m(w, !e(w)), m(p, !0);
        else if (te === "a") K(Ae.g, !0);
        else if (te === "b") ee(Ae.g);
        else if (te === "k") pe([[Ae, !0]]);
        else if ((te === "x" || te === "Delete") && le.shiftKey) K(Ae.g, !1);
        else if (te === "x" || te === "Delete") {
          const je = e(o)[Ae.s];
          pe([[Ae, !je]]), je && e(w) && Se(e(d) + 1);
        }
      } else return;
    }
    !e(w) && !le.ctrlKey && te.length === 1 && m(p, h, !0), le.preventDefault();
  }
  const $ = /* @__PURE__ */ new Set([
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
  function ye(le) {
    const te = le.filter((Ae) => e(u)[Ae].k === "video").length;
    return ci(le.length - te, te);
  }
  function ce() {
    return e(R).rows.find((te) => te.tiles?.some((Ae) => Ae.index !== void 0) && te.top >= scrollY)?.tiles.find((te) => te.index !== void 0).index ?? 0;
  }
  function me(le) {
    const te = e(I).get(le.g), Ae = te.filter((ct) => e(o)[ct.s]), je = le.size < te.length ? `${le.size} of ${te.length} alike` : `${te.length} alike`;
    return {
      several: te.length > 1,
      says: te.length > 1 ? je : "Like one you have",
      twin: te.length > 1 && te.some((ct) => ct.twin) ? "and like one you have" : "",
      keeping: Ae.length < te.length ? `keeping ${Ae.length ? ft(Ae.length) : "none"}` : "",
      best: Ae.length === 1 && Ae[0] === Pl(te),
      all: Ae.length === te.length,
      none: !Ae.length
    };
  }
  var Je = Dp();
  Ot("keydown", mn, Le), Ot("pagehide", mn, se);
  var $e = Ke(Je);
  Eo($e, {
    wide: !0,
    get height() {
      return e(z);
    },
    set height(le) {
      m(z, le, !0);
    },
    children: (le, te) => {
      var Ae = ea(), je = Ke(Ae);
      kt(je, 17, () => e(Y), ([ct, xt]) => ct, (ct, xt) => {
        var qe = /* @__PURE__ */ B(() => cs(e(xt), 2));
        let Ne = () => e(qe)[0], ut = () => e(qe)[1];
        var mt = ea(), Mt = Ke(mt);
        {
          var vt = (Q) => {
            var xe = xp();
            let He;
            var et = f(xe), wt = v(et), _t = f(wt);
            D(
              (lt) => {
                He = Ge(xe, 1, "menu", null, He, { on: e(c) === Ne() }), he(xe, "aria-pressed", e(c) === Ne()), N(et, `${qo[Ne()].label ?? ""} `), N(_t, lt);
              },
              [() => ft(ut())]
            ), V("click", xe, () => ie(Ne())), _(Q, xe);
          };
          q(Mt, (Q) => {
            (ut() || Ne() === "all" || Ne() === e(c)) && Q(vt);
          });
        }
        _(ct, mt);
      }), _(le, Ae);
    },
    $$slots: { default: !0 }
  });
  var We = v($e, 2);
  let Oe;
  var Ze = f(We);
  let Ee;
  kt(Ze, 21, () => e(O), (le) => le.top, (le, te) => {
    var Ae = ea(), je = Ke(Ae);
    {
      var ct = (qe) => {
        var Ne = Tp();
        let ut;
        var mt = f(Ne);
        kt(mt, 17, () => e(te).panels, (vt) => vt.x, (vt, Q) => {
          var xe = Mp();
          let He, et;
          var wt = f(xe);
          {
            var _t = (lt) => {
              const Tt = /* @__PURE__ */ B(() => me(e(Q)));
              var Ie = Sp(), gt = Ke(Ie), Dt = f(gt), Pt = f(Dt), St = v(Dt, 2);
              {
                var ke = (Pe) => {
                  var st = fn();
                  D((it) => N(st, it), [
                    () => [e(Tt).twin, e(Tt).keeping].filter(Boolean).join(", ")
                  ]), _(Pe, st);
                };
                q(St, (Pe) => {
                  e(Q).w > 480 && Pe(ke);
                });
              }
              var Ce = v(gt, 2);
              {
                var Ve = (Pe) => {
                  var st = kp(), it = Ke(st), tt = v(it, 2), bt = v(tt, 2);
                  D(() => {
                    it.disabled = e(Tt).best, tt.disabled = e(Tt).all, bt.disabled = e(Tt).none;
                  }), V("click", it, () => ee(e(Q).g)), V("click", tt, () => K(e(Q).g, !0)), V("click", bt, () => K(e(Q).g, !1)), _(Pe, st);
                };
                q(Ce, (Pe) => {
                  e(Tt).several && Pe(Ve);
                });
              }
              D(() => N(Pt, e(Tt).says)), _(lt, Ie);
            };
            q(wt, (lt) => {
              e(Q).label && lt(_t);
            });
          }
          D(() => {
            He = Ge(xe, 1, "panel svelte-1bn1j5r", null, He, { first: e(Q).label, last: e(Q).last }), et = Vt(xe, "", et, {
              left: `${e(Q).x ?? ""}px`,
              width: `${e(Q).w ?? ""}px`,
              height: `${e(Q).h ?? ""}px`
            });
          }), _(vt, xe);
        });
        var Mt = v(mt, 2);
        kt(Mt, 17, () => e(te).tiles, (vt) => vt.twin ? `twin ${vt.x}` : e(u)[vt.index].s, (vt, Q) => {
          var xe = ea(), He = Ke(xe);
          {
            var et = (_t) => {
              var lt = Ep();
              let Tt;
              var Ie = f(lt);
              D(() => {
                Tt = Vt(lt, "", Tt, {
                  left: `${e(Q).x ?? ""}px`,
                  top: `${e(Q).y ?? ""}px`,
                  width: `${e(Q).w ?? ""}px`,
                  height: `${e(Q).h ?? ""}px`
                }), he(Ie, "src", `/t/${e(Q).twin.s ?? ""}.webp?now`);
              }), _(_t, lt);
            }, wt = (_t) => {
              const lt = /* @__PURE__ */ B(() => e(u)[e(Q).index]);
              {
                let Tt = /* @__PURE__ */ B(() => e(T).has(e(lt).s)), Ie = /* @__PURE__ */ B(() => e(p) && e(d) === e(Q).index);
                dp(_t, {
                  get shot() {
                    return e(lt);
                  },
                  get box() {
                    return e(Q);
                  },
                  get kept() {
                    return e(o)[e(lt).s];
                  },
                  get best() {
                    return e(Tt);
                  },
                  get focused() {
                    return e(Ie);
                  },
                  onopen: () => X(e(Q).index),
                  onflip: () => pe([[e(lt), !e(o)[e(lt).s]]]),
                  onmenu: (gt) => {
                    gt.preventDefault(), m(d, e(Q).index, !0), m(g, { x: gt.clientX, y: gt.clientY, shot: e(lt) });
                  }
                });
              }
            };
            q(He, (_t) => {
              e(Q).twin ? _t(et) : _t(wt, -1);
            });
          }
          _(vt, xe);
        }), D(() => ut = Vt(Ne, "", ut, {
          top: `${e(te).top ?? ""}px`,
          height: `${e(te).height ?? ""}px`
        })), _(qe, Ne);
      }, xt = (qe) => {
        var Ne = Ap();
        let ut;
        var mt = f(Ne), Mt = v(mt), vt = f(Mt);
        D(
          (Q, xe) => {
            ut = Vt(Ne, "", ut, { top: `${e(te).top ?? ""}px` }), N(mt, `${Q ?? ""} `), N(vt, xe);
          },
          [
            () => li(e(te).day),
            () => ye(e(te).indices)
          ]
        ), _(qe, Ne);
      };
      q(je, (qe) => {
        e(te).tiles ? qe(ct) : qe(xt, -1);
      });
    }
    _(le, Ae);
  });
  var Xe = v(Ze, 2);
  {
    var rt = (le) => {
      var te = Rp(), Ae = f(te);
      D(() => N(Ae, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), _(le, te);
    };
    q(Xe, (le) => {
      e(l) && !e(u).length && le(rt);
    });
  }
  var yt = v(We, 2);
  {
    var De = (le) => {
      var te = zp(), Ae = f(te);
      {
        var je = (_t) => {
          var lt = Pp(), Tt = f(lt);
          D(() => N(Tt, e(i) || a())), _(_t, lt);
        };
        q(Ae, (_t) => {
          (e(i) || a()) && _t(je);
        });
      }
      var ct = v(Ae, 2), xt = f(ct);
      let qe;
      var Ne = v(f(xt)), ut = f(Ne), mt = v(Ne, 4);
      let Mt;
      var vt = f(mt), Q = v(xt, 2), xe = v(Q, 2), He = v(xe, 2), et = v(He, 2), wt = f(et);
      Rn(ct, (_t) => Pn?.(_t)), D(
        (_t, lt, Tt) => {
          qe = Vt(xt, "", qe, _t), N(ut, lt), Mt = Ge(mt, 1, "svelte-1bn1j5r", null, Mt, { some: e(L).discarding }), N(vt, Tt), He.disabled = !e(b).length, et.disabled = !e(l), N(wt, e(P) ? `Add ${e(P)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ft(e(s).length).length ?? ""}ch` }),
          () => ft(e(L).keeping),
          () => ft(e(L).discarding)
        ]
      ), V("click", Q, () => m(S, "cancel")), V("click", xe, () => m(S, "keys")), V("click", He, G), V("click", et, () => m(S, "add")), _(le, te);
    };
    q(yt, (le) => {
      (e(l) || e(i)) && le(De);
    });
  }
  var Qe = v(yt, 2);
  {
    var ge = (le) => {
      {
        let te = /* @__PURE__ */ B(() => ue(e(g).shot));
        Fi(le, {
          get x() {
            return e(g).x;
          },
          get y() {
            return e(g).y;
          },
          get items() {
            return e(te);
          },
          onclose: () => m(g, null)
        });
      }
    };
    q(Qe, (le) => {
      e(g) && le(ge);
    });
  }
  var be = v(Qe, 2);
  {
    var Te = (le) => {
      const te = /* @__PURE__ */ B(() => e(I).get(e(u)[e(d)].g));
      {
        let Ae = /* @__PURE__ */ B(() => e(T).has(e(u)[e(d)].s));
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
            return e(te);
          },
          ongo: (je) => Se(e(d) + je),
          onflip: () => pe([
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
    q(be, (le) => {
      e(w) && e(u)[e(d)] && le(Te);
    });
  }
  var Fe = v(be, 2);
  {
    var at = (le) => {
      {
        let te = /* @__PURE__ */ B(() => e(P) ? `Add ${e(P)}?` : "Finish without adding any?"), Ae = /* @__PURE__ */ B(() => e(P) ? `Add ${e(P)}` : "Finish");
        Rl(le, {
          get title() {
            return e(te);
          },
          get yes() {
            return e(Ae);
          },
          onno: () => m(S, ""),
          onyes: async () => {
            m(S, ""), await Z, t.onadd();
          },
          children: (je, ct) => {
            var xt = Op(), qe = f(xt);
            {
              var Ne = (xe) => {
                var He = Rc(), et = f(He);
                D((wt) => N(et, `${wt ?? ""} will be copied into the library.`), [() => ta(e(L).bytes)]), _(xe, He);
              };
              q(qe, (xe) => {
                e(P) && xe(Ne);
              });
            }
            var ut = v(qe, 2);
            {
              var mt = (xe) => {
                var He = Rc(), et = f(He);
                D((wt) => N(et, `The ${wt ?? ""} discarded will be remembered as turned down.`), [() => ft(e(L).discarding)]), _(xe, He);
              };
              q(ut, (xe) => {
                e(L).discarding && xe(mt);
              });
            }
            var Mt = v(ut, 2), vt = v(f(Mt)), Q = f(vt);
            D(
              (xe) => {
                he(vt, "title", t.batch.source), N(Q, xe);
              },
              [() => pl(t.batch.source)]
            ), _(je, xt);
          },
          $$slots: { default: !0 }
        });
      }
    }, pt = (le) => {
      Rl(le, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => m(S, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (te, Ae) => {
          var je = Cp();
          _(te, je);
        },
        $$slots: { default: !0 }
      });
    }, Rt = (le) => {
      Rl(le, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => m(S, ""),
        onyes: () => m(S, ""),
        children: (te, Ae) => {
          var je = Ip(), ct = Ke(je);
          kt(
            ct,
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
            ([xt, qe]) => xt,
            (xt, qe) => {
              var Ne = /* @__PURE__ */ B(() => cs(qe, 2));
              let ut = () => e(Ne)[0], mt = () => e(Ne)[1];
              var Mt = Np(), vt = Ke(Mt);
              kt(vt, 20, () => ut().split(" "), (He) => He, (He, et) => {
                var wt = Lp(), _t = f(wt);
                D(() => N(_t, et)), _(He, wt);
              });
              var Q = v(vt, 2), xe = f(Q);
              D(() => N(xe, mt())), _(xt, Mt);
            }
          ), _(te, je);
        },
        $$slots: { default: !0 }
      });
    };
    q(Fe, (le) => {
      e(S) === "add" ? le(at) : e(S) === "cancel" ? le(pt, 1) : e(S) === "keys" && le(Rt, 2);
    });
  }
  D(() => {
    Oe = Vt(We, "", Oe, { "padding-top": `${e(z) + 30}px` }), Ee = Vt(Ze, "", Ee, { height: `${e(R).height ?? ""}px` });
  }), ih("y", () => e(k), (le) => m(k, le, !0)), _d("innerHeight", (le) => m(E, le, !0)), V("pointermove", Ze, we), Ir(Ze, "clientWidth", (le) => m(y, le)), _(n, Je), It();
}
Bt(["click", "pointermove"]);
var Fp = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Bp = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), Hp = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), qp = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Up(n, t) {
  Nt(t, !0);
  let a = ae(t, "error", 3, ""), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // until the first answer
  ), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J(void 0);
  async function u() {
    m(s, (await Aa.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  wn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    m(o, !0), m(i, "");
    try {
      const h = (await Aa.pick()).path;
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
  async function p(h) {
    m(l, h, !0), m(i, ""), await t.onscan(h), m(l, "");
  }
  ji(n, {
    title: "Where are the new photos?",
    children: (h, w) => {
      var S = qp(), b = v(Ke(S), 2);
      kt(
        b,
        17,
        () => e(s) ?? [],
        (P) => P.path,
        (P, Y) => {
          var j = Fp(), W = v(f(j), 2), H = f(W), se = f(H), ie = v(H, 2), Z = f(ie), re = v(W, 2), pe = f(re);
          D(
            (G, K) => {
              j.disabled = !!e(l), he(j, "title", e(Y).path), N(se, e(Y).label || "Card"), N(Z, `${G ?? ""} · ${K ?? ""} on it`), N(pe, e(l) === e(Y).path ? "Starting…" : "Find new photos");
            },
            [
              () => pl(e(Y).path, 40),
              () => ta(e(Y).used)
            ]
          ), V("click", j, () => p(e(Y).path)), _(P, j);
        },
        (P) => {
          var Y = Bp(), j = f(Y);
          D(() => N(j, e(s) ? "Put a card in and it will show up here." : "")), _(P, Y);
        }
      );
      var g = v(b, 2), y = v(f(g), 2), k = f(y);
      dl(k, !0);
      var E = v(k, 2), z = f(E), I = v(E, 2);
      let T;
      var R = f(I);
      Kn(I, (P) => m(c, P), () => e(c));
      var O = v(g, 2);
      {
        var L = (P) => {
          var Y = Hp(), j = f(Y);
          D(() => N(j, e(i) || a())), _(P, Y);
        };
        q(O, (P) => {
          (e(i) || a()) && P(L);
        });
      }
      D(
        (P, Y) => {
          he(k, "title", e(r)), E.disabled = e(o), N(z, e(o) ? "Choosing…" : "Choose…"), T = Ge(I, 1, "menu", null, T, P), I.disabled = Y, N(R, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Ot("submit", g, (P) => {
        P.preventDefault(), p(e(r));
      }), gs(k, () => e(r), (P) => m(r, P)), V("click", E, d), _(h, S);
    },
    $$slots: { default: !0 }
  }), It();
}
Bt(["click"]);
var Wp = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Yp = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Kp = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Gp = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Xp = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Vp = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), Jp = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), Zp = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), Qp = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), $p = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function e1(n, t) {
  Nt(t, !0);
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
  ], s = /* @__PURE__ */ B(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ B(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ B(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ B(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ B(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (S) => e(c) ? ta(S) : ft(S), d = /* @__PURE__ */ B(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), p = /* @__PURE__ */ B(() => e(d) > 0.05 ? Ng(e(l).left) : ""), h = /* @__PURE__ */ B(() => r.filter(([S]) => S === "new" || t.batch?.counts[S])), w = /* @__PURE__ */ B(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let S = /* @__PURE__ */ B(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    ji(n, {
      get title() {
        return e(S);
      },
      children: (b, g) => {
        var y = $p(), k = Ke(y), E = f(k), z = v(k, 2);
        {
          var I = (T) => {
            var R = Qp(), O = Ke(R);
            po(O, () => e(i), (G) => {
              var K = Wp();
              let ee;
              var X = f(K);
              let ue;
              D(
                (Se) => {
                  ee = Ge(K, 1, "track svelte-1p70u5a", null, ee, { unknown: t.running && !e(d) }), he(K, "aria-label", a[e(o)[e(i)]]), he(K, "aria-valuenow", Se), ue = Vt(X, "", ue, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), _(G, K);
            });
            var L = v(O, 2), P = f(L), Y = f(P), j = v(P, 2), W = f(j), H = v(L, 2);
            kt(H, 22, () => e(o), (G) => G, (G, K, ee) => {
              var X = Kp();
              let ue;
              var Se = f(X), de = f(Se);
              {
                var fe = (Le) => {
                  var $ = Yp();
                  _(Le, $);
                };
                q(de, (Le) => {
                  e(ee) < e(i) && Le(fe);
                });
              }
              var we = v(Se);
              D(() => {
                he(X, "aria-current", e(ee) === e(i) ? "step" : void 0), ue = Ge(X, 1, "svelte-1p70u5a", null, ue, {
                  done: e(ee) < e(i),
                  now: e(ee) === e(i),
                  still: !t.running
                }), N(we, ` ${a[K] ?? ""}`);
              }), _(G, X);
            });
            var se = v(H, 2);
            {
              var ie = (G) => {
                var K = Xp(), ee = f(K), X = f(ee), ue = f(X), Se = v(X), de = f(Se), fe = v(ee, 2);
                kt(fe, 17, () => e(h), ([we, Le]) => we, (we, Le) => {
                  var $ = /* @__PURE__ */ B(() => cs(e(Le), 2));
                  let ye = () => e($)[0], ce = () => e($)[1];
                  var me = Gp(), Je = f(me), $e = f(Je), We = v(Je), Oe = f(We);
                  D(
                    (Ze) => {
                      Ge(me, 1, vl(ye()), "svelte-1p70u5a"), N($e, Ze), N(Oe, ce());
                    },
                    [
                      () => t.batch?.files ? ft(t.batch.counts[ye()] ?? 0) : "–"
                    ]
                  ), _(we, me);
                }), D(
                  (we, Le) => {
                    N(ue, we), N(de, `found${Le ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ft(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${ta(t.batch.bytes)}` : ""
                  ]
                ), _(G, K);
              };
              q(se, (G) => {
                e(s) || G(ie);
              });
            }
            var Z = v(se, 2);
            {
              var re = (G) => {
                var K = Vp(), ee = v(f(K), 2);
                V("click", ee, function(...X) {
                  t.onstop?.apply(this, X);
                }), _(G, K);
              }, pe = (G) => {
                var K = Zp(), ee = f(K);
                let X;
                var ue = f(ee), Se = v(ee, 2);
                {
                  var de = (we) => {
                    var Le = Jp();
                    V("click", Le, function(...$) {
                      t.oncancel?.apply(this, $);
                    }), _(we, Le);
                  };
                  q(Se, (we) => {
                    e(s) || we(de);
                  });
                }
                var fe = v(Se, 2);
                D(
                  (we) => {
                    X = Ge(ee, 1, "svelte-1p70u5a", null, X, we), N(ue, e(w));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(w)) })
                  ]
                ), V("click", fe, function(...we) {
                  t.oncontinue?.apply(this, we);
                }), _(G, K);
              };
              q(Z, (G) => {
                t.running ? G(re) : G(pe, -1);
              });
            }
            D(
              (G) => {
                N(Y, `${G ?? ""} `), N(W, t.running ? e(p) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), _(T, R);
          };
          q(z, (T) => {
            t.running !== "drop" && T(I);
          });
        }
        D(
          (T) => {
            he(k, "title", t.batch?.source), N(E, `${T ?? ""} `);
          },
          [
            () => t.batch ? pl(t.batch.source, 72) : ""
          ]
        ), _(b, y);
      },
      $$slots: { default: !0 }
    });
  }
  It();
}
Bt(["click"]);
var t1 = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), n1 = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), a1 = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function r1(n, t) {
  Nt(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ J(Wt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ B(() => e(a)?.batch ?? null), i = /* @__PURE__ */ B(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      m(a, await Aa.status(), !0), m(r, "");
    } catch (b) {
      m(r, b.message, !0);
    }
  }
  async function u(b) {
    try {
      await b(), await c();
    } catch (g) {
      await c(), m(r, g.message, !0);
    }
  }
  zt(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], g = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = b ? `${b}…` : g ?? "Add photos";
  }), wn(() => {
    let b = 0;
    const g = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), b = setTimeout(g, e(a)?.running ? 600 : 5e3);
    };
    return g(), () => clearTimeout(b);
  });
  function d() {
    m(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var p = ea(), h = Ke(p);
  {
    var w = (b) => {
      {
        let g = /* @__PURE__ */ B(() => e(a).error || e(r));
        jp(b, {
          get batch() {
            return e(l);
          },
          onadd: () => u(Aa.add),
          oncancel: () => u(Aa.drop),
          get error() {
            return e(g);
          }
        });
      }
    }, S = (b) => {
      var g = a1(), y = Ke(g);
      Eo(y, {});
      var k = v(y, 2), E = f(k);
      {
        var z = (L) => {
          var P = t1(), Y = f(P);
          D(() => N(Y, e(r) || "Loading…")), _(L, P);
        }, I = (L) => {
          var P = n1();
          _(L, P);
        }, T = (L) => {
          {
            let P = /* @__PURE__ */ B(() => e(r) || e(a).error);
            Up(L, {
              onscan: (Y) => u(() => Aa.scan(Y)),
              get error() {
                return e(P);
              }
            });
          }
        }, R = (L) => {
          Xg(L, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, O = (L) => {
          {
            let P = /* @__PURE__ */ B(() => e(i) === "start" ? null : e(l)), Y = /* @__PURE__ */ B(() => e(r) || e(a).error);
            e1(L, {
              get batch() {
                return e(P);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(Y);
              },
              onstop: () => u(Aa.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Aa.add() : Aa.scan()),
              oncancel: () => u(Aa.drop)
            });
          }
        };
        q(E, (L) => {
          e(a) === null ? L(z) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? L(T, 2) : e(i) === "done" && !e(a).running ? L(R, 3) : L(O, -1) : L(I, 1);
        });
      }
      _(b, g);
    };
    q(h, (b) => {
      e(i) === "review" && !e(a).running ? b(w) : b(S, -1);
    });
  }
  _(n, p), It();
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
function Ld(n) {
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
  var o = d1(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), p = v(u, 2), h = f(p);
  D(
    (w, S) => {
      Ge(l, 1, vl(t()), "svelte-1vgp6n7"), N(i, a()), N(d, w), N(h, S);
    },
    [
      () => r() === void 0 ? "…" : ft(r()),
      () => r() === void 0 ? "" : ta(s())
    ]
  ), _(n, o);
};
var d1 = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), f1 = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function v1(n, t) {
  Nt(t, !0);
  let a = ae(t, "counts", 3, null), r = ae(t, "files", 3, null), s = ae(t, "filesAt", 3, null), o = ae(t, "stale", 3, !1), l = ae(t, "busy", 3, !1);
  const i = /* @__PURE__ */ B(() => r() === "loading");
  var c = f1(), u = f(c);
  let d;
  var p = v(f(u), 2), h = f(p);
  Oo(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var w = v(h, 2);
  Oo(w, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var S = v(u, 2), b = v(f(S), 2), g = f(b);
  let y;
  var k = f(g);
  Oo(k, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var E = v(k, 2);
  Oo(E, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var z = v(g, 2), I = f(z), T = v(b, 2);
  let R;
  var O = f(T);
  {
    var L = (W) => {
      var H = fn("This can take half a minute.");
      _(W, H);
    }, P = (W) => {
      var H = fn("Rules changed since this count. Recounting can take half a minute.");
      _(W, H);
    }, Y = (W) => {
      var H = fn();
      D(() => N(H, `Saved rules only, counted at ${s() ?? ""}.`)), _(W, H);
    }, j = (W) => {
      var H = fn("Not counted yet.");
      _(W, H);
    };
    q(O, (W) => {
      e(i) ? W(L) : o() ? W(P, 1) : r() ? W(Y, 2) : W(j, -1);
    });
  }
  D(() => {
    d = Ge(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), y = Ge(g, 1, "svelte-1vgp6n7", null, y, { outdated: o() || e(i) }), z.disabled = e(i), N(I, e(i) ? "Counting…" : "Recount"), R = Ge(T, 1, "svelte-1vgp6n7", null, R, { stale: o() });
  }), V("click", z, function(...W) {
    t.onfiles?.apply(this, W);
  }), _(n, c), It();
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
  Nt(t, !0);
  let a = ae(t, "dimensions", 19, () => []), r = ae(t, "filters", 19, () => ({})), s = ae(t, "onfilter", 3, () => {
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
  }, i = (z) => {
    const [I, T] = [
      l[a()[z - 1]?.name],
      l[a()[z].name]
    ];
    return I !== void 0 && T !== void 0 && I !== T;
  };
  let c = /* @__PURE__ */ J(Wt(Oc)), u = /* @__PURE__ */ J("");
  const d = (z) => r()[z] ?? [], p = /* @__PURE__ */ B(() => a().find((z) => z.name === e(c)) ?? a().find((z) => d(z.name).length > 0) ?? a().find(({ one: z, options: I }) => !z && I.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ B(() => e(u).trim().toLowerCase().split(/\s+/)), w = /* @__PURE__ */ B(() => (e(p)?.options ?? []).filter((z) => e(h).every((I) => z.label.toLowerCase().includes(I))));
  function S(z) {
    m(c, Oc = z, !0), m(u, "");
  }
  function b(z) {
    z.key !== "Escape" || !e(u) || (z.preventDefault(), z.stopPropagation(), m(u, ""));
  }
  var g = E1(), y = f(g);
  kt(y, 23, a, (z) => z.name, (z, I, T, R) => {
    const O = /* @__PURE__ */ B(() => d(e(I).name).length);
    var L = m1();
    let P;
    var Y = f(L), j = f(Y), W = v(Y, 2);
    {
      var H = (se) => {
        var ie = p1(), Z = f(ie);
        D(() => N(Z, e(O))), _(se, ie);
      };
      q(W, (se) => {
        e(O) && se(H);
      });
    }
    D(
      (se) => {
        P = Ge(L, 1, "item kind svelte-19tg5h7", null, P, se), he(L, "aria-selected", e(I) === e(p)), he(L, "data-current", e(I) === e(p)), N(j, e(I).title);
      },
      [
        () => ({
          here: e(I) === e(p),
          starts: i(e(T))
        })
      ]
    ), V("click", L, () => S(e(I).name)), _(z, L);
  });
  var k = v(y, 2);
  {
    var E = (z) => {
      var I = M1(), T = f(I), R = f(T), O = f(R), L = v(R, 2);
      {
        var P = (re) => {
          var pe = w1();
          V("click", pe, () => location.assign("/people")), _(re, pe);
        }, Y = (re) => {
          var pe = _1();
          V("click", pe, () => location.assign("/accounts")), _(re, pe);
        };
        q(L, (re) => {
          e(p).name === "person" && !gn ? re(P) : e(p).name === "person" && ls && re(Y, 1);
        });
      }
      var j = v(L, 2);
      {
        var W = (re) => {
          var pe = b1();
          V("click", pe, () => s()(e(p).name, [])), _(re, pe);
        }, H = /* @__PURE__ */ B(() => d(e(p).name).length);
        q(j, (re) => {
          e(H) && re(W);
        });
      }
      var se = v(T, 2);
      {
        var ie = (re) => {
          var pe = y1();
          D(() => he(pe, "aria-label", `Search ${e(p).title ?? ""}`)), V("keydown", pe, b), gs(pe, () => e(u), (G) => m(u, G)), _(re, pe);
        };
        q(se, (re) => {
          e(p).options.length > o && re(ie);
        });
      }
      var Z = v(se, 2);
      kt(
        Z,
        21,
        () => e(w),
        (re) => re.value,
        (re, pe) => {
          const G = /* @__PURE__ */ B(() => h1(e(p), r(), e(pe).value));
          var K = k1();
          let ee;
          var X = f(K), ue = v(X, 2), Se = f(ue), de = v(ue, 2);
          {
            var fe = (we) => {
              var Le = x1(), $ = f(Le);
              D((ye) => N($, ye), [() => ft(e(pe).count)]), _(we, Le);
            };
            q(de, (we) => {
              e(pe).count !== null && we(fe);
            });
          }
          D(() => {
            ee = Ge(K, 1, "item", null, ee, { on: e(G) }), he(K, "role", e(p).one ? "radio" : "checkbox"), he(K, "aria-checked", e(G)), he(K, "title", e(pe).label), Ge(X, 1, vl(e(p).one ? "tickmark" : "box")), N(Se, e(pe).label);
          }), V("click", K, () => s()(e(p).name, g1(e(p), r(), e(pe).value))), _(re, K);
        },
        (re) => {
          var pe = S1(), G = f(pe);
          D((K) => N(G, K), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), _(re, pe);
        }
      ), D(() => {
        he(I, "aria-label", e(p).title), N(O, e(p).title), he(Z, "role", e(p).one ? "radiogroup" : null), he(Z, "aria-label", e(p).one ? e(p).title : null);
      }), _(z, I);
    };
    q(k, (z) => {
      e(p) && z(E);
    });
  }
  _(n, g), It();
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
function Cc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function Lc(n) {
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
var O1 = /* @__PURE__ */ M('<button class="link">Reset</button>'), C1 = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), L1 = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), N1 = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Hd(n, t) {
  Nt(t, !0);
  let a = ae(t, "groups", 19, () => []), r = ae(t, "mix", 19, () => ({})), s = ae(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ J(Wt({ ...r() }));
  const l = Ed((y) => s()(y), 220);
  dh(() => l.now(Qi(e(o))));
  const i = /* @__PURE__ */ B(() => a().flatMap((y) => y.sliders));
  function c(y, k) {
    m(o, A1(e(o), y, k), !0), l(Qi(e(o)));
  }
  function u(y) {
    m(o, y, !0), l.now(y);
  }
  var d = N1(), p = f(d), h = v(f(p), 2), w = v(h, 2);
  {
    var S = (y) => {
      var k = O1();
      V("click", k, () => u({})), _(y, k);
    }, b = /* @__PURE__ */ B(() => Bd(e(o)));
    q(w, (y) => {
      e(b) && y(S);
    });
  }
  var g = v(p, 2);
  kt(g, 21, a, (y) => y.title, (y, k) => {
    var E = L1(), z = f(E), I = f(z), T = v(z, 2);
    kt(T, 17, () => e(k).sliders, (R) => R.name, (R, O) => {
      const L = /* @__PURE__ */ B(() => T1(e(o), e(O)));
      var P = C1();
      let Y;
      var j = f(P), W = f(j), H = v(j, 2);
      let se;
      var ie = f(H);
      D(
        (Z) => {
          he(P, "title", e(O).about), Y = Ge(P, 1, "svelte-1t49skv", null, Y, { moved: e(O).name in e(o) }), N(W, e(O).label), se = Vt(H, "", se, { "--at": (e(L) + 100) / 200 }), hr(ie, e(L)), he(ie, "aria-label", e(O).label), he(ie, "aria-valuetext", Z);
        },
        [
          () => e(L) === 0 ? "Not counted" : `${Math.abs(e(L))}% ${e(L) < 0 ? "less" : "more"}`
        ]
      ), V("input", ie, (Z) => c(e(O), Z.currentTarget.valueAsNumber)), V("dblclick", ie, () => c(e(O), e(O).start)), _(R, P);
    }), D(() => N(I, e(k).title)), _(y, E);
  }), V("click", h, () => u(R1(e(i)))), _(n, d), It();
}
Bt(["click", "input", "dblclick"]);
var I1 = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function to(n, t) {
  Nt(t, !0);
  let a = ae(t, "left", 3, 0), r = /* @__PURE__ */ J(null);
  wn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = I1();
  let o;
  var l = f(s);
  Mo(l, () => t.children), Kn(s, (i) => m(r, i), () => e(r)), Rn(s, (i) => Pn?.(i)), D(() => {
    he(s, "aria-label", t.label), o = Vt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), V("keydown", s, function(...i) {
    ml?.apply(this, i);
  }), ka(1, s, () => el, () => ({ duration: 180 })), ka(2, s, () => el, () => ({ duration: 110 })), _(n, s), It();
}
Bt(["keydown"]);
var D1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), j1 = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), F1 = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), B1 = /* @__PURE__ */ M("<!> <!>", 1), H1 = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), q1 = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function qd(n, t) {
  Nt(t, !0);
  let a = ae(t, "offered", 3, null), r = ae(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ae(t, "none", 3, !1), o = ae(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ B(() => a()?.levels ?? []), i = /* @__PURE__ */ B(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ J(null);
  function u(E) {
    const z = { ...t.stacking, ...E };
    r().photos > 0 ? m(c, z, !0) : o()(z);
  }
  function d(E) {
    E !== e(i) && u({ level: E === a().default ? null : E });
  }
  var p = q1(), h = f(p), w = v(f(h), 2);
  let S;
  var b = v(h, 2);
  {
    var g = (E) => {
      var z = B1(), I = Ke(z);
      {
        var T = (L) => {
          var P = j1(), Y = v(f(P), 2);
          kt(Y, 21, () => e(l), (H) => H.value, (H, se) => {
            var ie = D1();
            let Z;
            var re = f(ie);
            D(() => {
              Z = Ge(ie, 1, "segment", null, Z, { on: e(se).value === e(i) }), he(ie, "aria-checked", e(se).value === e(i)), N(re, e(se).label);
            }), V("click", ie, () => d(e(se).value)), _(H, ie);
          });
          var j = v(Y, 2), W = f(j);
          D((H) => N(W, H), [
            () => e(l).find((H) => H.value === e(i))?.hint ?? ""
          ]), _(L, P);
        };
        q(I, (L) => {
          e(l).length && L(T);
        });
      }
      var R = v(I, 2);
      {
        var O = (L) => {
          var P = F1();
          _(L, P);
        };
        q(R, (L) => {
          s() && L(O);
        });
      }
      _(E, z);
    };
    q(b, (E) => {
      t.stacking.on && E(g);
    });
  }
  var y = v(b, 2);
  {
    var k = (E) => {
      var z = H1(), I = f(z), T = f(I), R = v(I, 2), O = f(R), L = v(O, 2);
      D(
        (P) => N(T, `This clears your selection of ${P ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => ft(r().photos)]
      ), V("click", O, () => m(c, null)), V("click", L, () => {
        const P = e(c);
        m(c, null), o()(P);
      }), _(E, z);
    };
    q(y, (E) => {
      e(c) && E(k);
    });
  }
  D(() => {
    he(h, "aria-checked", t.stacking.on), S = Ge(w, 1, "switch", null, S, { on: t.stacking.on });
  }), V("click", h, () => u({ on: !t.stacking.on })), _(n, p), It();
}
Bt(["click"]);
var U1 = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), W1 = /* @__PURE__ */ M('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), Y1 = /* @__PURE__ */ M('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Ud(n, t) {
  Nt(t, !0);
  let a = ae(t, "disabled", 3, !1);
  var r = Y1(), s = v(f(r), 2);
  kt(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = W1(), c = f(i);
    {
      var u = (S) => {
        var b = U1();
        D(() => he(b, "src", `/f/${e(l).face ?? ""}`)), _(S, b);
      };
      q(c, (S) => {
        e(l).face && S(u);
      });
    }
    var d = v(c, 2), p = f(d), h = v(d, 2), w = f(h);
    D(
      (S) => {
        i.disabled = a(), N(p, `Not ${e(l).name ?? ""}`), N(w, `${S ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => ft(e(l).photos)]
    ), V("click", i, () => t.onnot(e(l))), _(o, i);
  }), _(n, r), It();
}
Bt(["click"]);
var K1 = /* @__PURE__ */ M('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function G1(n, t) {
  Nt(t, !0);
  let a = ae(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ J(null);
  const o = /* @__PURE__ */ B(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  wn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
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
  }), Kn(l, (u) => m(s, u), () => e(s)), Rn(l, (u) => Pn?.(u)), D(() => i = Vt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), V("keydown", l, function(...u) {
    ml?.apply(this, u);
  }), ka(1, l, () => Fs, () => ({ duration: 160 })), ka(2, l, () => Fs, () => ({ duration: 100 })), _(n, l), It();
}
Bt(["keydown"]);
const On = 4, Ys = 220, Wd = 380, nl = {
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
const qi = 28, di = 34, Z1 = 24, al = 28, Kd = 14, Ic = 6, Q1 = 2, $1 = 0.375, em = 0.95, tm = 2e-3, nm = 0.01, am = 0.12, rm = 960, sm = 0.02, om = 800, lm = 640, im = 1.5, cm = 3, um = [1, 0.9, 0.8, 0.7], Gd = 76, Dc = 48, Wn = (n) => n.t ?? 0;
function fi(n, t, a) {
  return t === 0 || Wn(n[t]) !== Wn(n[t - 1]) ? !0 : Dr(n, t, a) !== Dr(n, t - 1, a);
}
const Ui = 8;
function Dr(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Ui && s < n.length && Wn(n[s]) === Wn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const jc = 2 ** 20;
function dm(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && Wn(n[t]) !== Wn(n[t - 1]);
  let d = s && t > 0 && !u ? Dr(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const w = Math.round(wl(n[h]) * jc) / jc, S = s ? Dr(n, h, s) : d;
    l[h - t + 1] = l[h - t] + w, i[h - t + 1] = i[h - t] + w * Yd(r, n[h]), c[h - t + 1] = c[h - t] + (S === d ? 0 : 1), d = S;
  }
  const p = (h, w) => c[w - t] - c[h - t];
  return {
    /** How wide `a` up to `b` are, for each px of height. */
    wide: (h, w) => l[w - t] - l[h - t],
    /** How many days start from `a` up to `b`. */
    started: p,
    /** Whether a day starts at `at`. Without an `order` the sheet is all one. */
    starts: (h) => p(h, h + 1) > 0,
    /** `a` up to `b` on one row: the height that fills it. */
    fill(h, w) {
      const S = p(h + 1, w), b = o ? (al + On) * p(h, w) + Kd * S : (qi - On) * S;
      return (a - On * (w - h - 1) - b + i[w - t] - i[h - t]) / (l[w - t] - l[h - t]);
    }
  };
}
function fm(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let b = n, g; b < t; b = g) {
    for (g = b + 1; g < t && !l(g); ) g++;
    (s || !l(b) || o(b, g) < a * em) && u.fill(1, b - n, g - n);
  }
  const d = (b) => b === n || b === t || l(b) || u[b - n] === 1, p = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), w = new Uint8Array(c + 1);
  p[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const g = b === t ? r : l(b), y = u[b - 1 - n];
    for (let k = b - 1; k >= n && !(u[k - n] !== y || y && !s && i(k + 1, b)); k--) {
      if (!d(k)) continue;
      const E = o(k, b);
      let z = Math.log(E / a) ** 2;
      if (E < a && z >= p[b - n]) break;
      let I = 0;
      if (E > a) {
        const R = tm + (g ? nm : am) * (1 - a / E);
        b === t && !r ? z = 0 : !s && R < z && ([z, I] = [R, 1]);
      }
      s && !l(k) && i(k + 1, b) && (z += sm);
      const T = p[k - n] + z;
      T < p[b - n] && (p[b - n] = T, h[b - n] = k, w[b - n] = I);
    }
  }
  const S = [];
  for (let b = t; b > n; b = S[0].from) {
    const g = h[b - n];
    S.unshift({ from: g, to: b, height: o(g, b), short: w[b - n] === 1 });
  }
  return S;
}
function vm(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Ui, d = dm(n, t, a, o, l, i), p = a <= lm && c >= Wd, h = p ? a * im : c / (1 + $1 * c / a), w = p ? a * cm : om, S = a <= rm;
  let b = t, g = t;
  for (; b < u; ) {
    for (; g < u && d.wide(b, g) * h < a * Ic; ) g++;
    const y = d.wide(b, g) * h < a * Ic;
    if (y && !r) break;
    const k = fm(b, g, h, y, S, d);
    y || (k.length = Math.max(1, k.length - Q1));
    for (const E of k) {
      const z = E.short || E.height > w;
      s(E.from, E.to, Math.round(z ? h : E.height), z), b = E.to;
    }
  }
  return b;
}
function Uo(n, t, a, r, s, o, l = null, i = !1, c = Ys) {
  for (; ; ) {
    const u = a < t.length ? Wn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Wn(t[d]) === u; ) d++;
    const p = d < t.length, h = p ? t.slice(0, d) : t;
    if (a = hm(n, h, a, r, p || s, o, l, i, c * um[u]), !p) return a;
  }
}
function hm(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + On : 0;
  return vm(t, a, r, s, (h, w, S, b = !1) => {
    const g = [];
    for (let z = h; l && z < w; z++) {
      if (!fi(t, z, l)) continue;
      const I = Dr(t, z, l), R = z === 0 || Wn(t[z]) !== Wn(t[z - 1]) ? void 0 : Dr(t, z - 1, l);
      g.push({ at: z, day: I, month: R === void 0 || I?.slice(0, 7) !== R?.slice(0, 7) });
    }
    const y = Wn(t[h]), k = y > 0 && (h === 0 || Wn(t[h - 1]) !== y), E = (g.length && !i ? di + (h > 0 && !k ? Z1 : 0) : 0) + (k ? Gd : 0);
    n.push({ top: d + E, height: S, from: h, to: w, lead: E, loose: b, days: g, beside: i, part: k ? y : 0 }), d += E + S + On;
  }, o, l, i, c);
}
function wr(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += al + On + (l > n.from ? Kd : 0) : l > n.from && (o += qi - On));
    const i = Yd(r, t[l]), c = Math.round(wl(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + On;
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
    const i = s[o.at - n.from].x - On - al;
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
    const d = 1 - 2 * i * l / a, p = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: p(i), open: p(i + J1 * (u + 1) / t) };
  });
}
function Ol(n, t, a, r, s) {
  const o = Xn(n, r.top, r.bottom);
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
function Xn(n, t, a) {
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
  Nt(t, !0);
  const a = (p, h = Zt, w = Zt, S = Zt, b = Zt, g = Zt, y = Zt, k = Zt, E = Zt) => {
    const z = /* @__PURE__ */ B(() => fo(t.size, h()));
    var I = _m(), T = f(I), R = f(T);
    D(() => {
      he(I, "title", S()), he(I, "aria-label", w()), he(I, "aria-disabled", e(z) === null), he(R, "x", b()), he(R, "y", g()), he(R, "width", y()), he(R, "height", k()), he(R, "rx", E());
    }), V("click", I, () => e(z) !== null && t.onzoom(e(z))), _(p, I);
  }, r = /* @__PURE__ */ B(() => Vd(t.size));
  function s(p) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[p.key];
    if (!h) return;
    p.preventDefault();
    const w = fo(t.size, h, Yi);
    w !== null && t.onzoom(w);
  }
  var o = bm(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), D(
    (p) => {
      c = Vt(i, "", c, { "--at": e(r) / 100 }), he(u, "aria-valuetext", `${p ?? ""} pixels tall`), hr(u, e(r));
    },
    [() => Os(t.size)]
  ), V("keydown", u, s), V("input", u, (p) => t.onzoom(Jd(p.currentTarget.valueAsNumber))), _(n, o), It();
}
Bt(["click", "keydown", "input"]);
var ym = /* @__PURE__ */ M('<span class="badge"> </span>'), xm = /* @__PURE__ */ M("Filters<!>", 1), km = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Sm = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Mm = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Em = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Tm = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), Am = /* @__PURE__ */ M("<div><!> <!></div>"), Rm = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Pm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), zm = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Om = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Cm = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), Lm = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Accounts</span></button>', 1), Nm = /* @__PURE__ */ M('<!> <button class="item" data-item=""><span class="name">Sign out</span></button>', 1), Im = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), Dm = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), jm = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Fm = /* @__PURE__ */ M("<button>Stack these</button>"), Bm = /* @__PURE__ */ M('<button class="menu go"> </button>'), Hm = /* @__PURE__ */ M('<span class="in svelte-zne36e"> </span>'), qm = /* @__PURE__ */ M('<button><span class="name svelte-zne36e"> </span> <!></button>'), Um = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), Wm = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Ym = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Km = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), Gm = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Xm(n, t) {
  Nt(t, !0);
  const a = (Ie, gt = Zt, Dt) => {
    let Pt = /* @__PURE__ */ bo(() => bi(Dt?.(), !1));
    var St = km();
    let ke;
    var Ce = f(St);
    {
      var Ve = (tt) => {
        var bt = fn();
        D(() => N(bt, e(Le))), _(tt, bt);
      }, Pe = (tt) => {
        var bt = fn("Style");
        _(tt, bt);
      }, st = (tt) => {
        var bt = xm(), Ht = v(Ke(bt));
        {
          var Ft = (ht) => {
            var At = ym(), qt = f(At);
            D(() => N(qt, e($))), _(ht, At);
          };
          q(Ht, (ht) => {
            e($) && ht(Ft);
          });
        }
        _(tt, bt);
      }, it = (tt) => {
        var bt = fn();
        D(() => N(bt, i().on ? "Stacks" : "Stacks off")), _(tt, bt);
      };
      q(Ce, (tt) => {
        gt() === "sort" ? tt(Ve) : gt() === "mix" ? tt(Pe, 1) : gt() === "filters" ? tt(st, 2) : tt(it, -1);
      });
    }
    D(() => {
      ke = Ge(St, 1, "menu svelte-zne36e", null, ke, { open: e(K) === gt(), on: e(Pt) }), he(St, "aria-expanded", e(K) === gt());
    }), V("click", St, (tt) => Ze(gt(), tt)), _(Ie, St);
  };
  let r = ae(t, "facets", 3, null), s = ae(t, "filters", 19, () => ({})), o = ae(t, "sort", 3, "newest"), l = ae(t, "dates", 3, null), i = ae(t, "stacking", 19, () => ({ on: !1, level: null })), c = ae(t, "total", 3, null), u = ae(t, "tiles", 3, null), d = ae(t, "stacked", 3, null), p = ae(t, "loading", 3, !1), h = ae(t, "day", 3, null), w = ae(t, "selecting", 3, !1), S = ae(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = ae(t, "onfilter", 3, () => {
  }), g = ae(t, "onsort", 3, () => {
  }), y = ae(t, "mixes", 3, null), k = ae(t, "mix", 19, () => ({})), E = ae(t, "onmix", 3, () => {
  }), z = ae(t, "ondates", 3, () => {
  }), I = ae(t, "onstack", 3, () => {
  }), T = ae(t, "onzoom", 3, () => {
  }), R = ae(t, "onclear", 3, () => {
  }), O = ae(t, "onday", 3, () => {
  }), L = ae(t, "onleaveday", 3, () => {
  }), P = ae(t, "onselecting", 3, () => {
  }), Y = ae(t, "oncopy", 3, () => {
  }), j = ae(t, "ondeselect", 3, () => {
  }), W = ae(t, "onstackthese", 3, null), H = ae(t, "ontakeout", 3, null), se = ae(t, "seeingOut", 3, !1), ie = ae(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), Z = ae(t, "onnot", 3, () => {
  }), re = ae(t, "fixing", 3, !1), pe = ae(t, "ontriage", 3, () => {
  }), G = ae(t, "onsignout", 3, null), K = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), ee = /* @__PURE__ */ J(null), X = /* @__PURE__ */ J(0), ue = /* @__PURE__ */ J(null);
  const Se = /* @__PURE__ */ B(() => u() ?? c()), de = /* @__PURE__ */ B(() => i().on ? d() ?? 0 : 0), fe = /* @__PURE__ */ B(() => Id(r(), s())), we = /* @__PURE__ */ B(() => r()?.sorts ?? []), Le = /* @__PURE__ */ B(() => e(we).find((Ie) => Ie.value === o())?.label ?? o()), $ = /* @__PURE__ */ B(() => Object.values(s()).reduce((Ie, gt) => Ie + gt.length, 0)), ye = /* @__PURE__ */ B(() => Dd(e(fe), s()));
  function ce(Ie) {
    b()(Ie.dimension, s()[Ie.dimension].filter((gt) => gt !== Ie.value));
  }
  let me = /* @__PURE__ */ J(!1);
  const Je = /* @__PURE__ */ B(() => e(K) === "filters" ? e(me) : e(ye).length > 0), $e = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, We = /* @__PURE__ */ B(() => Math.min($e[e(K)] ?? 0, e(X))), Oe = /* @__PURE__ */ B(() => Math.max(0, Math.min((e(ue)?.offsetLeft ?? 0) - 13, e(X) - e(We))));
  function Ze(Ie, gt) {
    m(ue, gt.currentTarget, !0), m(me, e(ye).length > 0), m(K, e(K) === Ie ? "" : Ie, !0);
  }
  function Ee() {
    m(K, ""), e(ue)?.focus({ preventScroll: !0 });
  }
  function Xe(Ie) {
    Ie.key === "Escape" && e(K) && Ee();
  }
  let rt = /* @__PURE__ */ J(
    0
    // of the button the list of who is selected stands over
  );
  function yt(Ie) {
    const { left: gt, width: Dt } = Ie.currentTarget.getBoundingClientRect();
    m(rt, gt + Dt / 2), Ze("who", Ie);
  }
  function De(Ie) {
    m(K, ""), Z()(Ie);
  }
  function Qe(Ie) {
    e(K) && !Ie.target.closest(".popover, [aria-haspopup]") && m(K, "");
  }
  function ge(Ie) {
    e(K) && !Ie.target.closest(".popover, [aria-haspopup]") && m(K, "");
  }
  zt(() => {
    h()?.day, m(K, "");
  }), wn(() => {
    const Ie = new ResizeObserver(([gt]) => {
      const Dt = Math.round(gt.borderBoxSize?.[0]?.blockSize ?? gt.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Dt + "px");
    });
    return Ie.observe(e(ee)), () => {
      Ie.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var be = Gm();
  Ot("keydown", mn, Xe), Ot("pointerdown", mn, Qe), Ot("focusin", mn, ge);
  var Te = Ke(be), Fe = f(Te), at = f(Fe);
  let pt;
  var Rt = f(at), le = f(Rt), te = f(le), Ae = v(le, 2), je = f(Ae), ct = v(Ae, 2);
  {
    var xt = (Ie) => {
      var gt = Sm(), Dt = v(Ke(gt), 2), Pt = f(Dt), St = v(Dt, 2), ke = f(St);
      D(
        (Ce) => {
          N(Pt, Ce), N(ke, e(de) === 1 ? "stack" : "stacks");
        },
        [() => ft(e(de))]
      ), _(Ie, gt);
    };
    q(ct, (Ie) => {
      e(de) && Ie(xt);
    });
  }
  Rn(at, (Ie) => Pn?.(Ie));
  var qe = v(Fe, 2), Ne = f(qe);
  let ut;
  var mt = f(Ne);
  {
    var Mt = (Ie) => {
      var gt = Mm(), Dt = Ke(gt), Pt = f(Dt), St = v(Dt, 2), ke = f(St), Ce = v(ke, 2), Ve = f(Ce), Pe = v(Ce, 2), st = v(St, 2), it = f(st);
      a(it, () => "stacks", () => !i().on);
      var tt = v(it, 2);
      Fc(tt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var bt = v(tt, 2);
      ai(bt, {}), D(
        (Ht, Ft, ht) => {
          he(ke, "title", Ht), ke.disabled = !h().previous, N(Ve, Ft), he(Pe, "title", ht), Pe.disabled = !h().next;
        },
        [
          () => h().previous ? mr(h().previous) : "No earlier photos",
          () => mr(h().day),
          () => h().next ? mr(h().next) : "No later photos"
        ]
      ), V("click", Pt, () => L()()), V("click", ke, () => O()(h().previous)), V("click", Pe, () => O()(h().next)), _(Ie, gt);
    }, vt = (Ie) => {
      var gt = Rm(), Dt = Ke(gt), Pt = f(Dt);
      a(Pt, () => "sort");
      var St = v(Pt, 2);
      {
        var ke = (qt) => {
          {
            let Ut = /* @__PURE__ */ B(() => Bd(k()));
            a(qt, () => "mix", () => e(Ut));
          }
        };
        q(St, (qt) => {
          y() && qt(ke);
        });
      }
      var Ce = v(St, 2);
      a(Ce, () => "filters", () => e($) > 0);
      var Ve = v(Ce, 2);
      a(Ve, () => "stacks", () => !i().on);
      var Pe = v(Ve, 2);
      let st;
      var it = v(Pe, 2);
      {
        var tt = (qt) => {
          var Ut = Am();
          let kn;
          var _n = f(Ut);
          kt(_n, 17, () => e(ye), (Jt) => Jt.dimension + " " + Jt.value, (Jt, Qt) => {
            var Sn = Em(), Ua = f(Sn), un = f(Ua);
            D(() => {
              he(Sn, "title", `${e(Qt).title ?? ""}: ${e(Qt).label ?? ""}`), he(Sn, "aria-label", `Remove ${e(Qt).title ?? ""}: ${e(Qt).label ?? ""}`), N(un, e(Qt).label);
            }), V("click", Sn, () => ce(e(Qt))), _(Jt, Sn);
          });
          var Zn = v(_n, 2);
          {
            var In = (Jt) => {
              var Qt = Tm();
              V("click", Qt, () => R()()), _(Jt, Qt);
            };
            q(Zn, (Jt) => {
              e(ye).length > 1 && Jt(In);
            });
          }
          D(() => kn = Ge(Ut, 1, "chips svelte-zne36e", null, kn, { waiting: !e(Je) })), _(qt, Ut);
        };
        q(it, (qt) => {
          (e(ye).length || e(Je)) && qt(tt);
        });
      }
      var bt = v(Dt, 2), Ht = f(bt);
      Fc(Ht, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var Ft = v(Ht, 2);
      ai(Ft, {});
      var ht = v(Ft, 2);
      let At;
      D(() => {
        st = Ge(Pe, 1, "menu svelte-zne36e", null, st, { on: w() }), he(Pe, "aria-checked", w()), At = Ge(ht, 1, "menu round svelte-zne36e", null, At, { open: e(K) === "more" }), he(ht, "aria-expanded", e(K) === "more");
      }), V("click", Pe, () => P()(!w())), V("click", ht, (qt) => Ze("more", qt)), _(Ie, gt);
    };
    q(mt, (Ie) => {
      h() ? Ie(Mt) : Ie(vt, -1);
    });
  }
  Rn(Ne, (Ie) => Pn?.(Ie));
  var Q = v(Ne, 2);
  {
    var xe = (Ie) => {
      to(Ie, {
        label: "Sort",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(We);
        },
        children: (gt, Dt) => {
          var Pt = Cm(), St = Ke(Pt);
          kt(St, 23, () => e(we), (Ve) => Ve.value, (Ve, Pe, st) => {
            var it = Pm();
            let tt;
            var bt = f(it), Ht = f(bt);
            D(() => {
              tt = Ge(it, 1, "item svelte-zne36e", null, tt, {
                pair: e(st) > 0 && e(st) % 2 === 0,
                on: e(Pe).value === o()
              }), he(it, "aria-checked", e(Pe).value === o()), he(it, "data-current", e(Pe).value === o()), N(Ht, e(Pe).label);
            }), V("click", it, () => {
              g()(e(Pe).value), Ee();
            }), _(Ve, it);
          });
          var ke = v(St, 2);
          {
            var Ce = (Ve) => {
              var Pe = Om(), st = v(f(Pe), 2);
              kt(st, 21, () => Di, (it) => it.value, (it, tt) => {
                var bt = zm();
                let Ht;
                var Ft = f(bt);
                D(() => {
                  Ht = Ge(bt, 1, "segment", null, Ht, { on: e(tt).value === l() }), he(bt, "aria-checked", e(tt).value === l()), N(Ft, e(tt).label);
                }), V("click", bt, () => z()(e(tt).value)), _(it, bt);
              }), _(Ve, Pe);
            };
            q(ke, (Ve) => {
              l() !== null && Ve(Ce);
            });
          }
          _(gt, Pt);
        },
        $$slots: { default: !0 }
      });
    }, He = (Ie) => {
      to(Ie, {
        label: "Style",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(We);
        },
        children: (gt, Dt) => {
          Hd(gt, {
            get groups() {
              return y();
            },
            get mix() {
              return k();
            },
            get onmix() {
              return E();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, et = (Ie) => {
      to(Ie, {
        label: "Filters",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(We);
        },
        children: (gt, Dt) => {
          jd(gt, {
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
    }, wt = (Ie) => {
      to(Ie, {
        label: "Stacks",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(We);
        },
        children: (gt, Dt) => {
          {
            let Pt = /* @__PURE__ */ B(() => r()?.stacking), St = /* @__PURE__ */ B(() => !p() && c() !== null && c() === u());
            qd(gt, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Pt);
              },
              get selected() {
                return S();
              },
              get none() {
                return e(St);
              },
              get onstack() {
                return I();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, _t = (Ie) => {
      to(Ie, {
        label: "More",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(We);
        },
        children: (gt, Dt) => {
          var Pt = Dm(), St = f(Pt);
          {
            var ke = (Ve) => {
              var Pe = Nm(), st = Ke(Pe);
              {
                var it = (bt) => {
                  var Ht = Lm(), Ft = Ke(Ht), ht = v(Ft, 2);
                  V("click", Ft, () => location.assign("/people")), V("click", ht, () => location.assign("/accounts")), _(bt, Ht);
                };
                q(st, (bt) => {
                  ls && bt(it);
                });
              }
              var tt = v(st, 2);
              V("click", tt, () => G()()), _(Ve, Pe);
            }, Ce = (Ve) => {
              var Pe = Im(), st = Ke(Pe), it = v(st, 2), tt = v(it, 2), bt = v(tt, 2);
              V("click", st, () => location.assign("/add")), V("click", it, () => location.assign("/people")), V("click", tt, () => pe()()), V("click", bt, () => location.assign("/out")), _(Ve, Pe);
            };
            q(St, (Ve) => {
              G() ? Ve(ke) : Ve(Ce, -1);
            });
          }
          _(gt, Pt);
        },
        $$slots: { default: !0 }
      });
    };
    q(Q, (Ie) => {
      e(K) === "sort" ? Ie(xe) : e(K) === "mix" && y() ? Ie(He, 1) : e(K) === "filters" ? Ie(et, 2) : e(K) === "stacks" ? Ie(wt, 3) : e(K) === "more" && Ie(_t, 4);
    });
  }
  Kn(Te, (Ie) => m(ee, Ie), () => e(ee));
  var lt = v(Te, 2);
  {
    var Tt = (Ie) => {
      var gt = Km(), Dt = Ke(gt), Pt = f(Dt);
      {
        var St = (Pe) => {
          var st = Wm(), it = Ke(st), tt = f(it), bt = f(tt), Ht = v(tt, 2), Ft = f(Ht), ht = v(Ht, 2);
          {
            var At = (un) => {
              var en = jm(), tn = v(Ke(en), 2), na = f(tn), aa = v(tn, 2), bn = f(aa);
              D(
                (ca) => {
                  N(na, ca), N(bn, S().stacks === 1 ? "stack" : "stacks");
                },
                [() => ft(S().stacks)]
              ), _(un, en);
            };
            q(ht, (un) => {
              S().stacks && un(At);
            });
          }
          var qt = v(it, 2);
          {
            var Ut = (un) => {
              var en = Fm();
              let tn;
              D(() => {
                tn = Ge(en, 1, "menu", null, tn, { go: !ie().theirs }), en.disabled = re();
              }), V("click", en, () => W()()), _(un, en);
            };
            q(qt, (un) => {
              W() && un(Ut);
            });
          }
          var kn = v(qt, 2);
          {
            var _n = (un) => {
              var en = Bm(), tn = f(en);
              D(() => {
                en.disabled = re(), N(tn, se() ? "Put back" : "Take out");
              }), V("click", en, () => H()()), _(un, en);
            };
            q(kn, (un) => {
              H() && un(_n);
            });
          }
          var Zn = v(kn, 2);
          {
            var In = (un) => {
              const en = /* @__PURE__ */ B(() => {
                const { name: Gn, photos: Be } = ie().one;
                return { name: Gn, photos: Be };
              });
              var tn = qm();
              let na;
              var aa = f(tn), bn = f(aa), ca = v(aa, 2);
              {
                var ar = (Gn) => {
                  var Be = Hm(), wa = f(Be);
                  D((jr) => N(wa, `in ${jr ?? ""}`), [() => ft(e(en).photos)]), _(Gn, Be);
                };
                q(ca, (Gn) => {
                  e(en).photos < S().photos && Gn(ar);
                });
              }
              D(() => {
                na = Ge(tn, 1, "menu not svelte-zne36e", null, na, { go: ie().theirs }), tn.disabled = re(), he(tn, "title", `${e(en).name ?? ""} is in none of the selected photos`), N(bn, `Not ${e(en).name ?? ""}`);
              }), V("click", tn, () => De(ie().one)), _(un, tn);
            };
            q(Zn, (un) => {
              ie().one && un(In);
            });
          }
          var Jt = v(Zn, 2);
          {
            var Qt = (un) => {
              var en = Um();
              let tn;
              var na = f(en);
              {
                var aa = (bn) => {
                  var ca = fn("Wrong person");
                  _(bn, ca);
                };
                q(na, (bn) => {
                  ie().one || bn(aa);
                });
              }
              D(() => {
                tn = Ge(en, 1, "menu svelte-zne36e", null, tn, { round: ie().one, open: e(K) === "who" }), en.disabled = re(), he(en, "aria-label", ie().one ? "Somebody else who is not in these" : null), he(en, "aria-expanded", e(K) === "who");
              }), V("click", en, yt), _(un, en);
            };
            q(Jt, (un) => {
              ie().all.length > 1 && un(Qt);
            });
          }
          var Sn = v(Jt, 2), Ua = v(Sn, 2);
          D(
            (un) => {
              N(bt, un), N(Ft, S().photos === 1 ? "photo" : "photos");
            },
            [() => ft(S().photos)]
          ), V("click", Sn, () => Y()()), V("click", Ua, () => j()()), _(Pe, st);
        }, ke = (Pe) => {
          var st = Ym(), it = v(Ke(st), 2);
          V("click", it, () => P()(!1)), _(Pe, st);
        };
        q(Pt, (Pe) => {
          S().photos ? Pe(St) : Pe(ke, -1);
        });
      }
      Rn(Dt, (Pe) => Pn?.(Pe));
      var Ce = v(Dt, 2);
      {
        var Ve = (Pe) => {
          G1(Pe, {
            get x() {
              return e(rt);
            },
            get people() {
              return ie().all;
            },
            get disabled() {
              return re();
            },
            onnot: De
          });
        };
        q(Ce, (Pe) => {
          e(K) === "who" && ie().all.length && Pe(Ve);
        });
      }
      ka(1, Dt, () => Fs, () => ({ duration: 180 })), ka(2, Dt, () => Fs, () => ({ duration: 120 })), _(Ie, gt);
    };
    q(lt, (Ie) => {
      w() && !h() && Ie(Tt);
    });
  }
  D(
    (Ie) => {
      pt = Ge(at, 1, "glass lifts tally svelte-zne36e", null, pt, { paired: i().on, loading: p() }), he(at, "aria-busy", p()), N(te, Ie), N(je, e(Se) === 1 ? "photo" : "photos"), ut = Ge(Ne, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Je) });
    },
    [() => e(Se) === null ? "…" : ft(e(Se))]
  ), Ir(qe, "clientWidth", (Ie) => m(X, Ie)), _(n, be), It();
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
  ), p = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), w = parseFloat(o[`margin${d[0]}`]), S = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), g = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (y) => `overflow: hidden;opacity: ${Math.min(y * 20, 1) * l};${i}: ${y * c}px;padding-${u[0]}: ${y * p}px;padding-${u[1]}: ${y * h}px;margin-${u[0]}: ${y * w}px;margin-${u[1]}: ${y * S}px;border-${u[0]}-width: ${y * b}px;border-${u[1]}-width: ${y * g}px;min-${i}: 0`
  };
}
var Zm = /* @__PURE__ */ Jn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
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
  D(() => he(s, "d", a[t.name])), _(n, r);
}
var Qm = /* @__PURE__ */ M('<span class="n"> </span>'), $m = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), e0 = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), t0 = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), n0 = /* @__PURE__ */ M('<p class="quiet svelte-1rx2grp">There is a newer version of this app. Open this site in Chrome to get it, and install it over this one.</p>'), a0 = /* @__PURE__ */ M('<a class="item svelte-1rx2grp" href="/app" download="" data-item=""><span class="name">Get the Android app<small class="svelte-1rx2grp">It brings photos in with the app closed</small></span></a>'), r0 = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <!> <p class="quiet svelte-1rx2grp"> </p></div>');
function s0(n, t) {
  Nt(t, !0), wn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [hl]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ B(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((y) => {
      const [k, E] = a[y.edge] ?? [`Up to ${y.edge} pixels`, "To zoom in further"];
      return { ...y, name: k, hint: E };
    })
  ]), s = /* @__PURE__ */ B(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ B(() => `${ta(t.keeping.done)} of ${ta(t.keeping.total)}`), l = /* @__PURE__ */ B(() => t.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ B(() => ({
    working: t.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    sealing: `Encrypting the photos already here: ${e(o)}. ${e(l)}`,
    wifi: `${t.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: t.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var c = r0(), u = f(c);
  kt(u, 21, () => e(r), (y) => y.edge, (y, k) => {
    var E = $m();
    let z;
    var I = f(E), T = f(I), R = v(T), O = f(R), L = v(I, 2);
    {
      var P = (Y) => {
        var j = Qm(), W = f(j);
        D((H) => N(W, H), [() => ta(e(k).bytes)]), _(Y, j);
      };
      q(L, (Y) => {
        e(k).bytes && Y(P);
      });
    }
    D(() => {
      z = Ge(E, 1, "item svelte-1rx2grp", null, z, { on: e(k).edge === t.keeping.level }), he(E, "aria-checked", e(k).edge === t.keeping.level), N(T, e(k).name), N(O, e(k).hint);
    }), V("click", E, () => e(k).edge !== t.keeping.level && t.onkeep(e(k).edge)), _(y, E);
  });
  var d = v(u, 2);
  {
    var p = (y) => {
      var k = t0(), E = f(k);
      {
        var z = (R) => {
          var O = e0(), L = f(O);
          let P;
          D(() => P = Vt(L, "", P, { width: `${e(s) * 100}%` })), _(R, O);
        };
        q(E, (R) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && R(z);
        });
      }
      var I = v(E, 2), T = f(I);
      D(() => N(T, e(i))), _(y, k);
    };
    q(d, (y) => {
      t.keeping.level && e(i) && y(p);
    });
  }
  var h = v(d, 2);
  {
    var w = (y) => {
      var k = n0();
      _(y, k);
    }, S = (y) => {
      var k = a0();
      _(y, k);
    };
    q(h, (y) => {
      t.keeping.app && t.keeping.closed ? y(w) : t.keeping.app && y(S, 1);
    });
  }
  var b = v(h, 2), g = f(b);
  D(() => N(g, `${t.keeping.sealed ? "Kept photos are encrypted, and open" : "Kept photos open"} without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.`)), _(n, c), It();
}
Bt(["click"]);
var o0 = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function Jr(n, t) {
  Nt(t, !0);
  let a = ae(t, "slim", 3, !1), r = /* @__PURE__ */ J(null);
  wn(() => e(r).focus({ preventScroll: !0 }));
  function s(c, { duration: u }) {
    const d = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return c.style.transformOrigin = `${t.from - c.offsetLeft}px calc(100% + 30px)`, {
      duration: d ? 0 : u,
      css: (p) => {
        const h = (1 - p) ** 3;
        return `opacity: ${Math.min(1, p * 1.6)}; transform: translateY(${10 * h}px) scale(${1 - 0.1 * h})`;
      }
    };
  }
  var o = o0();
  let l;
  var i = f(o);
  Mo(i, () => t.children), Kn(o, (c) => m(r, c), () => e(r)), Rn(o, (c) => Pn?.(c)), D(() => {
    l = Ge(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), he(o, "aria-label", t.label);
  }), V("keydown", o, function(...c) {
    ml?.apply(this, c);
  }), ka(1, o, () => s, () => ({ duration: 240 })), ka(2, o, () => s, () => ({ duration: 120 })), _(n, o), It();
}
Bt(["keydown"]);
var l0 = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function i0(n, t) {
  Nt(t, !0);
  let a = /* @__PURE__ */ J(!1);
  const r = /* @__PURE__ */ B(() => Vd(t.size) / 100);
  function s(b) {
    const g = fo(t.size, b);
    g !== null && t.onzoom(g);
  }
  function o(b) {
    const g = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    g && (b.preventDefault(), b.stopPropagation(), s(g));
  }
  var l = l0();
  let i, c;
  var u = f(l), d = f(u);
  is(d, { name: "smaller" });
  var p = v(u, 2), h = v(f(p), 4), w = v(p, 2), S = f(w);
  is(S, { name: "larger" }), D(
    (b, g) => {
      i = Ge(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Vt(l, "", c, { "--at": e(r) }), u.disabled = b, he(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), hr(h, e(r) * 100), w.disabled = g;
    },
    [
      () => fo(t.size, -1) === null,
      () => fo(t.size, 1) === null
    ]
  ), V("click", u, () => s(-1)), V("input", h, (b) => t.onzoom(Jd(b.currentTarget.valueAsNumber))), V("keydown", h, o), V("pointerdown", h, () => m(a, !0)), V("pointerup", h, () => m(a, !1)), Ot("pointercancel", h, () => m(a, !1)), V("change", h, () => m(a, !1)), V("click", w, () => s(1)), _(n, l), It();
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
  var l = d0(), i = f(l);
  is(i, {
    get name() {
      return t();
    }
  }), D(() => {
    he(l, "aria-label", a()), l.disabled = e(o);
  }), V("click", l, function(...c) {
    r()?.apply(this, c);
  }), _(n, l);
}, Bc = (n, t = Zt, a = Zt, r = Zt, s = Zt) => {
  var o = h0();
  kt(o, 21, a, (l) => l.value, (l, i) => {
    var c = v0();
    let u;
    var d = f(c);
    D(() => {
      u = Ge(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), he(c, "aria-checked", e(i).value === r()), N(d, e(i).label);
    }), V("click", c, () => s()(e(i).value)), _(l, c);
  }), D(() => he(o, "aria-label", t())), _(n, o);
};
var c0 = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), u0 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), d0 = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), f0 = /* @__PURE__ */ M("<!> <!> <!>", 1), v0 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), h0 = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), g0 = /* @__PURE__ */ M('<button aria-label="People"><!></button>'), p0 = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), m0 = /* @__PURE__ */ M('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), w0 = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), _0 = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), b0 = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), y0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), x0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), k0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), S0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), M0 = /* @__PURE__ */ M('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), E0 = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), T0 = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), A0 = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), R0 = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), P0 = /* @__PURE__ */ M('<button class="clear svelte-cmxzsd">Accounts</button>'), z0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), O0 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), C0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), L0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), N0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), I0 = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), D0 = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), j0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), F0 = /* @__PURE__ */ M('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function B0(n, t) {
  Nt(t, !0);
  const a = (ke, Ce = Zt, Ve = Zt, Pe = Zt, st) => {
    let it = /* @__PURE__ */ bo(() => bi(st?.(), 0));
    var tt = u0();
    let bt;
    var Ht = f(tt);
    is(Ht, {
      get name() {
        return Ve();
      }
    });
    var Ft = v(Ht, 2);
    {
      var ht = (At) => {
        var qt = c0(), Ut = f(qt);
        D(() => N(Ut, e(it))), _(At, qt);
      };
      q(Ft, (At) => {
        e(it) && At(ht);
      });
    }
    D(() => {
      bt = Ge(tt, 1, "tool svelte-cmxzsd", null, bt, { on: e(ue) === Ce() }), he(tt, "aria-label", Pe()), he(tt, "aria-expanded", e(ue) === Ce());
    }), V("click", tt, (At) => yt(Ce(), At)), _(ke, tt);
  }, r = (ke) => {
    var Ce = f0(), Ve = Ke(Ce);
    a(Ve, () => "stacks", () => "stacks", () => "Stacks");
    var Pe = v(Ve, 2);
    a(Pe, () => "zoom", () => "zoom", () => "Zoom");
    var st = v(Pe, 2);
    bs(st, () => e(we) === "dark" ? "sun" : "moon", () => e(we) === "dark" ? "White background" : "Black background", () => () => m(we, Ci(e(we) === "dark" ? "light" : "dark"), !0)), _(ke, Ce);
  };
  let s = ae(t, "facets", 3, null), o = ae(t, "filters", 19, () => ({})), l = ae(t, "sort", 3, "newest"), i = ae(t, "dates", 3, null), c = ae(t, "stacking", 19, () => ({ on: !1, level: null })), u = ae(t, "total", 3, null), d = ae(t, "tiles", 3, null), p = ae(t, "stacked", 3, null), h = ae(t, "loading", 3, !1), w = ae(t, "day", 3, null), S = ae(t, "selecting", 3, !1), b = ae(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), g = ae(t, "onfilter", 3, () => {
  }), y = ae(t, "onsort", 3, () => {
  }), k = ae(t, "mixes", 3, null), E = ae(t, "mix", 19, () => ({})), z = ae(t, "onmix", 3, () => {
  }), I = ae(t, "ondates", 3, () => {
  }), T = ae(t, "onstack", 3, () => {
  }), R = ae(t, "onzoom", 3, () => {
  }), O = ae(t, "onclear", 3, () => {
  }), L = ae(t, "onday", 3, () => {
  }), P = ae(t, "onleaveday", 3, () => {
  }), Y = ae(t, "onselecting", 3, () => {
  }), j = ae(t, "oncopy", 3, () => {
  }), W = ae(t, "onstackthese", 3, null), H = ae(t, "ontakeout", 3, null), se = ae(t, "seeingOut", 3, !1), ie = ae(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), Z = ae(t, "onnot", 3, () => {
  }), re = ae(t, "fixing", 3, !1), pe = ae(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), G = ae(
    t,
    "onpeople",
    3,
    null
    // the same
  ), K = ae(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), ee = ae(t, "onkeep", 3, () => {
  }), X = ae(t, "onlookkeep", 3, () => {
  }), ue = /* @__PURE__ */ J(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), Se = /* @__PURE__ */ J(0), de = null, fe = /* @__PURE__ */ J(null), we = /* @__PURE__ */ J(Wt(Oi())), Le = /* @__PURE__ */ J(
    !1
    // the corner's icon has opened into its words
  );
  const $ = /* @__PURE__ */ B(() => d() ?? u()), ye = /* @__PURE__ */ B(() => c().on ? p() ?? 0 : 0), ce = /* @__PURE__ */ B(() => Id(s(), o())), me = /* @__PURE__ */ B(() => Dd(e(ce), o())), Je = /* @__PURE__ */ B(() => S() && !w()), $e = (ke, Ce) => `${ft(ke)} ${ke === 1 ? Ce : Ce + "s"}`, We = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Oe = /* @__PURE__ */ B(() => s()?.sorts ?? []), Ze = /* @__PURE__ */ B(() => e(Oe).flatMap((ke, Ce) => Ce % 2 ? [] : [
    {
      name: We[ke.value] ?? ke.label,
      ways: e(Oe).slice(Ce, Ce + 2)
    }
  ])), Ee = /* @__PURE__ */ B(() => e(Ze).find(({ ways: ke }) => ke.some((Ce) => Ce.value === l()))), Xe = /* @__PURE__ */ B(() => e(Oe).find((ke) => ke.value === l())?.label ?? "");
  function rt(ke) {
    g()(ke.dimension, o()[ke.dimension].filter((Ce) => Ce !== ke.value));
  }
  function yt(ke, Ce) {
    de = Ce.currentTarget;
    const { left: Ve, width: Pe } = de.getBoundingClientRect();
    m(Se, Ve + Pe / 2), m(ue, e(ue) === ke ? "" : ke, !0);
  }
  zt(() => e(ue) ? mo(() => m(ue, "")) : void 0), zt(() => e(Je) && !e(ue) ? mo(() => Y()(!1)) : void 0);
  function De(ke) {
    ke.key !== "Escape" || !e(ue) || (m(ue, ""), de?.focus({ preventScroll: !0 }));
  }
  function Qe() {
    e(Le) && pe()(), m(Le, !e(Le));
  }
  zt(() => {
    if (!e(Le)) return;
    const ke = setTimeout(() => m(Le, !1), 5e3);
    return () => clearTimeout(ke);
  });
  function ge(ke) {
    ke.target.closest(".out") || m(Le, !1), !(!e(ue) || ke.target.closest(".popover, .pill, .corner")) && (ke.preventDefault(), ke.stopPropagation(), m(ue, ""));
  }
  zt(() => {
    w()?.day, e(Je), m(ue, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", e(ue) || e(Le) ? "hidden" : "visible"));
  const be = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  wn(() => {
    const ke = document.documentElement.style, Ce = new ResizeObserver(() => ke.setProperty("--header-h", `calc(${e(fe).offsetHeight}px - var(--header-top))`));
    Ce.observe(e(fe));
    for (const [Ve, Pe] of Object.entries(be)) ke.setProperty(Ve, Pe);
    return () => {
      Ce.disconnect();
      for (const Ve in be) ke.removeProperty(Ve);
    };
  });
  var Te = F0();
  Ot("keydown", mn, De), Ot("click", mn, ge, !0);
  var Fe = Ke(Te);
  let at;
  var pt = f(Fe);
  let Rt;
  var le = f(pt), te = v(pt, 2), Ae = f(te), je = v(te, 2);
  {
    var ct = (ke) => {
      var Ce = g0();
      let Ve;
      var Pe = f(Ce);
      is(Pe, { name: "person" }), D(() => Ve = Ge(Ce, 1, "corner svelte-cmxzsd", null, Ve, { away: e(Le), beside: K() })), V("click", Ce, () => G()()), _(ke, Ce);
    };
    q(je, (ke) => {
      G() && !w() && ke(ct);
    });
  }
  var xt = v(je, 2);
  {
    var qe = (ke) => {
      var Ce = p0();
      let Ve;
      var Pe = f(Ce);
      is(Pe, { name: "keep" }), D(() => {
        Ve = Ge(Ce, 1, "corner svelte-cmxzsd", null, Ve, { away: e(Le) }), he(Ce, "aria-expanded", e(ue) === "keep");
      }), V("click", Ce, (st) => yt("keep", st)), _(ke, Ce);
    };
    q(xt, (ke) => {
      K() && !w() && ke(qe);
    });
  }
  var Ne = v(xt, 2);
  {
    var ut = (ke) => {
      var Ce = m0();
      let Ve;
      var Pe = f(Ce);
      is(Pe, { name: "out" }), D(() => {
        Ve = Ge(Ce, 1, "out svelte-cmxzsd", null, Ve, { open: e(Le) }), he(Ce, "aria-expanded", e(Le));
      }), V("click", Ce, Qe), _(ke, Ce);
    };
    q(Ne, (ke) => {
      pe() && !w() && ke(ut);
    });
  }
  var mt = v(Ne, 2);
  {
    var Mt = (ke) => {
      var Ce = _0();
      kt(Ce, 21, () => e(me), (Ve) => Ve.dimension + " " + Ve.value, (Ve, Pe) => {
        var st = w0(), it = f(st), tt = f(it);
        D(() => {
          he(st, "aria-label", `Remove ${e(Pe).title ?? ""}: ${e(Pe).label ?? ""}`), N(tt, e(Pe).label);
        }), V("click", st, () => rt(e(Pe))), _(Ve, st);
      }), _(ke, Ce);
    };
    q(mt, (ke) => {
      e(me).length && !w() && ke(Mt);
    });
  }
  Kn(Fe, (ke) => m(fe, ke), () => e(fe));
  var vt = v(Fe, 2);
  let Q;
  var xe = f(vt);
  {
    var He = (ke) => {
      var Ce = E0(), Ve = Ke(Ce);
      bs(Ve, () => "close", () => "Stop selecting", () => () => Y()(!1));
      var Pe = v(Ve, 2), st = f(Pe);
      {
        var it = (Ft) => {
          var ht = y0(), At = Ke(ht), qt = f(At), Ut = v(At, 2);
          {
            var kn = (_n) => {
              var Zn = b0(), In = f(Zn);
              D((Jt) => N(In, Jt), [() => $e(b().stacks, "stack")]), _(_n, Zn);
            };
            q(Ut, (_n) => {
              b().stacks && _n(kn);
            });
          }
          D((_n) => N(qt, _n), [() => $e(b().photos, "photo")]), _(Ft, ht);
        }, tt = (Ft) => {
          var ht = x0();
          _(Ft, ht);
        };
        q(st, (Ft) => {
          b().photos ? Ft(it) : Ft(tt, -1);
        });
      }
      var bt = v(Pe, 2);
      {
        var Ht = (Ft) => {
          var ht = M0(), At = Ke(ht);
          {
            var qt = (Jt) => {
              a(Jt, () => "who", () => "person", () => "Who is not in these photos");
            };
            q(At, (Jt) => {
              ie().all.length && Jt(qt);
            });
          }
          var Ut = v(At, 2), kn = v(Ut, 2);
          {
            var _n = (Jt) => {
              var Qt = k0();
              D(() => Qt.disabled = re()), V("click", Qt, () => W()()), _(Jt, Qt);
            };
            q(kn, (Jt) => {
              W() && Jt(_n);
            });
          }
          var Zn = v(kn, 2);
          {
            var In = (Jt) => {
              var Qt = S0(), Sn = f(Qt);
              D(() => {
                Qt.disabled = re(), N(Sn, se() ? "Put back" : "Take out");
              }), V("click", Qt, () => H()()), _(Jt, Qt);
            };
            q(Zn, (Jt) => {
              H() && Jt(In);
            });
          }
          V("click", Ut, () => j()()), _(Ft, ht);
        };
        q(bt, (Ft) => {
          b().photos && Ft(Ht);
        });
      }
      _(ke, Ce);
    }, et = (ke) => {
      var Ce = T0(), Ve = Ke(Ce);
      bs(Ve, () => "close", () => "Back to all photos", () => () => P()());
      var Pe = v(Ve, 2);
      bs(Pe, () => "back", () => "Previous day", () => () => L()(w().previous), () => !w().previous);
      var st = v(Pe, 2);
      bs(st, () => "next", () => "Next day", () => () => L()(w().next), () => !w().next);
      var it = v(st, 2);
      r(it), _(ke, Ce);
    }, wt = (ke) => {
      var Ce = A0(), Ve = Ke(Ce);
      a(Ve, () => "filters", () => "filter", () => "Filters", () => e(me).length);
      var Pe = v(Ve, 2);
      a(Pe, () => "sort", () => "sort", () => "Sort");
      var st = v(Pe, 2);
      {
        var it = (Ht) => {
          a(Ht, () => "mix", () => "mix", () => "Style");
        };
        q(st, (Ht) => {
          k() && Ht(it);
        });
      }
      var tt = v(st, 2);
      r(tt);
      var bt = v(tt, 2);
      bs(bt, () => "select", () => "Select", () => () => Y()(!0)), _(ke, Ce);
    };
    q(xe, (ke) => {
      e(Je) ? ke(He) : w() ? ke(et, 1) : ke(wt, -1);
    });
  }
  Rn(vt, (ke) => Pn?.(ke));
  var _t = v(vt, 2);
  {
    var lt = (ke) => {
      Jr(ke, {
        label: "Filters",
        get from() {
          return e(Se);
        },
        children: (Ce, Ve) => {
          var Pe = z0(), st = Ke(Pe), it = v(f(st), 2);
          {
            var tt = (ht) => {
              var At = R0(), qt = Ke(At), Ut = f(qt), kn = v(qt, 2);
              D((_n) => N(Ut, _n), [
                () => e($) === null ? "" : $e(e($), "photo")
              ]), V("click", kn, () => O()()), _(ht, At);
            }, bt = (ht) => {
              var At = P0();
              V("click", At, () => location.assign("/accounts")), _(ht, At);
            };
            q(it, (ht) => {
              e(me).length ? ht(tt) : ls && ht(bt, 1);
            });
          }
          var Ht = v(st, 2), Ft = f(Ht);
          jd(Ft, {
            get dimensions() {
              return e(ce);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return g();
            }
          }), _(Ce, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Tt = (ke) => {
      Jr(ke, {
        label: "Sort",
        get from() {
          return e(Se);
        },
        children: (Ce, Ve) => {
          var Pe = N0(), st = v(Ke(Pe), 2), it = f(st);
          kt(it, 21, () => e(Ze), (ht) => ht.name, (ht, At) => {
            var qt = O0();
            let Ut;
            var kn = f(qt), _n = f(kn);
            D(() => {
              Ut = Ge(qt, 1, "item svelte-cmxzsd", null, Ut, { on: e(At) === e(Ee) }), he(qt, "aria-checked", e(At) === e(Ee)), N(_n, e(At).name);
            }), V("click", qt, () => e(At) !== e(Ee) && y()(e(At).ways[0].value)), _(ht, qt);
          });
          var tt = v(it, 2);
          {
            var bt = (ht) => {
              var At = C0(), qt = f(At);
              Bc(qt, () => "Order", () => e(Ee).ways, l, y), _(ht, At);
            };
            q(tt, (ht) => {
              e(Ee) && ht(bt);
            });
          }
          var Ht = v(tt, 2);
          {
            var Ft = (ht) => {
              var At = L0(), qt = v(f(At), 2);
              Bc(qt, () => "Dates", () => Di, i, I), ka(3, At, () => Jm, () => ({ duration: 200 })), _(ht, At);
            };
            q(Ht, (ht) => {
              i() !== null && ht(Ft);
            });
          }
          _(Ce, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Ie = (ke) => {
      Jr(ke, {
        label: "Style",
        get from() {
          return e(Se);
        },
        children: (Ce, Ve) => {
          var Pe = I0(), st = f(Pe);
          Hd(st, {
            get groups() {
              return k();
            },
            get mix() {
              return E();
            },
            get onmix() {
              return z();
            }
          }), _(Ce, Pe);
        },
        $$slots: { default: !0 }
      });
    }, gt = (ke) => {
      Jr(ke, {
        label: "Stacks",
        get from() {
          return e(Se);
        },
        children: (Ce, Ve) => {
          var Pe = D0(), st = f(Pe);
          {
            let it = /* @__PURE__ */ B(() => s()?.stacking), tt = /* @__PURE__ */ B(() => !h() && u() !== null && u() === d());
            qd(st, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(it);
              },
              get selected() {
                return b();
              },
              get none() {
                return e(tt);
              },
              get onstack() {
                return T();
              }
            });
          }
          _(Ce, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Dt = (ke) => {
      Jr(ke, {
        label: "Keep on this phone",
        get from() {
          return e(Se);
        },
        children: (Ce, Ve) => {
          var Pe = j0(), st = v(Ke(Pe), 2);
          s0(st, {
            get keeping() {
              return K();
            },
            get onkeep() {
              return ee();
            },
            get onlook() {
              return X();
            }
          }), _(Ce, Pe);
        },
        $$slots: { default: !0 }
      });
    }, Pt = (ke) => {
      Jr(ke, {
        label: "Who is not in these photos",
        get from() {
          return e(Se);
        },
        children: (Ce, Ve) => {
          Ud(Ce, {
            get people() {
              return ie().all;
            },
            get disabled() {
              return re();
            },
            onnot: (Pe) => {
              m(ue, ""), Z()(Pe);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, St = (ke) => {
      Jr(ke, {
        label: "Zoom",
        get from() {
          return e(Se);
        },
        slim: !0,
        children: (Ce, Ve) => {
          i0(Ce, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return R();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    q(_t, (ke) => {
      e(ue) === "filters" ? ke(lt) : e(ue) === "sort" ? ke(Tt, 1) : e(ue) === "mix" && k() ? ke(Ie, 2) : e(ue) === "stacks" ? ke(gt, 3) : e(ue) === "keep" && K() ? ke(Dt, 4) : e(ue) === "who" && ie().all.length ? ke(Pt, 5) : e(ue) === "zoom" && ke(St, 6);
    });
  }
  D(
    (ke, Ce) => {
      at = Ge(Fe, 1, "title svelte-cmxzsd", null, at, { three: G() && K() && !w() }), he(pt, "aria-busy", h()), Rt = Ge(pt, 1, "svelte-cmxzsd", null, Rt, { loading: h() }), N(le, ke), N(Ae, Ce), Q = Ge(vt, 1, "glass pill svelte-cmxzsd", null, Q, { picking: e(Je) });
    },
    [
      () => w() ? mr(w().day, "short") : e($) === null ? "Photos" : $e(e($), "photo"),
      () => [
        w() ? e($) !== null && $e(e($), "photo") : e(Xe),
        e(ye) > 0 && $e(e(ye), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), _(n, Te), It();
}
Bt(["click"]);
const vo = 12, Zd = (n, t, a) => ({ name: "AES-GCM", iv: n, additionalData: new TextEncoder().encode(`${t}/${a}`) });
async function H0(n, t, a, r) {
  const s = crypto.getRandomValues(new Uint8Array(vo)), o = new Uint8Array(await crypto.subtle.encrypt(Zd(s, t, a), n, r)), l = new Uint8Array(vo + o.length);
  return l.set(s), l.set(o, vo), l;
}
async function q0(n, t, a, r) {
  return crypto.subtle.decrypt(Zd(new Uint8Array(r, 0, vo), t, a), n, new Uint8Array(r, vo));
}
const Gi = "index.json", U0 = /^(sealed|pictures)-(\d+|full)$/, _l = () => navigator.storage.getDirectory(), Xi = (n, t) => `${t ? "pictures" : "sealed"}-${To(n)}`;
async function Vi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (
    const a of
    /** @type {any} */
    (await _l()).keys()
  ) {
    const [, r, s] = U0.exec(a) ?? [];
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
let W0 = 0;
async function af(n, t, a, r) {
  const s = await Promise.all(r.map(({ s: l, bytes: i }) => H0(t, To(a), l, i))), o = `${Date.now().toString(36)}-${W0++}`;
  try {
    await nf(n, o, new Blob(s));
  } catch (l) {
    throw await n.removeEntry(o).catch(() => {
    }), l;
  }
  return { name: o, ids: r.map(({ s: l }) => l), sizes: s.map((l) => l.length) };
}
async function Y0(n, { name: t, ids: a, sizes: r }) {
  const s = new Uint8Array(await (await (await n.getFileHandle(t)).getFile()).arrayBuffer());
  let o = 0;
  const l = a.map((i, c) => ({ s: i, bytes: s.subarray(o, o += r[c]) }));
  return o === s.length ? l : null;
}
async function K0(n, t, a, r) {
  const s = r.length > 1 ? [r[0], r[r.length - 1]] : r;
  for (const { name: o, ids: l, sizes: i } of s) {
    const c = await (await (await n.getFileHandle(o)).getFile()).slice(0, i[0]).arrayBuffer();
    if (await q0(t, To(a), l[0], c).then(() => !0, () => !1)) return !0;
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
const G0 = {
  goesOn: !0,
  can: () => !0,
  app: () => pa.version?.() ?? 1,
  // which the first does not say
  level: () => kd(pa.level()),
  choose: (n) => pa.keep(To(n)),
  lock: () => pa.lock(),
  /** A later one sees to this itself. The first shows what it kept for the owner to whoever is signed in. */
  signedIn(n) {
    !pa.version && n && this.level() && pa.keep("0");
  },
  /** It says how far it is with `photosapp`, as `{state, done, total}`. */
  follow(n) {
    window.addEventListener("photosapp", (t) => n(
      /** @type {CustomEvent} */
      t.detail
    )), n(JSON.parse(pa.told()));
  },
  async settle() {
    pa.sync();
    for (const n of await Qd()) await tf(n);
    return null;
  }
};
function X0(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const sf = "photos.keep", V0 = 4, of = 3e3, lf = 3e7, Cl = () => Math.max(0, Number(localStorage.getItem(sf)) || 0), rl = () => navigator.serviceWorker.controller?.postMessage({ kept: !0 });
async function gi({ folder: n, packs: t }) {
  await rf(n, t), rl();
}
async function J0({ edge: n, size: t, list: a }, r, s) {
  const o = await fetch(`/many/${To(n)}/${a.join(",")}`, { signal: s });
  if (!o.ok) throw new Error(`/many ${o.status}`);
  const l = new Uint8Array(await o.arrayBuffer()), i = X0(l);
  if (i.length !== a.length) throw new Error("/many was cut short");
  const c = i.flatMap((u, d) => u ? [{ s: a[d], bytes: l.subarray(...u) }] : []);
  !c.length || s.aborted || t.packs.push(await af(t.folder, r, n, c));
}
const Ll = (n) => n.reduce((t, a) => t + a, 0);
async function cf(n, t) {
  const a = new AbortController(), r = AbortSignal.any([n, a.signal]);
  let s = null;
  const o = (l) => {
    s ??= l, a.abort();
  };
  return await Promise.all(Array.from({ length: V0 }, () => t(r).catch(o))), s;
}
async function Z0(n, t, a) {
  const r = [];
  for (const i of await $d()) {
    const { folder: c, packs: u } = await vi(i, { plain: !0 }), d = await hi(c);
    r.push({ edge: i, folder: c, packs: u.filter(({ name: p }) => d.has(p)) });
  }
  if (!r.length) return;
  const s = Ll(r.flatMap(({ packs: i }) => i.flatMap(({ sizes: c }) => c)));
  let o = 0;
  a({ state: "sealing", done: o, total: s });
  const l = s > lf ? await uf() : null;
  try {
    for (const { edge: i, folder: c, packs: u } of r) {
      const d = await vi(i, { create: !0 }), p = await hi(d.folder);
      d.packs = d.packs.filter(({ name: k }) => p.delete(k)), await Wo(d.folder, p);
      const h = new Set(d.packs.flatMap(({ ids: k }) => k)), w = [];
      let S = performance.now();
      const b = async () => {
        for (let k = !1; ; k = !0) {
          const E = w.splice(0);
          try {
            await gi(d), await Wo(c, E.map(({ pack: z }) => z.name));
          } catch (z) {
            const I = E.pop();
            if (!(z instanceof As) || !I) throw z;
            if (w.unshift(...E), u.push(I.pack), o -= Ll(I.pack.sizes), !I.sealed) continue;
            d.packs.splice(d.packs.indexOf(I.sealed), 1), await Wo(d.folder, [I.sealed.name]);
            continue;
          }
          if (k && !E.length) throw new As("no room for a pack and the index");
          return E.length;
        }
      };
      let g = Promise.resolve(0);
      const y = () => (S = performance.now(), g = g.catch(() => 0).then(b));
      for (; ; ) {
        const k = await cf(t, async (z) => {
          for (let I; !z.aborted && (I = u.shift()); ) {
            try {
              const T = I.ids.every((O) => h.has(O)) ? null : await Y0(c, I), R = T && await af(d.folder, n, i, T);
              R && d.packs.push(R), w.push({ pack: I, sealed: R });
            } catch (T) {
              throw u.push(I), T;
            }
            o += Ll(I.sizes), a({ done: o }), performance.now() - S > of && await y();
          }
        }), E = await y();
        if (t.aborted) return;
        if (!k && !u.length) break;
        if (k && !(k instanceof As)) throw k;
        if (!E) throw k ?? new As("no room for the index");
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
const Q0 = {
  goesOn: !1,
  needsKey: !0,
  can: () => "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}),
  level: Cl,
  app: () => /Android/.test(navigator.userAgent) ? 0 : 1 / 0,
  choose(n) {
    localStorage.setItem(sf, String(n)), n && navigator.storage?.persist?.();
  },
  async settle({ signal: n, key: t, read: a, show: r, again: s, wifi: o }) {
    const l = Cl();
    for (const p of await Qd()) p > l && await tf(p);
    if (rl(), !l)
      return r({ state: "", done: 0, total: 0 }), null;
    if (!t) throw new Error("no key");
    if (await Z0(t, n, r), n.aborted) return null;
    const i = await a(n), c = [];
    let u = 0, d = 0;
    for (const { edge: p, bytes: h, photos: w } of i) {
      if (p > l || !w.length) continue;
      const { folder: S, packs: b } = await vi(p, { create: !0 }), g = await hi(S);
      let y = b.filter(({ name: T }) => g.has(T));
      await K0(S, t, p, y) || (y = []);
      const { good: k, missing: E } = Fh(w, y);
      for (const { name: T } of k) g.delete(T);
      await Wo(S, g), k.length < b.length && await rf(S, k);
      const z = { folder: S, packs: k }, I = h / w.length;
      d += h, u += I * (w.length - E.length);
      for (const T of jh(E, Dh(p))) c.push({ size: z, edge: p, list: T, each: I });
    }
    return rl(), n.aborted || (r({ done: u, total: d, state: c.length ? "working" : "kept" }), !c.length) ? null : async (p) => {
      const h = new Set(c.map(({ size: S }) => S)), w = d - u > lf ? await uf() : null;
      try {
        await p();
        let S = performance.now();
        const b = await cf(n, async (g) => {
          for (let y; !g.aborted && (y = c.shift()); ) {
            if (o(), Cl() !== l) return void s();
            await J0(y, t, g), u += y.each * y.list.length, g.aborted || r({ done: u }), !(performance.now() - S < of) && (S = performance.now(), await gi(y.size));
          }
        });
        for (const g of h) await gi(g).catch(() => {
        });
        if (b) throw b;
      } finally {
        w?.release().catch(() => {
        });
      }
      n.aborted || r({ state: "kept", done: d });
    };
  }
}, qn = pa ? G0 : Q0, Co = "photos.keep.views", $0 = 3e4, ew = 5 * 6e4, tw = () => "serviceWorker" in navigator && "caches" in window && qn.can();
class Nl extends Error {
}
function nw({ onState: n, onSaid: t, views: a }) {
  const r = { level: qn.level(), offers: null, app: 0, state: "", done: 0, total: 0, closed: qn.goesOn, sealed: !qn.goesOn || qn.app() > 2 };
  let s = new AbortController(), o = Promise.resolve(), l = null, i = 0, c = 0, u = !1;
  const d = (O) => {
    Object.assign(r, O), n({ ...r });
  }, p = qn.follow ? () => {
  } : d, h = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), w = () => {
    if (h()) throw new Nl();
  }, S = () => navigator.serviceWorker.controller;
  function b() {
    return new Promise((O) => {
      const { port1: L, port2: P } = new MessageChannel();
      L.onmessage = ({ data: Y }) => O(Y), S().postMessage({ ask: "check", key: !!(qn.needsKey && qn.level()) }, [P]);
    });
  }
  async function g() {
    if (!S()) return;
    i = Date.now();
    const O = await b();
    if (t(O), !O.signedOut) {
      if (qn.signedIn?.(O.who), !O.offline)
        return l = O.key ?? null, k(O.mark);
      i = 0, qn.level() && r.state !== "kept" && p({ state: "offline" });
    }
  }
  async function y(O) {
    const L = await fetch("/api/pictures", { signal: O });
    if (!L.ok) throw new Error(`/api/pictures ${L.status}`);
    const P = await L.json(), Y = Bh(P), j = P.app?.version ?? 0;
    return d({ offers: Hh(Y), app: j > qn.app() ? j : 0 }), Y;
  }
  function k(O = null) {
    s.abort(), s = new AbortController(), clearTimeout(c);
    const { signal: L } = s;
    u = !1;
    const P = () => navigator.locks.request("keep", { signal: L }, () => E(L, O));
    return o = o.then(P).catch((Y) => {
      if (L.aborted) return;
      const j = Y instanceof As;
      u = Y instanceof Nl, p({ state: j ? "full" : u ? "wifi" : "offline" }), !j && !u && (c = setTimeout(() => k(O), $0));
    }), o;
  }
  async function E(O, L) {
    if (O.aborted) return;
    const P = qn.level();
    d({ level: P });
    const Y = await qn.settle({ signal: O, key: l, read: y, show: p, again: () => k(), wifi: w });
    if (!P || O.aborted) return;
    if (h()) {
      if (Y) throw new Nl();
      u = await I(L);
      return;
    }
    const j = () => T(O, L);
    await (Y ? Y(j) : j());
  }
  const z = (O) => `${O} ${JSON.stringify(a().map((L) => L(null)))}`, I = async (O) => !!O && (localStorage.getItem(Co) !== z(O) || !await caches.has(Lh(O)));
  async function T(O, L) {
    if (!await I(L)) return;
    localStorage.removeItem(Co);
    const P = z(L);
    for (const Y of a())
      for (let j = null; ; ) {
        w();
        const W = await fetch(Y(j), { signal: O, priority: "low", headers: { [Nh]: "1" } });
        if (!W.ok) throw new Error(`the lists ${W.status}`);
        if (j = (await W.json()).next, !j) break;
      }
    localStorage.setItem(Co, P);
  }
  const R = () => {
    document.hidden || !navigator.onLine || (u || r.state === "offline" || r.state === "wifi" || Date.now() - i > ew) && g();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(O) {
      qn.follow ? qn.follow(d) : d({}), navigator.serviceWorker.addEventListener("message", ({ data: L }) => L.news ? g() : t(L)), document.addEventListener("visibilitychange", R), window.addEventListener("online", R), navigator.connection?.addEventListener?.("change", R), navigator.serviceWorker.addEventListener("controllerchange", () => i && g()), O && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, S() || await new Promise((L) => navigator.serviceWorker.addEventListener("controllerchange", L, { once: !0 })), await g();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? null : y().catch(() => {
    }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(O) {
      return qn.choose(O), localStorage.removeItem(Co), d({ level: O }), p({ state: O ? "working" : "" }), S() && O ? g() : k();
    },
    /** After a sign-out that did not go through. */
    resume: g,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), l = null, navigator.onLine && qn.lock?.(), qn.level() > 0 && !!S();
    }
  };
}
const aw = [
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
], Hc = "That photo is no longer in the library.", qc = "The file for that photo is not where it should be.", rw = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Hc,
  "/api/reveal 404": Hc,
  "/api/reveal 403": qc,
  "/api/reveal 409": qc
};
function sw(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = aw.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: rw[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function ow(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function lw(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (T) => Math.sqrt(T) * 120, easing: l = ow } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var p = iw(n), h = n.clientWidth / a.width / p, w = n.clientHeight / a.height / p, S = t.left + t.width * u, b = t.top + t.height * d, g = a.left + a.width * u, y = a.top + a.height * d, k = (S - g) * h, E = (b - y) * w, z = t.width / a.width, I = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(k * k + E * E)) : o,
    easing: l,
    css: (T, R) => {
      var O = R * k, L = R * E, P = T + R * z, Y = T + R * I;
      return `transform: ${c} translate(${O}px, ${L}px) scale(${P}, ${Y});`;
    }
  };
}
function iw(n) {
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
const cw = 0.92;
async function uw(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * cw : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const dw = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, fw = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, vw = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var hw = /* @__PURE__ */ Jn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), gw = /* @__PURE__ */ Jn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), pw = /* @__PURE__ */ Jn('<path d="M9 5.6v4M9 12.1v.1"></path>'), mw = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), ww = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), _w = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function bw(n, t) {
  Nt(t, !0);
  let a = ae(t, "state", 3, null), r = ae(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = ae(t, "pixels", 3, 0), o = ae(t, "shown", 3, !1), l = ae(t, "corner", 19, () => ({ x: 0, y: 0 })), i = ae(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ B(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ B(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var p = _w();
  let h;
  var w = f(p);
  let S;
  var b = f(w);
  {
    var g = (y) => {
      var k = ww(), E = Ke(k);
      let z;
      var I = v(f(E));
      {
        var T = (se) => {
          var ie = hw();
          he(ie, "stroke-dasharray", c);
          let Z;
          D(() => Z = Vt(ie, "", Z, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), _(se, ie);
        };
        q(I, (se) => {
          a() !== "failed" && se(T);
        });
      }
      var R = v(I);
      {
        var O = (se) => {
          var ie = gw();
          _(se, ie);
        };
        q(R, (se) => {
          e(u) && se(O);
        });
      }
      var L = v(R);
      {
        var P = (se) => {
          var ie = pw();
          _(se, ie);
        };
        q(L, (se) => {
          a() === "failed" && se(P);
        });
      }
      var Y = v(E, 2), j = f(Y), W = v(Y, 2);
      {
        var H = (se) => {
          var ie = mw(), Z = f(ie);
          D((re) => N(Z, re), [() => fw(s())]), _(se, ie);
        };
        q(W, (se) => {
          a() === "full" && se(H);
        });
      }
      D(() => {
        z = Ge(E, 0, "svelte-90l7ri", null, z, { spins: a() === "loading" && r() === null }), N(j, e(d));
      }), _(y, k);
    };
    q(b, (y) => {
      o() && y(g);
    });
  }
  Rn(w, (y) => Pn?.(y)), D(() => {
    h = Vt(p, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), S = Ge(w, 1, "glass detail svelte-90l7ri", null, S, { shown: o(), here: e(u) });
  }), _(n, p), It();
}
function yw(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function xw(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function kw(n) {
  return { action: "remove", photos: [n.s] };
}
function Sw(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function Mw(n) {
  return n?.endsWith("-alone") ?? !1;
}
const Ew = 25;
function Uc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = wl(o) * a;
    s + On + l > t && (r.push([]), s = -On), r.at(-1).push(l), s += On + l;
  }
  return r;
}
function Wc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(wl)));
  const o = (d) => {
    const p = Uc(n, t, d).length;
    return p * d + On * (p - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < Ew && r < s; d++) {
    const p = (r + s) / 2;
    o(p) ? r = p : s = p;
  }
  const l = Uc(n, t, r), i = (d) => d.reduce((p, h) => p + h, 0) + On * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - On * (l.length - 1)) / 2;
  return l.flatMap((d, p) => {
    let h = c;
    return d.map((w) => {
      const S = {
        x: Math.round(h),
        y: Math.round(u + p * (r + On)),
        w: Math.round(w),
        h: Math.round(r)
      };
      return h += w + On, S;
    });
  });
}
function Yc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function Tw(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const $r = { scale: 1, x: 0, y: 0 }, Aw = 8, Rw = 2, Pw = 2e-3, zw = 0.01, Ow = 33, Cw = (n, t, a) => Math.max(Aw, Rw * t / (Math.max(n.w, n.h, 1) * a)), Lw = 2.5, Nw = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? Ow : 1) * (a && Math.abs(n) < 50 ? zw : Pw));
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
function Iw(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return io({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const Dw = 8, jw = 300, Fw = 40, Bw = 60;
function Hw({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [b, g] = [...s.values()];
    return g ? { x: (b.x + g.x) / 2, y: (b.y + g.y) / 2, gap: Math.max(1, Math.hypot(b.x - g.x, b.y - g.y)) } : b && { ...b, gap: 0 };
  }
  function p({ pointerId: b, clientX: g, clientY: y, timeStamp: k }) {
    s.set(b, { x: g, y }), i = s.size > 1, l = { x: g, y }, c = { x: 0, y: 0, at: k }, o = d();
  }
  function h({ pointerId: b, clientX: g, clientY: y, timeStamp: k }) {
    if (!s.has(b)) return;
    if (s.set(b, { x: g, y }), !i) {
      if (Math.hypot(g - l.x, y - l.y) < Dw) return;
      i = !0, o = d(), c.at = k;
      return;
    }
    const E = d(), [z, I] = [E.x - o.x, E.y - o.y];
    if (s.size > 1) n(E.gap / o.gap, o, z, I);
    else {
      const T = Math.max(1, k - c.at);
      c = { x: c.x * 0.3 + z / T * 0.7, y: c.y * 0.3 + I / T * 0.7, at: k }, t(z, I);
    }
    o = E;
  }
  function w({ pointerId: b, clientX: g, clientY: y, timeStamp: k }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: k };
      return;
    }
    if (i) {
      k - c.at < Bw && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const E = u !== null && k - u.at < jw && Math.hypot(g - u.x, y - u.y) < Fw;
    u = E ? null : { x: g, y, at: k }, r({ x: g, y }, E);
  }
  function S({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: p, move: h, up: w, cancel: S, moved: () => i };
}
const Il = (n) => {
  var t = qw();
  _(n, t);
};
var qw = /* @__PURE__ */ Jn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Uw = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), Ww = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), Yw = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Kw = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), Gw = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), Xw = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), Vw = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), Jw = /* @__PURE__ */ M("<div><!> <!></div>"), Zw = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), Qw = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), $w = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), e_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), t_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), n_ = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), a_ = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function r_(n, t) {
  Nt(t, !0);
  const a = (ne, ze = Zt, Ue = Zt, Et = Zt) => {
    var jt = Ww(), Xt = Ke(jt), dn = v(Xt, 2);
    let Dn;
    var or = v(dn, 2);
    {
      var Xr = (fa) => {
        var vn = Uw();
        D(() => he(vn, "src", e(Je))), Ot("load", vn, (xn) => {
          const jn = (
            /** @type {HTMLImageElement} */
            xn.currentTarget
          );
          jn.classList.add("loaded"), m($, Math.max(jn.naturalWidth, jn.naturalHeight), !0), m(me, dw(jn.naturalWidth, jn.naturalHeight, Md));
        }), Ot("error", vn, He), _(fa, vn);
      };
      q(or, (fa) => {
        ze().id === e(ce) && e(Je) && e($e) === e(ce) && fa(Xr);
      });
    }
    D(
      (fa, vn, xn) => {
        he(Xt, "src", fa), he(Xt, "decoding", gn && !Et() ? "async" : "sync"), he(dn, "src", vn), he(dn, "decoding", e(G) >= 0 ? "sync" : "async"), Dn = Ge(dn, 1, "svelte-5g1i2z", null, Dn, xn);
      },
      [
        () => Es(ze().s),
        () => Qo(ze().s, Math.max(Ue().w, Ue().h) * devicePixelRatio),
        () => ({ loaded: e(se).has(ze().id) })
      ]
    ), Ot("load", dn, () => m(se, new Set(e(se)).add(ze().id), !0)), _(ne, jt);
  };
  let r = ae(t, "frames", 19, () => []), s = ae(t, "cover", 3, null), o = ae(t, "origin", 3, null), l = ae(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = ae(t, "caption", 3, async () => null), c = ae(t, "onsameday", 3, null), u = ae(t, "name", 3, null), d = ae(t, "onfix", 3, () => {
  }), p = ae(t, "fixing", 3, !1), h = ae(t, "still", 3, !1), w = ae(t, "back", 3, !1), S = ae(t, "forward", 3, !1), b = ae(t, "onstep", 3, () => {
  }), g = ae(t, "onreveal", 3, null), y = ae(t, "ontakeout", 3, null), k = ae(t, "seeingOut", 3, !1), E = ae(t, "onclose", 3, () => {
  }), z = /* @__PURE__ */ J(Wt(document.documentElement.clientWidth)), I = /* @__PURE__ */ J(Wt(document.documentElement.clientHeight));
  const T = 84, R = 44, O = /* @__PURE__ */ B(() => e(z) < 640), L = /* @__PURE__ */ B(() => e(O) ? 64 : 28), P = /* @__PURE__ */ B(() => e(O) ? 12 : 72), Y = /* @__PURE__ */ B(() => r().length > 1), j = /* @__PURE__ */ B(() => e(Y) ? `${r().length} photos in this stack` : "One photo"), W = /* @__PURE__ */ B(() => r().findIndex((ne) => ne.id === s()));
  let H = /* @__PURE__ */ J(null), se = /* @__PURE__ */ J(Wt(/* @__PURE__ */ new Set()));
  const ie = /* @__PURE__ */ B(() => Math.max(0, e(z) - e(P) * 2)), Z = /* @__PURE__ */ B(() => Math.max(0, e(I) - e(L) - T)), re = /* @__PURE__ */ B(() => Wc(r(), e(ie), e(Z)));
  let pe = /* @__PURE__ */ J(null);
  const G = /* @__PURE__ */ B(() => Tw(r(), e(pe))), K = /* @__PURE__ */ B(() => e(re).map((ne, ze) => ze === e(G) ? Wc([r()[ze]], e(ie), e(Z))[0] : ne)), ee = /* @__PURE__ */ B(() => e(G) >= 0 ? `${e(G) + 1} of ${r().length}` : `${r().length} photos`), X = /* @__PURE__ */ B(() => r()[e(G) >= 0 ? e(G) : Math.max(0, e(W))]), ue = 200, Se = 500, de = /* @__PURE__ */ B(() => e(Y) ? e(G) : 0);
  let fe = /* @__PURE__ */ J($r), we = /* @__PURE__ */ J(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Le = /* @__PURE__ */ J(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), $ = /* @__PURE__ */ J(
    0
    // the longer side of the photograph at its own size, once it is here
  ), ye = /* @__PURE__ */ J(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ce = /* @__PURE__ */ J(null), me = /* @__PURE__ */ J(
    { state: null }
    // what has become of that one, for `Detail`
  ), Je = /* @__PURE__ */ J(null), $e = /* @__PURE__ */ J(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const We = /* @__PURE__ */ B(() => ({ w: e(z), h: e(I) })), Oe = (ne) => ({
    ...e(K)[ne],
    x: e(K)[ne].x + e(P),
    y: e(K)[ne].y + e(L)
  });
  function Ze(ne) {
    e(de) < 0 || e(Ut) || (ne.preventDefault(), !e(ye) && (Ve(), At(), Ee(Nw(ne), { x: ne.clientX, y: ne.clientY })));
  }
  function Ee(ne, ze) {
    const Ue = Oe(e(de)), Et = Cw(Ue, e(Ne) === e(ce) ? e($) : 0, devicePixelRatio);
    m(fe, Iw(e(fe), ne, ze, Ue, e(We), Et)), e(Ne) === e(ce) && e(me).state === "failed" && performance.now() - xe > vt && Mi(Q);
  }
  const Xe = 300, rt = 300;
  let yt = 1, De = null, Qe = !1, ge = 0, be = 0, Te = 0, Fe = !1, at = !1, pt = /* @__PURE__ */ J(
    !1
    // a double tap's change of size is seen to happen
  );
  const Rt = Hw({
    onpinch(ne, ze, Ue, Et) {
      if (e(Ut) || e(we) > 1.01) return;
      if (e(de) >= 0) {
        const dn = Oe(e(de)), Dn = De && {
          x: dn.x + dn.w / 2 + e(fe).x + De.x * dn.w * e(fe).scale,
          y: dn.y + dn.h / 2 + e(fe).y + De.y * dn.h * e(fe).scale
        };
        Ee(ne, Dn ?? ze), m(fe, io(e(fe), Ue, Et, dn, e(We)));
        return;
      }
      if (yt *= ne, yt < 1.06) return;
      const jt = ut(ze), Xt = Oe(jt);
      De = {
        x: (ze.x - Xt.x) / Xt.w - 0.5,
        y: (ze.y - Xt.y) / Xt.h - 0.5
      }, it(jt, !1);
    },
    onpan(ne, ze) {
      e(de) >= 0 && e(we) <= 1.01 && m(fe, io(e(fe), ne, ze, Oe(e(de)), e(We)));
    },
    onthrow(ne, ze) {
      if (e(de) < 0 || e(fe).scale <= 1 || Dt()) return;
      let Ue = performance.now();
      const Et = (jt) => {
        const Xt = Math.min(Math.max(jt - Ue, 0), 32);
        if (Ue = jt, Te = 0, e(de) < 0 || e(Ut)) return;
        const dn = e(fe);
        if (m(fe, io(e(fe), ne * Xt, ze * Xt, Oe(e(de)), e(We))), Xt && e(
          fe
          // at its edge
        ).x === dn.x && e(fe).y === dn.y) return;
        const Dn = Math.exp(-Xt / rt);
        [ne, ze] = [ne * Dn, ze * Dn], Math.hypot(ne, ze) > 0.03 && (Te = requestAnimationFrame(Et));
      };
      Te = requestAnimationFrame(Et);
    },
    ontap(ne, ze) {
      if (Qe) return Qt();
      !ze || e(de) < 0 || e(Ut) || e(we) > 1.01 || (ge = performance.now() + Xe, Ve(), m(pt, !Dt()), e(fe).scale > 1 ? m(fe, $r) : Ee(Lw, ne));
    }
  });
  function le() {
    cancelAnimationFrame(Te), Te = 0, clearTimeout(be);
  }
  function te(ne) {
    ne.target.closest(".lane, .actions, .tools") || (Fe = Te !== 0, le(), m(pt, !1), yt = 1, De = null, Qe = !ne.target.closest(".frame"), Rt.down(ne));
  }
  function Ae(ne) {
    if (ne.pointerType !== "touch") return qe();
    Rt.up(ne), (Rt.moved() || Fe) && (ge = performance.now() + Xe);
  }
  function je(ne, ze) {
    performance.now() < ge || (ne !== e(G) ? it(ne, ze.detail === 0) : at && ze.detail !== 0 ? (clearTimeout(be), be = setTimeout(() => e(G) >= 0 && !e(Ut) && tt(), Xe)) : tt());
  }
  function ct(ne) {
    e(fe).scale <= 1 || m(ye, { x: ne.clientX, y: ne.clientY, gone: !1 }, !0);
  }
  function xt(ne) {
    if (!e(ye)) return;
    const [ze, Ue] = [ne.clientX - e(ye).x, ne.clientY - e(ye).y];
    !e(ye).gone && Math.hypot(ze, Ue) < 4 || (m(fe, io(e(fe), ze, Ue, Oe(e(de)), e(We))), m(ye, { x: ne.clientX, y: ne.clientY, gone: !0 }, !0));
  }
  function qe() {
    if (e(ye)?.gone) {
      const ne = (ze) => ze.stopPropagation();
      window.addEventListener("click", ne, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", ne, { capture: !0 }));
    }
    m(ye, null);
  }
  const Ne = /* @__PURE__ */ B(() => r()[e(de)]?.id);
  zt(() => {
    e(Ne), m(fe, $r), m(ye, null), m(pt, !1), le(), pn(() => e(me).state) === "loading" && m(ce, null);
  });
  function ut({ x: ne, y: ze }) {
    const Ue = (Et) => {
      const jt = Oe(Et);
      return Math.hypot(jt.x + jt.w / 2 - ne, jt.y + jt.h / 2 - ze);
    };
    return r().reduce((Et, jt, Xt) => Ue(Xt) < Ue(Et) ? Xt : Et, 0);
  }
  const mt = () => !gn || vw(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), Mt = /* @__PURE__ */ B(() => {
    const ne = e(fe).scale * e(we);
    if (e(Ut) || ne <= 1.01 && (e(de) < 0 || !mt())) return null;
    const { x: ze, y: Ue } = e(Le), Et = window.visualViewport, jt = e(de) < 0 ? ut({ x: ze + Et.width / 2, y: Ue + Et.height / 2 }) : e(de);
    return e(K)[jt] && Uh(Math.max(e(K)[jt].w, e(K)[jt].h) * devicePixelRatio * ne) ? r()[jt].id : null;
  });
  zt(() => {
    const ne = e(Mt) ?? (e(de) >= 0 && !e(Ut) && mt() ? e(Ne) : null);
    if (!ne) return;
    const ze = setTimeout(() => m(ce, ne, !0), e(Mt) ? ue : Se);
    return () => clearTimeout(ze);
  }), zt(() => {
    e(Mt) && m($e, e(Mt), !0);
  });
  const vt = 1e3;
  let Q = /* @__PURE__ */ J(0), xe = 0;
  function He() {
    xe = performance.now(), m(me, { state: "failed" });
  }
  zt(() => {
    e(Q);
    const ne = e(ce), ze = pn(() => r().find((jt) => jt.id === ne)?.s);
    if (m($, 0), m(me, { state: null }), !ze) return;
    const Ue = new AbortController();
    let Et = null;
    return m(me, { state: "loading", share: null }), uw(Wh(ze), (jt) => !Ue.signal.aborted && m(me, { state: "loading", share: jt }), Ue.signal).then((jt) => {
      Ue.signal.aborted || (jt ? m(Je, Et = URL.createObjectURL(jt), !0) : m(me, { state: "most" }));
    }).catch(() => Ue.signal.aborted || He()), () => {
      Ue.abort(), m(Je, null), Et && URL.revokeObjectURL(Et);
    };
  }), wn(() => {
    const ne = window.visualViewport, ze = () => {
      e(we) !== ne.scale && At(), m(we, ne.scale, !0), m(Le, { x: ne.offsetLeft, y: ne.offsetTop });
    };
    ze();
    for (const Ue of ["resize", "scroll"]) ne.addEventListener(Ue, ze);
    return () => {
      for (const Ue of ["resize", "scroll"]) ne.removeEventListener(Ue, ze);
    };
  });
  function et(ne, ze, Ue) {
    const Et = ne.id === s() || Ue === e(G) ? o() : l().get(ne.id);
    return Et ? Yc(
      {
        x: Et.left - e(P),
        y: Et.top - e(_t) - e(L),
        w: Et.width,
        h: Et.height
      },
      ze
    ) : null;
  }
  let wt = window.scrollY, _t = /* @__PURE__ */ J(0);
  zt(() => {
    o(), wt = window.scrollY;
  });
  let lt = /* @__PURE__ */ J(null);
  const Tt = /* @__PURE__ */ B(() => e(X)?.id);
  zt(() => {
    const ne = e(Tt);
    let ze = !0;
    const Ue = setTimeout(
      async () => {
        const Et = await i()(ne);
        ze && m(lt, Et, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(Ue);
    };
  });
  const Ie = 220, gt = 110, Dt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Pt = /* @__PURE__ */ J(null), St = null, ke = 0;
  const Ce = (ne) => e(H)?.querySelectorAll(".frame")[ne];
  function Ve() {
    St?.cancel(), St = null, m(Pt, null);
  }
  async function Pe(ne, ze) {
    const Ue = e(H).querySelector(".frames").getBoundingClientRect(), Et = Ce(ne).getBoundingClientRect();
    if (Ve(), m(pe, ze, !0), Dt() || (m(Pt, r()[ne].id, !0), await Nr(), !e(
      H
      // closed meanwhile
    ))) return;
    const jt = {
      x: Et.left - Ue.left,
      y: Et.top - Ue.top,
      w: Et.width,
      h: Et.height
    }, Xt = Ce(ne)?.animate({ transform: [Yc(jt, e(K)[ne]) ?? "none", "none"] }, {
      duration: Ie,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Xt) return Ve();
    St = Xt, Xt.onfinish = () => St === Xt && Ve();
  }
  let st = !1;
  function it(ne, ze) {
    e(Ut) || (st = ze, Pe(ne, { id: r()[ne].id, at: ne }), e(H).focus({ preventScroll: !0 }));
  }
  async function tt() {
    const ne = e(G);
    m(fe, $r), await Pe(ne, null), st && e(H) && Ce(ne)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function bt(ne) {
    const ze = e(G) + ne;
    ze < 0 || ze >= r().length || (Ve(), m(pe, { id: r()[ze].id, at: ze }, !0));
  }
  zt(() => {
    e(G), r().length < 2 && m(pe, null), Nr().then(() => {
      document.activeElement === document.body && e(H)?.focus({ preventScroll: !0 });
    });
  });
  const Ht = 1600;
  let Ft = /* @__PURE__ */ J(!1), ht = 0;
  function At() {
    m(Ft, !1), clearTimeout(ht), ht = setTimeout(() => m(Ft, !0), Ht);
  }
  const qt = 220;
  let Ut = /* @__PURE__ */ J(!1), kn = 0;
  const _n = 2400, Zn = /* @__PURE__ */ B(() => e(me).state !== null && e(me).state !== "loading");
  let In = /* @__PURE__ */ J(!1);
  zt(() => {
    if (!e(Zn)) return;
    m(In, !0);
    const ne = setTimeout(() => m(In, !1), _n);
    return () => {
      clearTimeout(ne), m(In, !1);
    };
  });
  const Jt = /* @__PURE__ */ B(() => e(me).state !== null && e(fe).scale * e(we) > 1.01 && !e(Ut) && (e(de) < 0 || e(Ne) === e(ce)) && (!e(Zn) || e(In) || !e(Ft)));
  function Qt() {
    e(Ut) || (Ve(), m(fe, $r), m(_t, window.scrollY - wt), m(Ut, !0), kn = setTimeout(E(), qt));
  }
  function Sn(ne, ze = !1) {
    if (e(Ut)) return;
    if (e(G) < 0) {
      b()(ne, ze);
      return;
    }
    const Ue = performance.now();
    ze && Ue - ke < gt || (ke = Ue, bt(ne));
  }
  function Ua(ne) {
    const ze = [...e(H).querySelectorAll("button:not(:disabled)")].filter((jt) => jt.checkVisibility({ visibilityProperty: !0 })), Ue = ze.indexOf(document.activeElement), Et = Ue >= 0 || document.activeElement === e(H);
    (ne.shiftKey ? Ue > 0 : Et && Ue < ze.length - 1) || (ne.preventDefault(), ze.at(ne.shiftKey ? -1 : 0)?.focus());
  }
  function un(ne) {
    if (!(ne.altKey || ne.ctrlKey || ne.metaKey)) {
      if (ne.key === "Tab") {
        Ua(ne);
        return;
      }
      if (ne.key === "Escape") {
        e(fe).scale > 1 ? m(fe, $r) : e(G) >= 0 && !e(Ut) ? tt() : Qt();
        return;
      }
      if ((ne.key === "Enter" || ne.key === " ") && ne.target === e(H)) {
        if (ne.preventDefault(), ne.repeat || !e(Y)) return;
        e(G) >= 0 ? tt() : it(Math.max(0, e(W)), !1);
        return;
      }
      ne.key !== "ArrowLeft" && ne.key !== "ArrowRight" || (ne.preventDefault(), Sn(ne.key === "ArrowLeft" ? -1 : 1, ne.repeat));
    }
  }
  function en(ne) {
    if (!(ne.button !== 0 || !e(H).contains(ne.target))) {
      if (at = ne.pointerType === "touch", at) return te(ne);
      ne.target.closest(".frame.near") && ct(ne), ne.target.closest(".frame, .lane, .actions") || Qt();
    }
  }
  wn(() => mo(Qt)), zt(() => e(G) >= 0 ? mo(() => !e(Ut) && tt()) : void 0), wn(() => (e(H)?.focus(), At(), () => {
    St?.cancel(), le(), clearTimeout(ht), clearTimeout(kn);
  }));
  var tn = a_();
  Ot("keydown", mn, un), Ot("pointerdown", mn, en), Ot("pointermove", mn, (ne) => (At(), ne.pointerType === "touch" ? Rt.move(ne) : xt(ne))), Ot("pointerup", mn, Ae), Ot("pointercancel", mn, (ne) => (Rt.cancel(ne), qe()));
  let na, aa;
  var bn = f(tn);
  let ca, ar;
  kt(bn, 31, r, (ne) => ne.id, (ne, ze, Ue) => {
    var Et = Jw();
    let jt, Xt;
    var dn = f(Et);
    {
      var Dn = (vn) => {
        var xn = Yw(), jn = f(xn);
        a(jn, () => e(ze), () => e(K)[e(Ue)], () => e(Ue) === e(W)), D(() => he(xn, "aria-label", e(Ue) === e(G) ? "Back to the whole stack" : `Enlarge photo ${e(Ue) + 1} of ${r().length}${e(Ue) === e(W) ? ", the cover" : ""}`)), V("click", xn, (lr) => je(e(Ue), lr)), _(vn, xn);
      }, or = (vn) => {
        var xn = Kw(), jn = f(xn);
        a(jn, () => e(ze), () => e(K)[e(Ue)], () => !0), _(vn, xn);
      };
      q(dn, (vn) => {
        e(Y) ? vn(Dn) : vn(or, -1);
      });
    }
    var Xr = v(dn, 2);
    {
      var fa = (vn) => {
        var xn = Vw();
        let jn;
        var lr = f(xn);
        {
          var Vr = (Ma) => {
            var x = Gw(), A = f(x);
            Il(A), _(Ma, x);
          }, Gs = (Ma) => {
            var x = Xw(), A = f(x);
            Il(A), V("click", x, () => d()("cover", e(ze))), _(Ma, x);
          };
          q(lr, (Ma) => {
            e(Ue) === e(W) ? Ma(Vr) : Ma(Gs, -1);
          });
        }
        var Er = v(lr, 2);
        D(() => jn = Ge(xn, 1, "tools svelte-5g1i2z", null, jn, {
          small: e(K)[e(Ue)].w < 264,
          tiny: e(K)[e(Ue)].w < 130
        })), V("click", Er, () => d()("remove", e(ze))), _(vn, xn);
      };
      q(Xr, (vn) => {
        e(Y) && u() && vn(fa);
      });
    }
    D(
      (vn, xn) => {
        jt = Ge(Et, 1, "frame svelte-5g1i2z", null, jt, vn), Xt = Vt(Et, "", Xt, xn);
      },
      [
        () => ({
          cover: e(Ue) === e(W),
          large: e(Ue) === e(G),
          top: e(ze).id === e(Pt),
          near: e(Ue) === e(de) && e(fe).scale > 1,
          eased: e(Ue) === e(de) && e(pt),
          held: e(Ue) === e(de) && e(ye) !== null,
          flies: e(Ue) === e(W) || l().has(e(ze).id) || e(Ut) && e(Ue) === e(G)
        }),
        () => ({
          left: `${e(K)[e(Ue)].x ?? ""}px`,
          top: `${e(K)[e(Ue)].y ?? ""}px`,
          width: `${e(K)[e(Ue)].w ?? ""}px`,
          height: `${e(K)[e(Ue)].h ?? ""}px`,
          "--flight": et(e(ze), e(K)[e(Ue)], e(Ue)),
          scale: e(Ue) === e(de) && e(fe).scale > 1 ? e(fe).scale : null,
          translate: e(Ue) === e(de) && e(fe).scale > 1 ? `${e(fe).x}px ${e(fe).y}px` : null
        })
      ]
    ), Zv(Et, () => lw, () => ({ duration: e(G) >= 0 || Dt() ? 0 : 220 })), _(ne, Et);
  });
  var Gn = v(bn, 2);
  let Be;
  var wa = f(Gn);
  {
    var jr = (ne) => {
      var ze = Zw(), Ue = f(ze);
      D(() => N(Ue, e(ee))), _(ne, ze);
    };
    q(wa, (ne) => {
      e(Y) && ne(jr);
    });
  }
  var Fr = v(wa, 2), kr = f(Fr), ua = v(Fr, 2);
  {
    var Br = (ne) => {
      var ze = Qw(), Ue = Ke(ze);
      let Et;
      var jt = f(Ue);
      Il(jt);
      var Xt = v(jt, 1, !0), dn = v(Ue, 2), Dn = f(dn);
      D(() => {
        Et = Ge(Ue, 1, "crown svelte-5g1i2z", null, Et, { on: e(G) === e(W) }), he(Ue, "aria-disabled", e(G) === e(W)), N(Xt, e(G) === e(W) ? "Cover" : "Make cover"), N(Dn, e(O) ? "Take out" : "Take out of stack");
      }), V("click", Ue, () => e(G) !== e(W) && d()("cover", e(X))), V("click", dn, () => d()("remove", e(X))), _(ne, ze);
    }, Sr = (ne) => {
      var ze = $w(), Ue = v(f(ze)), Et = f(Ue);
      D(
        (jt) => {
          ze.disabled = !e(lt)?.day, N(Et, jt);
        },
        [() => e(lt)?.day ? ft(e(lt).count) : ""]
      ), V("click", ze, () => c()(s())), _(ne, ze);
    };
    q(ua, (ne) => {
      e(G) >= 0 && u() ? ne(Br) : c() && ne(Sr, 1);
    });
  }
  var rr = v(ua, 2);
  {
    var ms = (ne) => {
      var ze = e_();
      D(() => he(ze, "title", e(Y) && e(G) < 0 ? "Show the cover in its folder" : null)), V("click", ze, () => g()(e(X))), _(ne, ze);
    };
    q(rr, (ne) => {
      g() && !(e(O) && e(G) >= 0) && ne(ms);
    });
  }
  var Hr = v(rr, 2);
  {
    var qr = (ne) => {
      var ze = t_(), Ue = f(ze);
      D(() => N(Ue, k() ? "Put back" : "Take out")), V("click", ze, () => y()(e(X))), _(ne, ze);
    };
    q(Hr, (ne) => {
      y() && (!e(Y) || e(G) >= 0) && ne(qr);
    });
  }
  var sr = v(Hr, 2);
  {
    var Ur = (ne) => {
      var ze = n_(), Ue = f(ze);
      D(() => N(Ue, e(Y) ? "Reset stack" : "Put back in stack")), V("click", ze, () => d()("reset")), _(ne, ze);
    }, Ks = /* @__PURE__ */ B(() => e(G) < 0 && u() && (e(Y) || Mw(u())));
    q(sr, (ne) => {
      e(Ks) && ne(Ur);
    });
  }
  Rn(Gn, (ne) => Pn?.(ne));
  var Wr = v(Gn, 2);
  bw(Wr, uh(() => e(me), {
    get shown() {
      return e(Jt);
    },
    get corner() {
      return e(Le);
    },
    get pinch() {
      return e(we);
    }
  }));
  var Wa = v(Wr, 2);
  let Sa, Yr;
  var da = f(Wa);
  Rn(da, (ne) => Pn?.(ne));
  var Mr = v(Wa, 2);
  let Kr, Gr;
  var nn = f(Mr);
  Rn(nn, (ne) => Pn?.(ne));
  var Na = v(Mr, 2);
  let Qn;
  var Ya = f(Na);
  Rn(Ya, (ne) => Pn?.(ne)), Kn(tn, (ne) => m(H, ne), () => e(H)), D(
    (ne) => {
      na = Ge(tn, 1, "glass pane svelte-5g1i2z", null, na, {
        resting: e(Ft),
        leaving: e(Ut),
        still: h(),
        fixing: p()
      }), he(tn, "aria-label", e(j)), aa = Vt(tn, "", aa, {
        "--leave": "220ms",
        "touch-action": e(we) > 1.01 ? "auto" : "none"
      }), ca = Ge(bn, 1, "frames svelte-5g1i2z", null, ca, { one: e(G) >= 0, moving: e(Pt) !== null }), ar = Vt(bn, "", ar, { inset: `${e(L) ?? ""}px ${e(P) ?? ""}px 84px` }), Be = Ge(Gn, 1, "glass actions svelte-5g1i2z", null, Be, { narrow: e(O) }), N(kr, ne), Sa = Ge(Wa, 1, "lane svelte-5g1i2z", null, Sa, { narrow: e(O) }), Yr = Vt(Wa, "", Yr, {
        width: "44px",
        left: `${(e(O) ? e(P) : (e(P) - R) / 2) ?? ""}px`
      }), he(da, "title", `${e(G) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), he(da, "aria-label", e(G) >= 0 ? "Previous in this stack" : "Previous"), da.disabled = e(G) >= 0 ? e(G) === 0 : !w(), Kr = Ge(Mr, 1, "lane svelte-5g1i2z", null, Kr, { narrow: e(O) }), Gr = Vt(Mr, "", Gr, {
        width: "44px",
        right: `${(e(O) ? e(P) : (e(P) - R) / 2) ?? ""}px`
      }), he(nn, "title", `${e(G) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), he(nn, "aria-label", e(G) >= 0 ? "Next in this stack" : "Next"), nn.disabled = e(G) >= 0 ? e(G) === r().length - 1 : !S(), Qn = Vt(Na, "", Qn, {
        width: "44px",
        right: `${(e(O) ? e(P) : (e(P) - R) / 2) ?? ""}px`
      }), he(Ya, "title", e(G) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(lt)?.day ? mr(e(lt).day, e(O) ? "short" : "long") : ""
    ]
  ), Ot("wheel", tn, Ze), V("click", da, () => Sn(-1)), V("click", nn, () => Sn(1)), V("click", Ya, Qt), Ir(tn, "clientWidth", (ne) => m(z, ne)), Ir(tn, "clientHeight", (ne) => m(I, ne)), _(n, tn), It();
}
Bt(["click"]);
var s_ = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), o_ = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), l_ = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), i_ = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function c_(n, t) {
  Nt(t, !0);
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
  var l = i_(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var w = s_(), S = f(w);
      D(() => N(S, e(s))), _(h, w);
    }, p = (h) => {
      var w = ea(), S = Ke(w);
      {
        var b = (y) => {
          var k = o_(), E = f(k);
          D(
            (z) => N(E, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${z ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), _(y, k);
        }, g = (y) => {
          var k = l_(), E = f(k), z = f(E), I = v(E, 2), T = f(I);
          D(
            (R) => {
              N(z, R), N(T, e(a).command);
            },
            [() => ft(e(a).worklist)]
          ), _(y, k);
        };
        q(S, (y) => {
          e(a).worklist === 0 ? y(b) : y(g, -1);
        });
      }
      _(h, w);
    };
    q(u, (h) => {
      e(s) ? h(d) : e(a) && h(p, 1);
    });
  }
  D(() => {
    i.disabled = e(r), N(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), V("click", i, o), _(n, l), It();
}
Bt(["click"]);
var u_ = /* @__PURE__ */ M("<button> </button>"), d_ = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), f_ = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), v_ = /* @__PURE__ */ Jn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), h_ = /* @__PURE__ */ Jn('<path d="m4 4 8 8M12 4l-8 8"></path>'), g_ = /* @__PURE__ */ Jn('<circle cx="8" cy="8"></circle>'), p_ = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), m_ = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), w_ = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), __ = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function b_(n, t) {
  Nt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(!1), o = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null);
  const c = /* @__PURE__ */ B(() => e(r)?.state === "running"), u = /* @__PURE__ */ B(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ B(() => e(r)?.steps.find((X) => X.state === "failed"));
  zt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function p() {
    try {
      const X = await Yt.rebuildStatus();
      m(r, X, !0), m(o, null), X.state === "done" && X.started_at !== e(i) && (m(i, X.started_at, !0), t.oncomplete?.());
    } catch (X) {
      m(o, String(X), !0);
    }
  }
  wn(() => {
    p();
  }), zt(() => {
    if (!e(c)) return;
    const X = setInterval(p, 700);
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
  var w = __(), S = Ke(w), b = f(S), g = f(b), y = v(b, 2);
  {
    var k = (X) => {
      var ue = u_();
      let Se;
      var de = f(ue);
      D(() => {
        Se = Ge(ue, 1, "link svelte-1xjbga", null, Se, { bad: e(r).state === "failed" }), N(de, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", ue, () => m(s, !0)), _(X, ue);
    };
    q(y, (X) => {
      e(r) && e(r).state !== "idle" && X(k);
    });
  }
  var E = v(S, 2), z = f(E), I = f(z), T = f(I), R = v(I, 2);
  {
    var O = (X) => {
      var ue = d_(), Se = f(ue);
      D(() => N(Se, e(o))), _(X, ue);
    };
    q(R, (X) => {
      e(o) && X(O);
    });
  }
  var L = v(R, 2), P = f(L);
  {
    var Y = (X) => {
      var ue = fn();
      D(() => N(ue, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), _(X, ue);
    }, j = (X) => {
      var ue = fn("The grid now matches your rules.");
      _(X, ue);
    }, W = (X) => {
      var ue = fn("This can take a few minutes. You can close this and it carries on.");
      _(X, ue);
    };
    q(P, (X) => {
      e(r)?.state === "failed" ? X(Y) : e(r)?.state === "done" ? X(j, 1) : e(c) && X(W, 2);
    });
  }
  var H = v(L, 2);
  {
    var se = (X) => {
      var ue = f_(), Se = f(ue);
      D(() => N(Se, e(r).error)), _(X, ue);
    };
    q(H, (X) => {
      e(r)?.state === "failed" && X(se);
    });
  }
  var ie = v(H, 2);
  kt(ie, 21, () => e(r)?.steps ?? [], ja, (X, ue) => {
    var Se = m_(), de = f(Se), fe = f(de), we = f(fe);
    {
      var Le = (Xe) => {
        var rt = v_();
        _(Xe, rt);
      }, $ = (Xe) => {
        var rt = h_();
        _(Xe, rt);
      }, ye = (Xe) => {
        var rt = g_();
        D(() => he(rt, "r", e(ue).state === "running" ? 4 : 2)), _(Xe, rt);
      };
      q(we, (Xe) => {
        e(ue).state === "done" ? Xe(Le) : e(ue).state === "failed" ? Xe($, 1) : Xe(ye, -1);
      });
    }
    var ce = v(de, 2), me = f(ce), Je = v(me), $e = f(Je), We = v(ce, 2), Oe = f(We), Ze = v(We, 2);
    {
      var Ee = (Xe) => {
        var rt = p_(), yt = v(f(rt), 2), De = f(yt);
        D(
          (Qe) => {
            rt.open = e(ue).state === "failed", N(De, Qe);
          },
          [() => e(ue).log.join(`
`)]
        ), _(Xe, rt);
      };
      q(Ze, (Xe) => {
        e(ue).log.length && Xe(Ee);
      });
    }
    D(() => {
      Ge(Se, 1, vl(e(ue).state), "svelte-1xjbga"), N(me, a[e(ue).name] ?? e(ue).name), N($e, `, ${e(ue).state ?? ""}`), N(Oe, e(ue).seconds === null ? "" : e(ue).seconds + " s");
    }), _(X, Se);
  });
  var Z = v(ie, 2);
  {
    var re = (X) => {
      var ue = w_(), Se = v(f(ue), 6), de = f(Se);
      D(() => N(de, `python -m photolib.restore_state ${e(u) ?? ""}`)), _(X, ue);
    };
    q(Z, (X) => {
      e(u) && X(re);
    });
  }
  var pe = v(Z, 2), G = f(pe), K = f(G), ee = v(G, 2);
  dl(ee, !0), Kn(E, (X) => m(l, X), () => e(l)), D(() => {
    b.disabled = e(c), N(g, e(c) ? "Applying…" : "Apply to grid"), N(T, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), N(K, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), V("click", b, h), Ot("close", E, () => m(s, !1)), V("click", E, (X) => X.target === e(l) && m(s, !1)), V("click", ee, () => m(s, !1)), _(n, w), It();
}
Bt(["click"]);
var y_ = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Gc = /* @__PURE__ */ M("<option> </option>"), x_ = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), k_ = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function S_(n, t) {
  Nt(t, !0);
  let a = ae(t, "candidate", 3, null), r = ae(t, "saving", 3, !1), s = ae(t, "counts", 3, null), o = ae(t, "busy", 3, !1);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), p = /* @__PURE__ */ B(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ B(() => !!a() && a().op !== "is null"), w = /* @__PURE__ */ B(() => (a()?.decision ?? "exclude") === "exclude"), S = /* @__PURE__ */ B(() => {
    if (!s())
      return o() ? "Counting…" : e(w) ? "Excludes these files." : "Keeps these files.";
    const z = s().candidate_excluded_paths - s().excluded_paths, I = ta(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!z) return "Changes nothing with your current rules.";
    const T = `${ft(Math.abs(z))} ${Math.abs(z) === 1 ? "file" : "files"} (${I})`;
    return z > 0 ? `Excludes ${T} more.` : `Brings back ${T}.`;
  });
  function b(z, I) {
    const T = { ...a(), [z]: I };
    if (z === "column") {
      const R = i[I] ?? ["="];
      R.includes(T.op) || (T.op = R[0]), T.value = d.has(I) ? 0 : "";
    }
    z === "op" && I === "is null" && (T.value = null), z === "value" && d.has(T.column) && (T.value = Number(I) || 0), t.onedit(T);
  }
  var g = ea(), y = Ke(g);
  {
    var k = (z) => {
      var I = y_(), T = f(I), R = f(T), O = v(T, 2);
      D((L) => N(R, `Showing ${L ?? ""}.`), [() => tl(a()).toLowerCase()]), V("click", O, function(...L) {
        t.onclear?.apply(this, L);
      }), _(z, I);
    }, E = (z) => {
      var I = k_(), T = f(I), R = f(T), O = f(R);
      O.value = O.__value = "exclude";
      var L = v(O);
      L.value = L.__value = "include";
      var P;
      zo(R);
      var Y = v(R, 2);
      kt(Y, 21, () => l, ja, ($, ye) => {
        var ce = Gc(), me = f(ce), Je = {};
        D(() => {
          N(me, c[e(ye)]), Je !== (Je = e(ye)) && (ce.value = (ce.__value = e(ye)) ?? "");
        }), _($, ce);
      });
      var j;
      zo(Y);
      var W = v(Y, 2);
      kt(W, 21, () => e(p), ja, ($, ye) => {
        var ce = Gc(), me = f(ce), Je = {};
        D(() => {
          N(me, u[e(ye)]), Je !== (Je = e(ye)) && (ce.value = (ce.__value = e(ye)) ?? "");
        }), _($, ce);
      });
      var H;
      zo(W);
      var se = v(W, 2);
      {
        var ie = ($) => {
          var ye = x_();
          D(() => hr(ye, a().value ?? "")), V("input", ye, (ce) => b("value", ce.currentTarget.value)), _($, ye);
        };
        q(se, ($) => {
          e(h) && $(ie);
        });
      }
      var Z = v(se, 2), re = f(Z);
      re.value = re.__value = "end";
      var pe = v(re);
      pe.value = pe.__value = "0";
      var G;
      zo(Z);
      var K = v(T, 2), ee = f(K), X = f(ee), ue = f(X), Se = v(X, 2), de = f(Se), fe = v(ee, 2), we = f(fe), Le = v(fe, 2);
      D(
        ($, ye, ce) => {
          P !== (P = a().decision ?? "exclude") && (R.value = (R.__value = a().decision ?? "exclude") ?? "", so(R, a().decision ?? "exclude")), j !== (j = a().column) && (Y.value = (Y.__value = a().column) ?? "", so(Y, a().column)), H !== (H = a().op) && (W.value = (W.__value = a().op) ?? "", so(W, a().op)), G !== (G = $) && (Z.value = (Z.__value = $) ?? "", so(Z, $)), N(ue, e(S)), he(Se, "title", ye), N(de, ce), fe.disabled = r(), N(we, r() ? "Saving…" : e(w) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => c1(a()),
          () => tl(a())
        ]
      ), V("change", R, ($) => b("decision", $.currentTarget.value)), V("change", Y, ($) => b("column", $.currentTarget.value)), V("change", W, ($) => b("op", $.currentTarget.value)), V("change", Z, ($) => b("at", $.currentTarget.value)), V("click", fe, function(...$) {
        t.onconfirm?.apply(this, $);
      }), V("click", Le, function(...$) {
        t.onclear?.apply(this, $);
      }), _(z, I);
    };
    q(y, (z) => {
      a() && t.screen.rule === !1 ? z(k) : a() && z(E, 1);
    });
  }
  _(n, g), It();
}
Bt(["click", "change", "input"]);
var M_ = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), E_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), T_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), A_ = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function R_(n, t) {
  Nt(t, !0);
  let a = ae(t, "rules", 19, () => []), r = ae(t, "unmatched", 3, null), s = ae(t, "busy", 3, !1);
  var o = A_(), l = f(o), i = v(f(l));
  {
    var c = (b) => {
      var g = M_(), y = f(g);
      D(() => N(y, a().length)), _(b, g);
    };
    q(i, (b) => {
      a().length && b(c);
    });
  }
  var u = v(l, 2), d = f(u), p = v(u, 2), h = f(p);
  kt(h, 19, a, (b) => b.id, (b, g, y) => {
    var k = E_(), E = f(k), z = f(E), I = v(E, 2), T = f(I), R = v(I, 2);
    let O;
    var L = f(R), P = v(R, 2), Y = f(P), j = v(P, 2), W = f(j), H = v(W, 2), se = v(H, 2);
    D(
      (ie, Z, re) => {
        N(z, e(y) + 1), he(I, "title", e(g).predicate), N(T, ie), O = Ge(R, 1, "dec svelte-aof9c2", null, O, { exclude: e(g).decision === "exclude" }), N(L, e(g).decision === "exclude" ? "Exclude" : "Keep"), N(Y, `${Z ?? ""} files · ${re ?? ""}`), W.disabled = s() || e(y) === 0, he(W, "aria-label", `Move rule ${e(y) + 1} up`), H.disabled = s() || e(y) === a().length - 1, he(H, "aria-label", `Move rule ${e(y) + 1} down`), se.disabled = s(), he(se, "aria-label", `Delete rule ${e(y) + 1}`);
      },
      [
        () => tl(e(g).term),
        () => ft(e(g).paths),
        () => ta(e(g).bytes)
      ]
    ), V("click", W, () => t.onmove(e(g), e(y) - 1)), V("click", H, () => t.onmove(e(g), e(y) + 1)), V("click", se, () => t.ondelete(e(g))), _(b, k);
  });
  var w = v(h, 2);
  {
    var S = (b) => {
      var g = T_(), y = v(f(g), 6), k = f(y);
      D((E, z) => N(k, `${E ?? ""} files · ${z ?? ""}`), [
        () => ft(r().paths),
        () => ta(r().bytes)
      ]), _(b, g);
    };
    q(w, (b) => {
      r() && b(S);
    });
  }
  D(() => N(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), _(n, o), It();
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
function P_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || z_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function z_(n, t) {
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
function O_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function C_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${df(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function df(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function L_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return C_(n) + `
` + a;
}
function N_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => Wn(n[u.from]) !== Wn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, p, h, w = null, S = !1, b = Ys) {
      (!(d === r && p === s && w === o && S === l && b === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = p, o = w, l = S, i = b), n = u, !(r <= 0) && (a = Uo(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Xn(t, u, u);
      if (!d) return;
      const p = t[d[0]];
      return c(p) ? null : Dr(n, p.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => t[ff(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Xn(t, u, u);
      if (!d) return -1;
      const p = t[d[0]];
      return (p.top < u ? t[d[0] + 1] ?? p : p).from;
    },
    step: (u, d, p, h) => I_({ rows: t, items: n, width: r, look: s }, u, d, p, h)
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
function I_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = ff(n, s);
  let p;
  if (o === "ArrowUp") p = d - 1;
  else if (o === "ArrowDown") p = d + 1;
  else if (o === "PageUp") p = Math.min(d - 1, g(n[d].top - l));
  else if (o === "PageDown") p = Math.max(d + 1, g(n[d].top + l));
  else return null;
  const h = wr(n[d], t, a, r)[s - n[d].from], w = i ?? h.x + h.w / 2;
  if (p < 0 || p >= n.length) return { at: s, goal: w };
  const S = (y) => Math.max(y.x - w, w - y.x - y.w, 0);
  return { at: wr(n[p], t, a, r).reduce(
    (y, k) => S(k) < S(y) ? k : y
  ).index, goal: w };
  function g(y) {
    return Xn(n, y, y)[0];
  }
}
function D_(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: b, top: g }, y) => {
    if (!b) return;
    const k = b.slice(0, 4);
    s.at(-1)?.year !== k && s.push({ year: k, held: [] }), s.at(-1).held.push({ day: b, top: g, end: Math.max(g, Math.min(t, n[y + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const p = d ? s.find((b) => b.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let w = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((b) => {
    const g = { year: b.year, y: w, tall: u + (b === p ? 12 * c : 0), slots: Array(12).fill(null) }, y = b === p ? c : Math.max(0, u - c) / 12;
    for (const k of b.held) {
      const E = Number(k.day.slice(5, 7)) - 1, z = l ? 11 - E : E;
      g.slots[z] = { ...k, y: w + c + z * y, tall: y };
    }
    return w += g.tall, g;
  }), pitch: c, named: d, newest: l };
}
function jl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var j_ = /* @__PURE__ */ M("<b> </b>"), F_ = /* @__PURE__ */ M("<div><span> </span> <!></div>"), B_ = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function H_(n, t) {
  Nt(t, !0);
  let a = ae(t, "months", 19, () => []), r = ae(t, "hidden", 3, !1);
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
  const p = /* @__PURE__ */ B(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ B(() => D_(a(), e(p), e(l), e(d))), w = /* @__PURE__ */ B(() => e(h).rungs), S = /* @__PURE__ */ B(() => e(i) === null || !e(w).length ? null : jl(e(h), e(i))), b = /* @__PURE__ */ B(() => {
    const Y = Array.from({ length: 12 }, (j, W) => Ag(`2001-${String(W + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? Y.reverse() : Y;
  });
  zt(() => {
    const Y = e(o)?.slice(0, 4);
    if (e(c) || !Y) return;
    const j = setTimeout(() => m(d, Y, !0), s);
    return () => clearTimeout(j);
  });
  let g = null;
  zt(() => {
    r() || !a().length || (g = null, pn(k));
  });
  function y({ day: Y, top: j }) {
    window.scrollTo(0, j), g = { day: Y, y: window.scrollY }, k();
  }
  function k() {
    g?.y !== window.scrollY && (g = null);
    const Y = g ? g.day : t.dayAt(window.scrollY);
    Y !== void 0 && Y?.slice(0, 7) !== e(o)?.slice(0, 7) && m(o, Y, !0), e(o) && m(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), wn(() => (window.addEventListener("scroll", k, { passive: !0 }), () => window.removeEventListener("scroll", k)));
  const E = (Y) => Math.max(0, Math.min(e(l), Y.clientY - Y.currentTarget.getBoundingClientRect().top));
  function z(Y) {
    Y.button !== 0 || !e(w).length || (Y.preventDefault(), Y.currentTarget.setPointerCapture(Y.pointerId), m(c, !0), m(i, E(Y), !0), y(jl(e(h), e(i))));
  }
  function I(Y) {
    const j = e(i);
    m(i, E(Y), !0), e(c) && e(i) !== j && y(jl(e(h), e(i)));
  }
  function T(Y) {
    m(c, !1), m(i, null), Y.pointerType !== "mouse" && m(u, !1);
  }
  function R() {
    e(c) || (m(u, !1), m(i, null));
  }
  var O = B_();
  let L, P;
  kt(O, 21, () => a().length > 1 ? e(w) : [], (Y) => Y.year, (Y, j) => {
    const W = /* @__PURE__ */ B(() => e(o)?.startsWith(e(j).year));
    var H = F_();
    let se, ie;
    var Z = f(H);
    let re;
    var pe = f(Z), G = v(Z, 2);
    kt(G, 17, () => e(j).slots, ja, (K, ee, X) => {
      var ue = j_();
      let Se;
      Vt(ue, "", {}, { "--slot": X + 1 });
      var de = f(ue);
      D(
        (fe) => {
          Se = Ge(ue, 1, "svelte-13u5rpl", null, Se, fe), N(de, e(ee) ? e(b)[X] : "");
        },
        [
          () => ({
            none: !e(ee),
            here: e(W) && e(ee)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ee) && e(ee).day === e(S)?.day
          })
        ]
      ), _(K, ue);
    }), D(
      (K, ee) => {
        se = Ge(H, 1, "rung svelte-13u5rpl", null, se, { open: e(h).named && e(j).year === e(d) }), ie = Vt(H, "", ie, { "--y": `${e(j).y ?? ""}px` }), re = Ge(Z, 1, "svelte-13u5rpl", null, re, K), N(pe, ee);
      },
      [
        () => ({
          here: e(W),
          aim: e(S)?.day.startsWith(e(j).year)
        }),
        () => e(j).year.slice(2)
      ]
    ), _(Y, H);
  }), D(() => {
    L = Ge(O, 1, "edge svelte-13u5rpl", null, L, { using: e(u) }), he(O, "hidden", r()), P = Vt(O, "", P, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Ot("pointerenter", O, () => m(u, !0)), V("pointerdown", O, z), V("pointermove", O, I), V("pointerup", O, T), Ot("pointercancel", O, T), Ot("pointerleave", O, R), Ir(O, "clientHeight", (Y) => m(l, Y)), _(n, O), It();
}
Bt(["pointerdown", "pointermove", "pointerup"]);
const rs = 640, q_ = rs * rs / 2, ur = 32, Vc = 24, Jc = 8, U_ = 3, W_ = 15e3, Y_ = 2, K_ = 4, G_ = 80;
function X_(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let p = [], h = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), S = /* @__PURE__ */ new Set(), b = 0, g = 0, y = 0, k = 0, E = !1, z = !1;
  function I(j) {
    if (!z) {
      p = j.slice(0, ur * (E ? s.length : Vc)), h = new Set(p);
      for (let W = p.length - 1; W >= 0; W--) {
        const H = o.get(p[W]);
        H !== void 0 && (o.delete(p[W]), o.set(p[W], H));
      }
      T();
    }
  }
  function T() {
    const j = performance.now();
    for (; !z && y < U_ && u.length < Jc * 2; ) {
      const W = [];
      for (const H of p)
        if (!(o.has(H) || i.has(H) || j - (c.get(H) ?? -1 / 0) < W_) && W.push(H) === Jc)
          break;
      if (!W.length) return;
      for (const H of W) i.add(H);
      R(W);
    }
  }
  async function R(j) {
    y++;
    try {
      const W = await fetch("/g?l=" + j.join("."));
      if (!W.ok) throw new Error(String(W.status));
      const H = new Uint8Array(await W.arrayBuffer());
      let se = j.length;
      j.forEach((ie, Z) => {
        if (H[Z] !== 1) {
          c.set(ie, performance.now()), i.delete(ie);
          return;
        }
        u.push({ hash: ie, data: H.subarray(se, se += q_) });
      });
    } catch {
      for (const W of j)
        c.set(W, performance.now()), i.delete(W);
    }
    y--, !z && (u.length && !k && (k = requestAnimationFrame(P)), T());
  }
  function O() {
    for (; !E; ) L();
    if (l.length) return l.pop();
    for (const [j, W] of o)
      if (!(h.has(j) || w.has(j)))
        return o.delete(j), W;
    return null;
  }
  function L() {
    const j = n.createTexture();
    if (n.bindTexture(r, j), n.texStorage3D(r, 1, t, rs, rs, ur), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(j), E = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const W = s.push(j) * ur - ur;
    for (let H = ur - 1; H >= 0; H--) l.push(W + H);
    E = s.length === Vc;
  }
  function P() {
    if (k = 0, z) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const j = performance.now() + 2;
    for (; u.length && d.length < K_ && performance.now() < j; ) {
      for (let W = 0; W < Y_ && u.length; ) {
        const { hash: H, data: se } = u.shift();
        if (i.delete(H), !h.has(H)) continue;
        const ie = O();
        if (ie === null) {
          c.set(H, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(ie / ur)]), n.compressedTexSubImage3D(r, 0, 0, 0, ie % ur, rs, rs, 1, t, se), o.set(H, ie), S.add(H), W++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (k = requestAnimationFrame(P)), S.size && !g && (g = setTimeout(Y, Math.max(0, b + G_ - performance.now()))), T();
  }
  function Y() {
    g = 0, b = performance.now();
    const j = S;
    S = /* @__PURE__ */ new Set(), a(j);
  }
  return {
    SIDE: rs,
    want: I,
    /** Where a photograph's is, or null. */
    find(j) {
      const W = o.get(j);
      return W === void 0 ? null : { texture: s[Math.floor(W / ur)], layer: W % ur };
    },
    /** These stay where they are until something else is pinned. */
    pin(j) {
      w = j;
    },
    stop() {
      z = !0, cancelAnimationFrame(k), clearTimeout(g), u.length = 0, o.clear();
    }
  };
}
const Rr = 256, Zc = Rr * Rr / 2, V_ = 0.9, xs = 256, J_ = 128, Z_ = 64, Qc = 2, Q_ = 2, $_ = 5e3, eb = 8, tb = 16, nb = 4, ab = 5, $c = 1, eu = [4, 4, 4, 4, 3, 2], Fl = 21, Ji = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, rb = 12, sb = `#version 300 es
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
}`, ob = `#version 300 es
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
const mi = (n) => n > Rr * V_;
function lb(n, t, a, r, s) {
  const o = s ? a - t * (1 + $c) : t * $c;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function ib(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, sb], [n.FRAGMENT_SHADER, ob]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function cb(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? ib(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set(), h = [];
  let w = 0, S = !1, b = !1;
  r.useProgram(o);
  const g = (De) => r.getUniformLocation(o, De), y = g("size"), k = g("from"), E = g("to"), z = g("turn"), I = g("spread"), T = g("side"), R = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, R);
  for (const De of eu.keys())
    r.enableVertexAttribArray(De), r.vertexAttribDivisor(De, 1);
  r.enable(r.BLEND);
  const O = X_(r, l, (De) => {
    for (const Qe of De) we.has(Qe) && ($ = !0);
    $ && t.arrived();
  }), L = [];
  let P = 0, Y = !1, j = 0, W = 0;
  function H() {
    for (; !b && !S && !Y && P < Qc && P + L.length < Qc + Q_; ) {
      const De = t.next(Z_);
      if (!De.length) break;
      for (const Qe of De) d.add(Qe);
      ie(De);
    }
    b || P || L.length || (p.size && !S && !W && j < eb && (W = setTimeout(se, $_ * 2 ** Math.min(j++, 4))), t.idle());
  }
  function se() {
    clearTimeout(W), W = 0, Y = !1;
    for (const De of p) d.delete(De);
    p.clear(), H();
  }
  async function ie(De) {
    P++;
    try {
      const Qe = await fetch("/g?s=" + De.join("."));
      if (!Qe.ok) throw new Error(String(Qe.status));
      const ge = new Uint8Array(await Qe.arrayBuffer()), be = De.filter((Te, Fe) => ge[Fe] === 1);
      be.length && (L.push({ hashes: be, data: ge.subarray(De.length) }), j = 0), De.forEach((Te, Fe) => ge[Fe] === 1 || p.add(Te));
    } catch {
      for (const Qe of De) p.add(Qe);
      Y = !0;
    }
    P--, !b && (L.length && pe(), H());
  }
  const Z = [];
  let re = 0;
  function pe() {
    !re && !b && (re = requestAnimationFrame(G));
  }
  function G() {
    if (re = 0, b) return;
    for (; Z.length && r.getSyncParameter(Z[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(Z.shift());
    const De = performance.now() + 2;
    let Qe = !1;
    for (; L.length && !S && Z.length < nb && performance.now() < De; ) {
      const ge = L[0], be = w % xs;
      if (be === 0 && !K()) break;
      const Te = Math.min(tb, ge.hashes.length, xs - be);
      r.bindTexture(i, h[Math.floor(w / xs)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        be,
        Rr,
        Rr,
        Te,
        l,
        ge.data.subarray(0, Te * Zc)
      );
      for (const Fe of ge.hashes.splice(0, Te))
        u.set(Fe, w++), fe.has(Fe) && ($ = !0);
      ge.data = ge.data.subarray(Te * Zc), ge.hashes.length || L.shift(), Z.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Qe = !0;
    }
    S && (L.length = 0), Qe && t.arrived(), L.length && pe(), H();
  }
  function K() {
    if (h.length >= J_)
      return S = !0, !1;
    const De = r.createTexture();
    return r.bindTexture(i, De), r.texStorage3D(i, 1, l, Rr, Rr, xs), r.getError() !== r.NO_ERROR ? (r.deleteTexture(De), S = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(De), !0);
  }
  let ee = 0, X = 0, ue = 0, Se = 0, de = !0;
  const fe = /* @__PURE__ */ new Set(), we = /* @__PURE__ */ new Set();
  let Le = /* @__PURE__ */ new Set(), $ = !1, ye = "";
  function ce() {
    const De = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (De === ye && !de) return !1;
    ye = De;
    const { rim: Qe, ink: ge, drops: be, shine: Te, dim: Fe } = Ji[ye];
    return r.uniform1f(g("px"), Se), r.uniform4fv(g("rim"), Qe), r.uniform3fv(g("shadow"), ge), r.uniform3fv(g("drops"), be), r.uniform1f(g("shine"), Te), r.uniform1f(g("dim"), Fe), !0;
  }
  function me(De, Qe, ge) {
    Qe === X && De === ue && ge === Se || (X = Qe, ue = De, Se = ge, a.width = Math.round(De * ge), a.height = Math.round(Qe * ge), a.style.width = De + "px", a.style.height = Qe + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(y, a.width, a.height), de = !0);
  }
  function Je({ rows: De, items: Qe, width: ge, look: be, top: Te, upward: Fe, vh: at, whole: pt, between: Rt }) {
    if (b || ge <= 0) return;
    const le = window.devicePixelRatio || 1, te = Math.min(at * ab, Math.ceil(pt), Math.floor(c / le));
    if (a.hidden = te <= 0, a.hidden) return;
    me(ge, te, le), ce() && (de = !0);
    const Ae = lb(Te, at, X, pt, Fe), je = Te - ee < at * (Fe ? 2 : 0.25) && ee > 0 || ee + X - Te - at < at * (Fe ? 0.25 : 2) && ee + X < pt;
    if (!de && (!je || Ae === ee)) return;
    de = !1, ee = Ae, a.style.transform = "translateY(" + ee + "px)";
    const ct = [], xt = Rt(ee, ee + X);
    for (let Ne = xt ? xt[0] : 0; xt && Ne <= xt[1]; Ne++) {
      const { top: ut, height: mt } = De[Ne];
      for (const { index: Mt, x: vt, w: Q, dy: xe } of wr(De[Ne], Qe, ge, be)) {
        const He = { x: vt, y: ut + xe, w: Q, h: mt - xe };
        ct.push({ index: Mt, a: He, b: He, fade: 0 });
      }
    }
    const qe = $e(ct, Qe, be, ee, ee);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, R), r.bufferData(r.ARRAY_BUFFER, qe.data, r.STREAM_DRAW), We(qe);
  }
  function $e(De, Qe, ge, be, Te) {
    const Fe = Se;
    fe.clear(), we.clear(), Le = /* @__PURE__ */ new Set(), $ = !1;
    const at = [[], []];
    let pt = 0;
    const Rt = (je, ct, xt, qe, Ne, ut, mt) => {
      let Mt = u.get(je.s);
      Mt === void 0 && (fe.add(je.s), Mt = u.get(ct.s), je = ct);
      let vt = Mt === void 0 ? null : h[Math.floor(Mt / xs)], Q = Mt === void 0 ? -1 : Mt % xs;
      const xe = mi(Math.max(qe.w, qe.h, Ne.w, Ne.h) * Fe);
      if (ut <= 0 && (xe || Mt === void 0)) {
        const Ie = O.find(je.s);
        Ie && ({ texture: vt, layer: Q } = Ie), xe && (Ie ? Le : we).add(je.s);
      }
      const [He, et] = pi(je, qe.w, qe.h), [wt, _t] = qe === Ne ? [He, et] : pi(je, Ne.w, Ne.h), lt = at[mt ? 0 : 1][Math.max(0, ut)] ??= /* @__PURE__ */ new Map();
      let Tt = lt.get(vt);
      Tt || lt.set(vt, Tt = []), Tt.push(
        qe.x * Fe,
        (qe.y - be) * Fe,
        qe.w * Fe,
        qe.h * Fe,
        Ne.x * Fe,
        (Ne.y - Te) * Fe,
        Ne.w * Fe,
        Ne.h * Fe,
        He,
        et,
        wt,
        _t,
        Q,
        (ut < 0 ? 3 : 5) * Fe,
        ut,
        mt,
        xt[0],
        xt[1],
        xt[2],
        Math.min(qe.shown ?? qe.h, qe.h) * Fe,
        Math.min(Ne.shown ?? Ne.h, Ne.h) * Fe
      ), pt++;
    };
    for (const { index: je, a: ct, b: xt, fade: qe } of De) {
      const Ne = Qe[je], ut = u.has(Ne.s) ? [0, 0, 0] : t.colour(Ne);
      if (!ut) {
        fe.add(Ne.s);
        continue;
      }
      const mt = lo(ge, Ne);
      if (Rt(Ne, Ne, ut, ct, xt, mt.length ? 0 : -1, qe), !mt.length) continue;
      const Mt = tu(ge, mt.length, ct), vt = ct === xt ? Mt : tu(ge, mt.length, xt);
      mt.forEach((Q, xe) => Rt(Q, Ne, ut, Mt[xe], vt[xe], xe + 1, qe));
    }
    for (const je of at) je.reverse();
    const le = new Float32Array(pt * Fl);
    let te = 0;
    for (const je of at.flat())
      for (const ct of je?.values() ?? [])
        le.set(ct, te), te += ct.length;
    const Ae = at.map(
      (je) => je.filter(Boolean).map(
        (ct) => [...ct].map(([xt, qe]) => ({ texture: xt, floats: qe.length }))
      )
    );
    return { data: le, passes: Ae };
  }
  function We({ passes: De }) {
    let Qe = 0;
    for (const ge of De)
      for (const be of ge) {
        ge.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, rb * Se), Oe(Qe, be.reduce((Te, { floats: Fe }) => Te + Fe, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, 0);
        for (const { texture: Te, floats: Fe } of be)
          r.bindTexture(i, Te), r.uniform1f(T, h.includes(Te) ? Rr : O.SIDE), Oe(Qe, Fe), Qe += Fe;
      }
  }
  function Oe(De, Qe) {
    let ge = De * 4;
    eu.forEach((be, Te) => {
      r.vertexAttribPointer(Te, be, r.FLOAT, !1, Fl * 4, ge), ge += be * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Qe / Fl);
  }
  const Ze = r.createBuffer();
  let Ee = null;
  function Xe(De, Qe, ge, { width: be, top: Te, vh: Fe }) {
    if (b) return;
    const at = window.devicePixelRatio || 1;
    a.hidden = !1, me(be, Math.max(X, Fe), at), (Te < ee || Te + Fe > ee + X) && (ee = Te < ee ? Te : Te + Fe - X, a.style.transform = "translateY(" + ee + "px)"), ce(), de = !0, r.bindBuffer(r.ARRAY_BUFFER, Ze), (Ee?.near !== De.near || $) && (Ee = { near: De.near, set: $e(De.near, De.items, De.look, ...De.down) }, r.bufferData(r.ARRAY_BUFFER, Ee.set.data, r.STATIC_DRAW), O.pin(Le)), r.uniform1f(k, (Qe[0] + Te - ee) * at), r.uniform1f(E, (Qe[1] + Te - ee) * at), r.uniform1f(z, ge), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ee + X - Te - Fe) * at), a.width, Math.ceil(Fe * at) + 1), We(Ee.set), r.disable(r.SCISSOR_TEST);
  }
  function rt() {
    Ee = null, O.pin(/* @__PURE__ */ new Set()), r.uniform1f(k, 0), r.uniform1f(z, 0), de = !0;
  }
  function yt() {
    b = !0, clearTimeout(W), cancelAnimationFrame(re), L.length = 0, u.clear(), O.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (yt(), t.lost());
  }), n.prepend(a), {
    paint: Je,
    glide: Xe,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: rt,
    /** Whether a photograph's picture is here to draw. */
    has: (De) => u.has(De),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: O.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (De) => Le.has(De),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (De) => d.has(De),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      j = 0, Y ? se() : H();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      de = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return $ && (de = !0), $;
    },
    destroy() {
      yt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const zn = 8, es = 18, Ar = 5, ol = 24, ub = 3, db = 380, nu = 50, fb = 16, vf = (n, t, a) => n + (t - n) * a;
function Bl(n, t, a, r, s = () => 0) {
  return Wi(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = vf(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Cs = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, au = /* @__PURE__ */ new Map();
function vb(n, t) {
  const a = `${n} ${t}`;
  let r = au.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Ji[n];
  r = document.createElement("canvas"), r.width = Math.round((ol * 2 + 1) * t), r.height = Math.round((zn * 2 + es + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(zn - u, zn - u, ol * 2 + 1 - (zn - u) * 2, 200, Ar + u);
  };
  c(0), i.fillStyle = Cs(o);
  for (const [u, d, p] of [l.slice(3), l.slice(0, 3)])
    p && (i.shadowColor = Cs(o, p), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Cs(s, s[3]), i.fill(), au.set(a, r), r;
}
function hb({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new Set();
  let h = 0;
  function w(T) {
    T && u.add(T), h ||= requestAnimationFrame((R) => {
      h = 0;
      for (const P of d) P.draw(R);
      const O = performance.now() + ub, L = [...u].map((P) => ({ one: P, near: a(P.el) }));
      L.sort((P, Y) => Number(Y.near) - Number(P.near));
      for (const { one: P, near: Y } of L) {
        if (!Y && performance.now() > O) break;
        u.delete(P), P.draw(R);
      }
      (u.size || d.size) && w();
    });
  }
  function S(T, R) {
    s.set(T, R), s.size > r && s.delete(s.keys().next().value);
  }
  function b(T) {
    const R = o.get(T);
    o.delete(T);
    for (const O of R ?? []) O.came(T);
  }
  function g() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: T }) => {
      for (const [R, O] of T)
        O ? S(R, O) : o.has(R) && y(R), s.has(R) && b(R);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const T of [...o.keys()])
        y(T), s.has(T) && b(T);
    }, i;
  }
  function y(T) {
    if (l.has(T)) return;
    const R = new Image();
    if (R.fetchPriority = "low", R.src = n(T), R.complete && R.naturalWidth) {
      S(T, R);
      return;
    }
    l.set(T, R);
    const O = (L) => {
      l.get(T) === R && (l.delete(T), L && S(T, R), b(T));
    };
    R.decode().then(() => O(!0), () => O(!1));
  }
  function k(T) {
    const R = s.get(T);
    return R ? (s.delete(T), s.set(T, R), !0) : !1;
  }
  function E(T, R, O = null) {
    let L = T.filter((Y) => !k(Y));
    const P = L.length && O ? g() : null;
    P || L.forEach(y), L = L.filter((Y) => !s.has(Y));
    for (const Y of L)
      o.has(Y) || o.set(Y, /* @__PURE__ */ new Set()), o.get(Y).add(R);
    return P && P.postMessage({ need: L, list: O() }), L;
  }
  function z(T, R) {
    const O = o.get(T);
    O?.delete(R), !(!O || O.size) && (o.delete(T), l.get(T)?.removeAttribute("src"), l.delete(T));
  }
  function I() {
    const T = document.createElement("canvas");
    T.className = "deck", T.setAttribute("aria-hidden", "true"), T.hidden = !0;
    const R = T.getContext("2d", { willReadFrequently: !0 }), O = /* @__PURE__ */ new Set();
    let L = null, P = !1, Y = 0, j = 0, W = [], H = [];
    const se = { el: T, came: ie, draw: Z };
    function ie(G) {
      O.delete(G), O.size || w(se);
    }
    function Z(G, K = !1) {
      if (!L) return;
      const { frames: ee, w: X, h: ue, look: Se, tint: de } = L;
      let fe = !1;
      H = ee.map((Oe, Ze) => {
        const Ee = Math.min(1, Math.max(0, (G - j - nu - (Ze + 1) * fb) / db));
        return fe ||= Ee < 1 && W[Ze] !== Y, vf(W[Ze] ?? 0, Y, 1 - (1 - Ee) ** 3);
      }), fe ? d.add(se) : d.delete(se);
      const we = window.devicePixelRatio || 1, Le = Bl(Se, ee.length, X, ue, () => 1), $ = Math.ceil(zn - Le[Le.length - 1].y), ye = Math.round((X + zn * 2) * we), ce = Math.round(($ + es) * we);
      (T.width !== ye || T.height !== ce) && (T.width = ye, T.height = ce, T.style.width = X + zn * 2 + "px", T.style.height = $ + es + "px", T.style.top = -$ + "px", T.style.left = -zn + "px");
      const me = document.documentElement.dataset.theme === "light" ? "light" : "dark", Je = P ? getComputedStyle(T).getPropertyValue("--accent") : "";
      R.setTransform(1, 0, 0, 1, 0, 0), R.clearRect(0, 0, ye, ce), R.setTransform(we, 0, 0, we, zn * we, $ * we);
      const $e = Bl(Se, ee.length, X, ue, (Oe) => H[Oe]);
      for (let Oe = $e.length - 1; Oe >= 0; Oe--)
        re($e[Oe], ee[Oe], de, Oe + 1, me, we, Je, K);
      if (K) return;
      const We = R.createLinearGradient(0, Ar - 1, 0, es);
      We.addColorStop(0, "rgb(0 0 0 / 0)"), We.addColorStop(1, "rgb(0 0 0 / 1)"), R.globalCompositeOperation = "destination-out", R.fillStyle = We, R.fillRect(-zn, Ar - 1, X + zn * 2, es), R.globalCompositeOperation = "source-over";
    }
    function re({ x: G, y: K, w: ee, h: X }, ue, Se, de, fe, we, Le, $) {
      const { shine: ye, dim: ce, rim: me } = Ji[fe];
      if ($) {
        const Xe = (rt, yt) => {
          R.beginPath(), R.roundRect(G - rt, K - rt, ee + rt * 2, es - K + Ar * 2, Ar + rt), R.fillStyle = yt, R.fill();
        };
        Xe(1, Cs(me, me[3])), Xe(0, Cs(Se.map((rt) => rt * (1 - ce * de))));
        return;
      }
      const Je = vb(fe, we), $e = Math.min(ol, ee / 2 + zn) * we, We = Math.min(X, es - K), Oe = (Xe, rt, yt, De, Qe) => R.drawImage(Je, Xe, 0, rt, Qe * we, yt, K - zn, De, Qe);
      Oe(0, $e, G - zn, $e / we, zn + We), Oe(ol * we, we, G - zn + $e / we, ee + zn * 2 - $e * 2 / we, zn + 1), Oe(Je.width - $e, $e, G + ee + zn - $e / we, $e / we, zn + We);
      const Ze = (Xe = 0) => R.roundRect(G, K + Xe, ee, We + Ar, [Ar, Ar, 0, 0]);
      R.save(), R.beginPath(), Ze(), R.fillStyle = Cs(Se), R.fill(), R.clip();
      const Ee = s.get(ue.s);
      if (Ee) {
        const [Xe, rt] = pi({ w: Ee.width, h: Ee.height }, ee, X), [yt, De] = [Ee.width * Xe, Ee.height * rt], [Qe, ge] = [(Ee.width - yt) / 2, (Ee.height - De) / 2];
        R.drawImage(Ee, Qe, ge, yt, De * We / X, G, K, ee, We);
      }
      R.globalAlpha = Le ? 0.5 : ce * de, R.fillStyle = Le || "#000", R.fillRect(G, K, ee, We), ye && (R.beginPath(), Ze(), Ze(1), R.globalAlpha = ye, R.fillStyle = "#fff", R.fill("evenodd")), R.restore();
    }
    function pe() {
      for (const G of O) z(G, se);
      O.clear();
    }
    return {
      el: T,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(G, K, ee, X, ue, Se = null) {
        pe(), L = { frames: G, w: K, h: ee, look: X, tint: ue ?? [0.12, 0.12, 0.14] }, T.hidden = !1, p.add(se), [Y, j, W] = [0, 0, G.map(() => 0)];
        for (const de of E(G.map(({ s: fe }) => fe), se, Se)) O.add(de);
        Z(performance.now(), O.size > 0);
      },
      /** The cover is another size. */
      resize(G, K) {
        L && (Object.assign(L, { w: G, h: K }), Z(performance.now()));
      },
      hide() {
        L && (pe(), L = null, P = !1, T.hidden = !0, p.delete(se), u.delete(se), d.delete(se));
      },
      /** Pointed at, or not any more. */
      open(G) {
        !L || Y === Number(G) || ([W, Y, j] = [H, Number(G), performance.now()], G || (j -= nu), d.add(se), w(se));
      },
      /** Selected, or not any more. */
      wash(G) {
        P !== G && (P = G, L && w(se));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!L) return /* @__PURE__ */ new Map();
        const G = Bl(L.look, L.frames.length, L.w, L.h, (K) => H[K]);
        return new Map(L.frames.map(({ id: K }, ee) => [K, G[ee]]));
      }
    };
  }
  return {
    create: I,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(T, R = !1) {
      if (!T.length && !i) return;
      const L = T.flatMap((P) => P.close ? P.list : []).slice(0, r / 2).reverse().filter((P) => !k(P)).reverse();
      g()?.postMessage({ lists: T.map(({ list: P }) => P), needs: L, waiting: [...o.keys()], first: R });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(T) {
      return new Promise((R) => {
        const O = /* @__PURE__ */ new Set(), L = {
          came(P) {
            O.delete(P), O.size || R();
          }
        };
        for (const P of E(T, L)) O.add(P);
        O.size || R();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const T of p) w(T);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const gb = 1.35, pb = 1.55, mb = 1.1, wb = 25, _b = 15;
function bb({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? wb : _b, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, p = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(p) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: p };
}
function ru(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Yi.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? pb : gb));
  return a ? l.find((i) => s(a(i), a(n)) >= mb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const su = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function yb(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function xb({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function kb(n, t, a, r) {
  const s = (b, g) => {
    const y = b.rows[g];
    return wr(y, b.items, b.width, b.look).map(({ index: k, x: E, w: z, dy: I }) => ({
      index: k,
      x: E,
      y: y.top + I,
      w: z,
      h: y.height - I,
      top: y.top
    }));
  }, o = Xn(n.rows, ...a), l = Xn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Mb(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), p = [], h = ({ x: b, w: g }) => b + g <= 0 || b >= n.width, w = (b, [g, y]) => b.top + b.height >= g && b.top <= y;
  for (const [b, g] of u) {
    if (!w(n.rows[b], a) && !w(t.rows[g], r)) continue;
    const y = s(n, b), k = s(t, g), E = Math.max(y[0].index, k[0].index), z = Math.min(y[y.length - 1].index, k[k.length - 1].index), I = (T, R) => T[R - T[0].index];
    for (const T of y) {
      const { index: R } = T, O = R >= E && R <= z, L = R < E ? E : z, P = O ? I(k, R) : ou(T, I(y, L), I(k, L));
      p.push({ index: R, a: T, b: P, only: O ? 0 : -1, fade: O || h(P) ? 0 : -1 });
    }
    for (const T of k) {
      const { index: R } = T;
      if (R >= E && R <= z) continue;
      const O = R < E ? E : z, L = ou(T, I(k, O), I(y, O));
      p.push({ index: R, a: L, b: T, only: 1, fade: h(L) ? 0 : 1 });
    }
  }
  const S = (b, g, y, k, E) => {
    const [z, I] = ll(b.rows, i, c);
    for (let T = z; T <= I; T++) {
      if (k.has(T) || !w(b.rows[T], y)) continue;
      const R = Eb(b, g, k, T);
      for (const O of s(b, T)) {
        const L = R(O);
        p.push({ index: O.index, a: E < 0 ? O : L, b: E < 0 ? L : O, only: E, fade: E });
      }
    }
  };
  return S(n, t, a, u, -1), S(t, n, r, d, 1), p;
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
function Sb(n, t, a) {
  let [r] = ll(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function Mb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = ll(n, a, r), [c, u] = ll(t, a, r), d = [];
  for (let w = l, S = c; w <= i && S <= u; ) {
    const b = Math.min(n[w].to, t[S].to) - Math.max(n[w].from, t[S].from), g = Math.abs(n[w].top + n[w].height / 2 - s);
    b > 0 && d.push({ i: w, j: S, worth: b / (1 + 2 * g / o) }), n[w].to < t[S].to ? w++ : S++;
  }
  d.sort((w, S) => S.worth - w.worth);
  const p = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: w, j: S } of d)
    p.has(w) || h.has(S) || (p.set(w, S), h.set(S, w));
  return { ofA: p, ofB: h };
}
function ou(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function Eb(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let w = r + h; n.rows[w] && Math.abs(w - r) < 12; w += h)
      if (a.has(w)) return { here: o(n.rows[w]), there: o(t.rows[a.get(w)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, p = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + p - i, top: h.top + p - i });
}
const lu = 2500, Tb = 6e4, Ab = 1500, iu = 2, Rb = 200, cu = 0.5, Pb = 2, zb = 2, Ob = 3e3, Cb = 4, uu = 1, Hl = 2, du = 4, Lb = 3e7, Lo = 1.2, No = 110, Nb = 40, Ib = 2200, fu = 120, Db = 450, jb = 4, Fb = 80, vu = 150, Bb = 900, Hb = 4, qb = 400, ks = 8, Ub = 12, Wb = 4, Yb = 48, hu = 4, gu = 1, Kb = 200, En = /* @__PURE__ */ new WeakMap();
function Gb(n) {
  return En.get(n).photo.getBoundingClientRect();
}
function Xb(n) {
  const { cards: t, photo: a, deck: r } = En.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function Vb(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const p = hb({
    address: hc,
    online: gn,
    seen: (x) => lt.has(Number(x.parentElement?.dataset.index)),
    most: gn ? 1200 : 400
  });
  let h = 0;
  const w = [];
  let S = 0, b = null, g = a.look ?? "plain", y = g, k = a.order ?? null, E = a.beside ?? !1, z = a.tall ?? Ys, I = Os(z), T = 0, R = null, O = null, L = null, P = null, Y = !1, j = !1, W = 0, H = 0, se = 0, ie = a.onState || (() => {
  }), Z = !0, re = 0, pe = !1, G = !1, K = null, ee = !1;
  const X = () => Y || w.length > 0;
  function ue(x) {
    x.length && !r.length && (S = Math.max(S, Wn(x[0])));
    for (const A of x) (Wn(A) <= S ? r : w).push(A);
    a.folded?.(w.length ? Wn(w[0]) : null, b);
  }
  function Se(x) {
    if (W <= 0) return;
    const A = s.length, F = Be ? Be.began : I;
    if (h = Uo(s, r, h, W, x, g, k, E, F), s.length > A) {
      const U = s[s.length - 1];
      T = U.top + U.height + On;
      for (const oe of s.slice(A)) o.push(...zl(oe, r, W, g));
    }
    fe();
  }
  function de() {
    const x = b ? b.reduce((oe, _e) => oe + (_e.t <= S ? _e.tiles : 0), 0) : O;
    if (x === null || X() || W <= 0 || h >= x) return 0;
    const A = s.length ? h / s.length : Math.max(1, W / I), F = s.length ? T / s.length : I + On, U = Math.round((x - h) / A * F);
    return Math.max(0, Math.min(U, Lb - T));
  }
  function fe() {
    n.style.height = T + de() + "px", t.style.top = Math.max(0, T - 1) + "px";
  }
  function we() {
    return window.scrollY - n.offsetTop;
  }
  function Le(x) {
    for (const oe of [c, i])
      for (let _e = oe.length - 1; _e >= 0; _e--)
        if (oe[_e].classList.contains("stacked") === x) return oe.splice(_e, 1)[0];
    const A = document.createElement("div");
    A.className = x ? "tile stacked" : "tile", A.tabIndex = -1;
    const F = document.createElement("div");
    F.className = "tile-photo";
    const U = document.createElement("img");
    return U.decoding = "async", U.draggable = !1, U.addEventListener("load", () => {
      En.get(A).thumbed = !0, Qe(A);
    }), U.addEventListener("error", () => A.classList.add("missing")), F.appendChild(U), A.appendChild(F), En.set(A, { img: U, photo: F, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(A), A;
  }
  function $(x, A, F = !1) {
    const U = En.get(A);
    for (const oe of [U.img, ...U.cards.map((_e) => _e.firstChild)])
      oe.complete || oe.removeAttribute("src");
    if (De(U), U.deck?.hide(), U.asked = U.thumbed = !1, A.classList.remove("loaded", "missing", "error", "found"), U.photo.style.backgroundImage = "", l.delete(x), _t.delete(x), U.kept = F && !A.contains(document.activeElement), U.kept) {
      c.push(A);
      return;
    }
    A.remove(), i.push(A);
  }
  function ye(x) {
    const A = En.get(x);
    if (!A.asked) return;
    A.cards.slice(0, A.frames.length).every((U) => U.firstChild.complete) && x.classList.add("dealt");
  }
  function ce(x, A) {
    const F = En.get(x);
    for (!d && !F.deck && (F.deck = p.create(), x.insertBefore(F.deck.el, F.photo)); d && F.cards.length < A; ) {
      const U = document.createElement("div");
      U.className = "print", U.hidden = !0;
      const oe = document.createElement("img");
      oe.decoding = "async", oe.draggable = !1, oe.fetchPriority = "low", oe.addEventListener("load", () => {
        U.classList.add("in"), ye(x);
      }), oe.addEventListener("error", () => ye(x)), U.appendChild(oe), x.insertBefore(U, x.firstChild), U.style.setProperty("--deep", String(F.cards.length + 1)), F.cards.push(U);
    }
    F.tally || (F.tally = document.createElement("span"), F.tally.className = "tally-chip", F.tally.textContent = "0", F.photo.appendChild(F.tally));
  }
  function me(x, A, F, U, oe, _e) {
    const Me = En.get(x);
    F.length && ce(x, F.length), x.classList.remove("dealt"), Me.frames = d ? F : [], Me.w = U, Me.h = oe, !d && F.length && Me.deck.show(F, U, oe, g, qe(A), _e && !te ? null : () => Ve(Number(x.dataset.index)));
    for (const Ye of Me.cards)
      Ye.hidden || (Ye.hidden = !0, Ye.className = "print");
    Me.tally && (Me.tally.firstChild.data = String(A.n));
  }
  function Je(x, A) {
    const F = Wi(g, x.frames.length, x.w, x.h);
    x.frames.forEach((U, oe) => {
      const _e = x.cards[oe];
      _e.dataset.id = String(U.id), _e.className = A ? "print" : "print prompt", _e.style.setProperty("--rest", Fe(F[oe].rest)), _e.style.setProperty("--open", Fe(F[oe].open)), _e.hidden = !1, _e.firstChild.src = hc(U.s);
    });
  }
  const $e = /* @__PURE__ */ new Set(), We = /* @__PURE__ */ new Map();
  let Oe = 0;
  const Ze = (x, A) => a.sharp && !$e.has(x.s) && V1(x, A.w, A.h, devicePixelRatio);
  function Ee(x = we(), A = window.innerHeight) {
    if (!a.sharp || !Z || Be || d && te >= Lo) return;
    const F = d ? 0 : Math.min(A, te * vu) * (pe ? -1 : 1), U = [];
    for (const [oe, _e] of l) {
      const Me = En.get(_e), Ye = r[oe];
      if (!Me.edge && !Ze(Ye, Me)) continue;
      const ot = Me.y + Me.h / 2 - x - A / 2, nt = Math.abs(ot - F) - Me.h / 2, Ct = Math.max(Me.w, Me.h) * devicePixelRatio;
      Me.edge && nt > A * 2 ? (De(Me), Qe(_e)) : ns(Ct) > Me.edge && nt < A && U.push({ el: _e, item: Ye, away: nt, long: Ct });
    }
    U.sort((oe, _e) => oe.away - _e.away);
    for (const { el: oe, item: _e, long: Me } of U.slice(0, jb - Oe)) Xe(oe, _e.s, Me);
  }
  async function Xe(x, A, F) {
    const U = En.get(x), oe = new Image();
    yt(U), U.coming = oe;
    const _e = new Promise((Me, Ye) => U.halt = Ye);
    U.edge = ns(F), oe.alt = "", oe.draggable = !1, oe.src = Qo(A, F), Oe++;
    try {
      const Me = oe.decode().catch((Ye) => {
        if (U.coming !== oe || gn || U.edge === ns(1 / 0)) throw Ye;
        return U.edge = ns(1 / 0), oe.src = Qo(A), oe.decode();
      });
      await Promise.race([Me, _e]), U.coming === oe && rt(U, A, oe);
    } catch {
      U.coming === oe && (U.coming = null, U.sharp || (U.edge = 0, $e.add(A)));
    }
    Qe(x), Oe--, Ee(Ae.top, Ae.vh);
  }
  function rt(x, A, F) {
    x.sharp?.remove(), x.sharp = F, x.coming = null, x.img.after(F), We.delete(A), We.set(A, { img: F, edge: x.edge }), We.size > Fb && We.delete(We.keys().next().value);
  }
  function yt(x) {
    x.coming?.removeAttribute("src"), x.coming = null, x.halt?.();
  }
  function De(x) {
    x.sharp?.remove(), yt(x), x.sharp = null, x.edge = 0;
  }
  function Qe(x) {
    const A = En.get(x), F = r[Number(x.dataset.index)];
    if (!F || !A.thumbed) return;
    const U = !A.sharp && x.classList.contains("backed") && d?.clear(F.s) && Ze(F, A);
    x.classList.toggle("loaded", !U);
  }
  let ge = null, be = 0;
  function Te(x, A) {
    if (!d) return;
    const F = te === 0;
    if (clearTimeout(be), F || (be = setTimeout(() => {
      !Z || Be || (te = 0, Te(we(), window.innerHeight));
    }, No)), ge && ge.tall === I && ge.still === F && ge.count === s.length && Math.abs(ge.top - x) < A / 4) return;
    ge = { top: x, tall: I, still: F, count: s.length };
    const oe = pe ? -1 : 1, _e = x + A / 2 + te * vu * oe, [Me, Ye] = pe ? [hu, gu] : [gu, hu], ot = Xn(s, _e - A * (0.5 + Me), _e + A * (0.5 + Ye));
    if (!ot) return d.want([]);
    const nt = [];
    for (let sn = ot[0]; sn <= ot[1]; sn++) {
      const _a = s[sn], ba = (_a.top + _a.height / 2 - _e) * oe;
      nt.push({ row: _a, away: ba < 0 ? -ba * 2 : ba });
    }
    nt.sort((sn, _a) => sn.away - _a.away);
    const Ct = [];
    for (const { row: sn } of nt)
      for (const { index: _a, w: ba } of wr(sn, r, W, g))
        (mi(Math.max(ba, sn.height) * devicePixelRatio) || F && Ct.length < Kb) && Ct.push(r[_a].s);
    d.want(Ct);
  }
  const Fe = ({ y: x, s: A }) => `translateY(${x.toFixed(2)}px) scale(${A.toFixed(4)})`;
  let at = 0;
  function pt(x = we()) {
    if (clearTimeout(at), at = 0, g === "plain" || !Z || !d) return;
    const A = window.innerHeight, F = x - A / 2, U = Xn(s, F, F + A * 2);
    if (U)
      for (let oe = s[U[0]].from; oe < s[U[1]].to; oe++) {
        const _e = En.get(l.get(oe));
        if (!_e || _e.asked || (_e.asked = !0, !_e.frames.length)) continue;
        const Me = l.get(oe).classList.contains("backed");
        Je(_e, te === 0 && !_e.kept && !Me && lt.has(oe));
      }
  }
  let Rt = 0, le = 0, te = 0, Ae = { top: 0, vh: window.innerHeight };
  function je({ top: x, vh: A }) {
    te < Lo ? (pt(x), Ee(x, A)) : (d || Ee(x, A), clearTimeout(at), at = setTimeout(() => {
      te = 0, pt(), Ee();
    }, No));
  }
  function ct(x, A, F, U, oe, _e) {
    let Me = l.get(x);
    const Ye = r[x];
    if (_t.delete(x)) {
      const ot = En.get(Me);
      ot.w = U, ot.h = oe, ot.deck?.resize(U, oe), Me.classList.contains("loaded") || u.push(x);
    }
    if (!Me) {
      const ot = lo(g, Ye);
      Me = Le(ot.length > 0), Me.dataset.index = String(x);
      const nt = En.get(Me).img;
      me(Me, Ye, ot, U, oe, _e), nt.fetchPriority = _e ? "high" : "low", Me.classList.remove("loaded", "missing"), nt.src = Es(Ye.s), nt.complete && nt.naturalWidth && (En.get(Me).thumbed = !0, Me.classList.add("loaded"));
      const Ct = d?.has(Ye.s) ?? !1;
      Me.classList.toggle("backed", Ct);
      const sn = Ze(Ye, En.get(Me)) ? We.get(Ye.s) : null;
      sn && !sn.img.isConnected && sn.edge >= ns(Math.max(U, oe) * devicePixelRatio) && (En.get(Me).edge = sn.edge, rt(En.get(Me), Ye.s, sn.img)), Ct || u.push(x), a.fill && a.fill(Me, Ye), xt(Me), Me.isConnected || n.appendChild(Me), l.set(x, Me);
    }
    En.get(Me).y = F, Me.style.width = U + "px", Me.style.height = oe + "px", Me.style.transform = "translate(" + A + "px," + F + "px)";
  }
  function xt(x) {
    En.get(x).deck?.wash(x.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function qe(x) {
    return x.tint === void 0 && (x.tint = x.th ? a.average(x.th) : null), x.tint;
  }
  function Ne(x, A) {
    A.th && (A.url === void 0 && (A.url = a.thumbHash(A.th)), A.url && (En.get(x).photo.style.backgroundImage = "url(" + A.url + ")"));
  }
  function ut() {
    se = 0;
    const x = performance.now() + Cb, A = [];
    for (const U of u) {
      const oe = l.get(U);
      oe && !oe.classList.contains("loaded") && A.push(U);
    }
    A.sort((U, oe) => Number(lt.has(oe)) - Number(lt.has(U)));
    let F = 0;
    for (; F < A.length && performance.now() < x; ) {
      const U = A[F++];
      Ne(l.get(U), r[U]);
    }
    u.length = 0;
    for (const U of A.slice(F)) u.push(U);
    u.length && (se = requestAnimationFrame(ut));
  }
  const mt = /* @__PURE__ */ new Map(), Mt = [];
  let vt = "";
  function Q(x, A) {
    const F = o.length ? Xn(o, x - A, x + A * 2) : null, U = F ? F.join() : "";
    if (U !== vt) {
      vt = U;
      for (const [oe, _e] of mt)
        F && oe >= F[0] && oe <= F[1] || (mt.delete(oe), _e.remove(), Mt.push(_e));
      for (let oe = F?.[0] ?? 0; F && oe <= F[1]; oe++) {
        if (mt.has(oe)) continue;
        const _e = o[oe], Me = Mt.pop() ?? a.makeHead();
        Me.dataset.head = String(oe), xe(Me, _e), n.appendChild(Me), mt.set(oe, Me);
      }
    }
  }
  function xe(x, A) {
    x.style.width = A.w + "px", x.style.height = A.height + "px", x.style.transform = "translate(" + A.x + "px," + A.top + "px)", a.fillHead(x, A, A.part ? [] : et(A.at));
  }
  function He() {
    for (const x of mt.values())
      x.remove(), Mt.push(x);
    mt.clear(), o.length = 0, vt = "";
  }
  function et(x) {
    let A = x + 1;
    for (; A < r.length && !fi(r, A, k); ) A++;
    return r.slice(x, A);
  }
  let wt = 0;
  const _t = /* @__PURE__ */ new Set(), lt = /* @__PURE__ */ new Set();
  let Tt = 0, Ie = 0;
  function gt(x, A, F) {
    cancelAnimationFrame(Tt), Tt = 0;
    const U = F ? 1 / 0 : performance.now() + zb, oe = s[x[0]].from, _e = s[x[1]].to, Me = [];
    for (const on of l.keys()) (on < oe || on >= _e) && Me.push(on);
    const Ye = [];
    for (let on = x[0]; on <= x[1]; on++) Ye.push(on);
    const ot = window.innerHeight, nt = (on) => on.top < A + ot && on.top + on.height > A, Ct = (on) => nt(on) ? 0 : on.top < A === pe ? 1 : 2;
    Ye.sort((on, Fn) => Ct(s[on]) - Ct(s[Fn]) || (pe ? Fn - on : on - Fn)), lt.clear();
    for (const on of Ye) {
      if (!nt(s[on])) break;
      for (let Fn = s[on].from; Fn < s[on].to; Fn++) lt.add(Fn);
    }
    let sn = !1, _a = 0;
    const ba = !st(A, ot);
    for (const on of Ye) {
      const Fn = s[on];
      if (!(!_t.size && l.has(Fn.from) && l.has(Fn.to - 1))) {
        if (!(ba && nt(Fn)) && U < 1 / 0 && (sn = _a++ >= Pb || performance.now() > U))
          break;
        for (let Xs = Fn.from; Xs < Fn.to && Me.length; Xs++) {
          const Vs = Me.pop();
          $(Vs, l.get(Vs), !0);
        }
        Dt(Fn, nt(Fn));
      }
    }
    for (const on of c) on.remove();
    for (i.push(...c.splice(0)); Me.length && !(sn ||= performance.now() > U); ) {
      const on = Me.pop();
      $(on, l.get(on));
    }
    sn && (Tt = requestAnimationFrame(() => Pt())), u.length && !se && (se = requestAnimationFrame(ut));
  }
  function Dt(x, A) {
    for (const F of wr(x, r, W, g))
      ct(F.index, F.x, x.top + F.dy, F.w, x.height - F.dy, A);
  }
  function Pt(x = !1) {
    if (!Z || Be) return;
    const A = window.innerHeight, F = window.scrollY, U = F - n.offsetTop, oe = performance.now();
    if (Ae = { top: U, vh: A }, F !== Rt) {
      pe = F > 0 && F < Rt;
      const nt = Math.max(1, oe - le);
      te += (Math.abs(F - Rt) / nt - te) * (1 - Math.exp(-nt / Nb)), Rt = re = F, le = oe;
    } else oe - le >= No && (te = 0);
    d?.paint({
      rows: s,
      items: r,
      width: W,
      look: g,
      top: U,
      upward: pe,
      vh: A,
      whole: T,
      between: (nt, Ct) => Xn(s, nt, Ct)
    }), Te(U, A), Q(U, A);
    const _e = st(U, A), Me = _e ? cu : pe ? Hl : uu, Ye = _e ? cu : pe ? uu : Hl, ot = Xn(s, U - A * Me, U + A * (1 + Ye));
    if (ot) {
      if (F !== wt && (wt = F, Sn = pe ? Math.max(0, s[ot[0]].from - Rb) : s[ot[0]].from), clearTimeout(Ie), !x && te >= Lo && _e) {
        clearTimeout(at), Ie = setTimeout(Pt, No);
        return;
      }
      te && Pe(ot, A), gt(ot, U, x), ke(ot, A), te || Pe(ot, A), je(Ae);
    }
  }
  const St = /* @__PURE__ */ new Map();
  function ke(x, A) {
    if (d || !a.readAhead || te < Lo) return;
    const F = pe ? -1 : 1, U = Math.min(te * Bb, A * Hb), oe = s[pe ? x[0] : x[1]];
    for (let _e = (pe ? x[0] : x[1]) + F; s[_e] && !(Math.abs(s[_e].top - oe.top) > U); _e += F)
      for (let Me = s[_e].from; Me < s[_e].to; Me++) {
        const { s: Ye } = r[Me];
        if (St.has(Ye)) continue;
        const ot = new Image();
        ot.fetchPriority = "low", ot.src = Es(Ye), St.set(Ye, ot);
      }
    for (const [_e, Me] of St) {
      if (St.size <= qb) break;
      Me.complete || Me.removeAttribute("src"), St.delete(_e);
    }
  }
  let Ce = -1;
  function Ve(x) {
    const A = x - x % ks;
    return r.slice(A, A + ks).flatMap((F) => lo(g, F).map(({ s: U }) => U));
  }
  function Pe(x, A) {
    if (d || !a.readAhead || g === "plain") return;
    const F = pe ? x[0] : x[1];
    if (F === Ce) return;
    Ce = F;
    const U = (nt) => {
      const [Ct, sn] = Xn(s, Ae.top - A * nt, Ae.top + A * (1 + nt)) ?? x;
      return [Math.floor(s[Ct].from / ks), Math.ceil(s[sn].to / ks)];
    }, [oe, _e] = U(Ub), Me = U(Wb), Ye = Math.floor(s[F].from / ks), ot = [];
    for (let nt = oe; nt < _e; nt++) {
      const Ct = (nt - Ye) * (pe ? -1 : 1);
      ot.push({ k: nt, away: Ct < 0 ? -Ct * 2 : Ct, close: nt >= Me[0] && nt < Me[1] });
    }
    ot.sort((nt, Ct) => nt.away - Ct.away), ot.length = Math.min(ot.length, Yb), p.ahead(ot.map(({ k: nt, close: Ct }) => ({ list: Ve(nt * ks), close: Ct })), te > 0);
  }
  function st(x, A) {
    const F = d && Xn(s, x, x + A);
    if (!F) return !1;
    const U = s[F[0]].from, oe = s[F[1]].to;
    let _e = 0;
    for (let Me = U; Me < oe; Me++) d.has(r[Me].s) || _e++;
    return _e <= (oe - U) * 0.1;
  }
  function it(x = we()) {
    return W <= 0 || !Z ? !1 : T - (x + window.innerHeight) < lu;
  }
  function tt() {
    return a.readAhead && Z && W > 0 && !X() && r.length < Tb;
  }
  function bt() {
    tt() ? ht(!0) : d ? d.load() : Ht();
  }
  function Ht() {
    for (let x = 0; x < iu; x++) tn();
  }
  let Ft = Promise.resolve();
  function ht(x = !1) {
    return j || X() || ee || (j = !0, Ft = Zn(x)), Ft;
  }
  function At(x) {
    typeof x.stacks == "number" ? (O = x.stacks, L = typeof x.total == "number" ? x.total : null, P = x.stacked ?? null) : typeof x.total == "number" && (O = x.total);
  }
  function qt(x, A) {
    R === null && (b = x.parts ?? null), ue(x.photos), R = x.next, Y = R === null, At(x), Se(X()), d?.spoil(), Pt(), d?.load(), ie({ loading: !A, count: r.length, exhausted: X(), total: O, tiles: L, stacked: P });
  }
  async function Ut() {
    const x = H, A = K;
    let F = !1;
    ie({ loading: !0, exhausted: !1 });
    try {
      const U = await a.fetchPage(null);
      if (x !== H) return;
      const oe = [];
      Uo(oe, U.photos, 0, W, U.next === null, g, A.order, A.beside, I);
      const _e = oe.findIndex((Ye) => Ye.top > window.innerHeight - n.offsetTop), Me = U.photos.slice(0, oe[_e < 0 ? oe.length - 1 : _e]?.to ?? 0);
      if (await kn(Me, A.pictures), x !== H) return;
      _n(A.order, A.beside), qt(U, !1);
    } catch (U) {
      if (F = !0, x !== H) return;
      _n(A.order, A.beside), ie({ error: String(U) });
    } finally {
      x === H && (j = !1, ie({ loading: !1, count: r.length, exhausted: X(), total: O, tiles: L, stacked: P }), !F && !X() && it() ? ht() : F || bt());
    }
  }
  function kn(x, A) {
    const F = x.filter(({ s: U }) => !d?.has(U)).map(({ s: U }) => {
      const oe = new Image();
      return A.push(oe), oe.fetchPriority = "high", oe.src = Es(U), oe.decode().catch(() => {
      });
    });
    return d || F.push(p.ready(x.flatMap((U) => lo(g, U).map(({ s: oe }) => oe)))), Promise.race([Promise.all(F), new Promise((U) => setTimeout(U, Ab))]);
  }
  function _n(x, A) {
    K = null, Sa(), k = x, E = A;
    for (const [F, U] of Array.from(l)) $(F, U);
    p.ahead([]), Ce = -1, r.length = 0, w.length = 0, S = 0, b = null, a.folded?.(null, null), s.length = 0, He(), u.length = 0, h = 0, T = 0, bn = wa = null, R = null, O = null, L = null, P = null, Y = !1, n.style.height = "0px", d?.spoil(), re = 0, Z && window.scrollTo(0, 0);
  }
  async function Zn(x) {
    const A = H;
    let F = !1;
    ie({ loading: !x, count: r.length, exhausted: X(), total: O, tiles: L, stacked: P });
    try {
      do {
        const U = await a.fetchPage(R);
        if (A !== H) return;
        qt(U, x);
      } while (!X() && it());
    } catch (U) {
      F = !0, A === H && ie({ error: String(U) });
    } finally {
      A === H && (j = !1, ie({ loading: !1, count: r.length, exhausted: X(), total: O, tiles: L, stacked: P }), F || bt());
    }
  }
  function In() {
    w.length && (da(), S = Wn(w[0]), ue(w.splice(0)), Se(X()), d?.spoil(), Pt(), ie({ count: r.length, exhausted: X() }), it() ? ht() : bt());
  }
  const Jt = /* @__PURE__ */ new Set();
  let Qt = 0, Sn = 0;
  function Ua(x) {
    for (let A = 0; A < r.length; A++) {
      Sn >= r.length && (Sn = 0);
      const F = x(r[Sn]);
      if (F) return F;
      Sn++;
    }
    return null;
  }
  const un = () => Ua(({ s: x }) => Jt.has(x) || d?.has(x) ? null : x);
  function en(x) {
    const A = /* @__PURE__ */ new Set(), F = ({ s: _e }) => !A.has(_e) && !d.asked(_e), U = (_e) => F(_e) ? _e.s : null, oe = (_e) => lo(g, _e).find(F)?.s;
    for (const _e of [U, oe])
      for (let Me; A.size < x && (Me = Ua(_e)); ) A.add(Me);
    return [...A];
  }
  async function tn() {
    if (!a.readAhead || a.sparing || Qt >= iu) return;
    Qt++;
    let x = 0;
    for (let A; Z && !j && x < 3 && (A = un()) !== null; ) {
      Jt.add(A);
      try {
        await (await fetch(Es(A), { priority: "low" })).arrayBuffer(), x = 0;
      } catch {
        x++, Jt.delete(A), await new Promise((F) => setTimeout(F, 1e3));
      }
    }
    Qt--;
  }
  let na = 0;
  function aa() {
    Z && (re = window.scrollY, !na && (na = requestAnimationFrame(() => {
      na = 0;
      const x = we();
      Pt(), nn && Ue(), it(x) && ht();
    })));
  }
  let bn = null;
  function ca() {
    const x = Xn(s, we(), we() + window.innerHeight), A = [];
    if (x)
      for (const F of s.slice(x[0], x[1] + 1))
        for (let U = F.from; U < F.to; U++)
          A.push({ id: r[U].id, at: U, offset: F.top - we() });
    return A;
  }
  function ar() {
    if (bn?.y === window.scrollY) return [bn.anchor];
    const x = ca(), A = x.filter((F) => F.offset >= n.offsetTop);
    return A.length ? A : x;
  }
  function Gn(x, A = null) {
    Sa(), wa = ge = null;
    const F = A ?? ca(), U = !d && !x && g === y;
    y = g;
    for (const [Ye, ot] of Array.from(l))
      U && !ot.classList.contains("backed") ? _t.add(Ye) : $(Ye, ot);
    s.length = 0, He(), u.length = 0, h = 0, T = 0, d?.spoil();
    const oe = F.find((Ye) => Ye.offset >= n.offsetTop) ?? F[0];
    let _e = bn && bn.y === window.scrollY ? bn.anchor : oe;
    if (x) {
      x();
      const Ye = new Map(r.flatMap((nt, Ct) => (nt.m ?? [nt]).map((sn) => [sn.id, Ct]))), ot = F.filter((nt) => Ye.has(nt.id)).map((nt) => ({ ...nt, at: Ye.get(nt.id), by: Math.abs(Ye.get(nt.id) - nt.at) }));
      _e = ot.reduce((nt, Ct) => Ct.by < nt.by ? Ct : nt, ot[0]);
    }
    Se(X());
    const Me = _e && s.find((Ye) => Ye.to > _e.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + n.offsetTop - _e.offset), bn = { anchor: _e, y: window.scrollY }) : bn = null, Pt(!0);
    for (const Ye of _t) $(Ye, l.get(Ye));
    a.laid?.(), it() && ht();
  }
  let Be = null, wa = null;
  const jr = () => Z && d !== null && st(we(), window.innerHeight);
  function Fr(x, A) {
    const F = x.rows.find((U) => U.to > A.at) ?? x.rows[x.rows.length - 1];
    return x.middle = A.at < 0 ? 0 : F.top + F.height / 2, x;
  }
  function kr(x) {
    const A = -rr(x), F = Xn(x.rows, A, A + window.innerHeight) ?? [0, 0], { from: U } = x.rows[F[0]], { to: oe } = x.rows[F[1]];
    return (_e) => Sb(ua(_e).rows, U, oe);
  }
  function ua(x) {
    let A = Be.views.get(x);
    if (A) return A;
    A = x === Be.began ? { rows: s, packed: h } : { rows: [] }, A.packed ??= Uo(A.rows, r, 0, W, X(), g, k, E, x);
    const F = A.rows[A.rows.length - 1];
    return Object.assign(A, { size: x, items: r, width: W, look: g, whole: F.top + F.height + On }), Be.views.set(x, Fr(A, Be.anchor)), A;
  }
  function Br() {
    const x = window.scrollY;
    if (!Be && wa?.y === x) return wa.anchor;
    if (x <= 0) return { at: -1, y: n.offsetTop };
    const A = (n.offsetTop + window.innerHeight) / 2, [F] = Xn(s, we() + A, we() + A), U = (_e) => Math.abs(_e.x + _e.w / 2 - W / 2), { index: oe } = wr(s[F], r, W, g).reduce((_e, Me) => U(Me) < U(_e) ? Me : _e);
    return { at: oe, y: s[F].top + s[F].height / 2 - we() };
  }
  function Sr(x) {
    const A = performance.now();
    if (!Be) {
      const F = Br(), U = n.offsetTop;
      Be = {
        began: I,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: F,
        size: I,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: A,
        head: U,
        foot: document.documentElement.scrollHeight - U - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Hr)
      }, Be.a = ua(I), clearTimeout(Ie), clearTimeout(at), cancelAnimationFrame(Tt);
    }
    Be.dragged = A - Be.since < fu, Be.since = A, z = x, I = Os(x);
  }
  const rr = (x) => xb({
    middle: x.middle,
    y: Be.anchor.y,
    whole: x.whole,
    head: Be.head,
    foot: X() ? Be.foot : 1 / 0,
    vh: window.innerHeight
  });
  function ms(x) {
    const A = Be.dragged && x - Be.since < fu;
    let F = A ? z : I;
    if (Be.b && !A) {
      const { a: { size: U }, b: { size: oe } } = Be;
      if (F > Math.min(U, oe) && F < Math.max(U, oe)) {
        const _e = kr(Be.a);
        F = su(_e(I), _e(U), _e(oe)) < 0.5 ? U : oe;
      }
    }
    for (Object.assign(Be, bb(Be, F, Math.min(40, x - Be.then), A), { then: x }); ; ) {
      if (!Be.b) {
        const { size: oe, a: _e } = Be;
        if (oe === _e.size) return 0;
        const Me = oe > _e.size ? Math.max(oe, F) : Math.min(oe, F), Ye = ru(_e.size, Me, A ? kr(_e) : null);
        if (Ye === null) return 0;
        Be.b = ua(Ye);
      }
      const U = su(Be.size, Be.a.size, Be.b.size);
      if (U > 0 && U < 1) return U;
      U >= 1 && (Be.a = Be.b), Be.b = null;
    }
  }
  function Hr() {
    const x = performance.now(), A = window.innerHeight, F = window.scrollY;
    if (Math.abs(F - Be.y) > A) {
      Be.anchor = Br();
      for (const Ct of Be.views.values()) Fr(Ct, Be.anchor);
      Be.near = Be.ahead = null;
    } else F !== Be.y && (Be.anchor = { ...Be.anchor, y: Be.anchor.y - (F - Be.y) });
    Be.y = F;
    const U = ms(x), { a: oe } = Be, _e = Be.b ?? oe, Me = [oe, _e].map(rr), Ye = (Ct) => Ct?.a === oe && Ct.b === _e && Ct.spans.every(([sn, _a], ba) => -Me[ba] >= sn && A - Me[ba] <= _a);
    Ye(Be.near) ? Be.b && Ur(A) : (Be.near = Ye(Be.ahead) ? Be.ahead : qr(oe, _e, A), Be.ahead = null, sr(Be.near, A), Ks());
    const { near: ot } = Be, nt = F - Be.head;
    n.classList.add("zooming"), d.glide(ot, Me.map((Ct, sn) => Ct + ot.down[sn]), U, { width: W, top: nt, vh: A }), Wa(Me, U, nt), !Be.b && Be.size === I && x - Be.since > Db ? Yr() : Be.frame = requestAnimationFrame(Hr);
  }
  function qr(x, A, F) {
    const U = F * 0.4, oe = [x, A].map(rr).map((Ye) => [-Ye - U, F - Ye + U]), _e = kb(x, A, oe[0], oe[1]), Me = Wr(A, 1, _e);
    return x !== A && Me.push(...Wr(x, 0, _e)), { a: x, b: A, near: _e, items: r, look: g, down: oe.map(([Ye]) => Ye), spans: oe, signs: Me };
  }
  function sr(x, A) {
    const [{ down: F }, U] = [x, A / 2 + A * 0.4], oe = [];
    for (const { index: _e, a: Me, b: Ye } of x.near)
      mi(Math.max(Me.w, Me.h, Ye.w, Ye.h) * devicePixelRatio) && oe.push({ s: r[_e].s, away: Math.abs(Ye.y + Ye.h / 2 - F[1] - U) });
    ge = null, d.want(oe.sort((_e, Me) => _e.away - Me.away).map(({ s: _e }) => _e));
  }
  function Ur(x) {
    if (Be.ahead) return;
    const { a: A, b: F } = Be, U = F.size > A.size ? 1 / 0 : 0;
    let oe = !1;
    const _e = kr(F), Me = ru(F.size, U, (Ye) => Be.views.has(Ye) ? _e(Ye) : oe ? U : (oe = !0, _e(Ye)));
    Me !== null && !oe && (Be.ahead = qr(F, ua(Me), x));
  }
  function Ks() {
    for (const { el: x } of Be.signs) x.remove();
    Be.signs = Be.near.signs, n.append(...Be.signs.map(({ el: x }) => x));
  }
  function Wr(x, A, F) {
    const U = /* @__PURE__ */ new Map();
    for (const ot of F)
      (A ? ot.only >= 0 : ot.only < 0) && U.set(ot.index, ot);
    const oe = [];
    if (!U.size) return oe;
    const _e = Math.max(...U.keys()), Me = Math.min(...U.keys()), Ye = x.rows.filter((ot) => ot.to > Me && ot.from <= _e);
    for (const ot of Ye.flatMap((nt) => zl(nt, r, W, g))) {
      const nt = U.get(ot.at);
      if (!nt) continue;
      const Ct = a.makeHead();
      Ct.classList.add("adrift"), xe(Ct, ot);
      const sn = A ? nt.b : nt.a;
      ot.part && (Ct.style.width = ot.w + "px"), oe.push({ el: Ct, box: nt, right: ot.x - sn.x, down: ot.top - sn.top });
    }
    return oe;
  }
  function Wa(x, A, F) {
    for (const { el: U, box: oe, right: _e, down: Me } of Be.signs) {
      const Ye = oe.a.top + x[0], ot = oe.a.x + (oe.b.x - oe.a.x) * A + _e, nt = Ye + (oe.b.top + x[1] - Ye) * A + Me + F;
      U.style.transform = "translate(" + ot.toFixed(2) + "px," + nt.toFixed(2) + "px)", oe.only && (U.style.opacity = yb(oe.only, A).toFixed(3));
    }
  }
  function Sa() {
    if (Be) {
      cancelAnimationFrame(Be.frame);
      for (const { el: x } of Be.signs) x.remove();
      Be = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Yr() {
    const { a: x, anchor: A } = Be, F = Math.round(Be.head - rr(x));
    if (Sa(), x.rows !== s) {
      for (const [U, oe] of Array.from(l)) $(U, oe);
      He(), u.length = 0, s.length = 0;
      for (const U of x.rows) {
        s.push(U);
        for (const oe of zl(U, r, W, g)) o.push(oe);
      }
      h = x.packed, T = x.whole, Se(X());
    }
    if (bn = null, !Z) {
      re = F;
      return;
    }
    window.scrollY !== F && window.scrollTo(0, F), Rt = re = window.scrollY, le = performance.now(), te = 0, wa = { anchor: A, y: window.scrollY }, Pt(), a.laid?.(), it() && ht();
  }
  function da() {
    Be && (Be.a = ua(I), Yr());
  }
  async function Mr() {
    const x = ++H;
    j = !0, ie({ loading: !0 });
    const A = () => {
      if (!a.readAhead) return r.length;
      const Ye = Xn(s, we(), we() + window.innerHeight * (1 + Hl));
      return Ye ? s[Ye[1]].to : 0;
    }, F = [], U = /* @__PURE__ */ new Map(), oe = () => {
      if (!ee || window.scrollY <= 0) return F.length >= A();
      const Ye = ar(), ot = Ye.filter((nt) => U.has(nt.id)).map((nt) => U.get(nt.id));
      return ot.length * 2 > Ye.length && F.length >= Math.max(...ot) + 2 * ca().length;
    };
    let _e = null, Me = !1;
    try {
      do {
        const ot = await a.fetchPage(_e);
        if (x !== H) return;
        _e === null && (b = ot.parts ?? null);
        for (const nt of ot.photos) {
          if (ee) for (const Ct of nt.m ?? [nt]) U.set(Ct.id, F.length);
          F.push(nt);
        }
        _e = ot.next, At(ot);
      } while (_e !== null && !oe());
      const Ye = ee ? ar() : null;
      ee = !1, j = !1, R = _e, Y = _e === null, Gn(() => {
        r.length = 0, w.length = 0, ue(F);
      }, Ye);
    } catch (Ye) {
      Me = !0, x === H && ie({ error: String(Ye) });
    } finally {
      x === H && (Me && (j = !1), ie({ loading: !1, count: r.length, exhausted: X(), total: O, tiles: L, stacked: P }), Me || bt());
    }
  }
  function Kr() {
    if (!Z) return;
    const x = n.clientWidth;
    x === W || x <= 0 || (W = x, Gn());
  }
  let Gr = !1, nn = null, Na = 0, Qn = null, Ya = !1;
  function ne(x, A) {
    const F = n.getBoundingClientRect();
    return { x: x - F.left, y: A - F.top };
  }
  function ze(x) {
    Qn || (Qn = document.createElement("div"), Qn.className = "marquee", n.appendChild(Qn)), Qn.hidden = !1, Qn.style.width = x.right - x.left + "px", Qn.style.height = x.bottom - x.top + "px", Qn.style.transform = "translate(" + x.left + "px," + x.top + "px)";
  }
  function Ue() {
    if (!nn) return;
    const { x, y: A } = ne(nn.cx, nn.cy);
    if (!nn.live) {
      if (Math.abs(x - nn.ax) < du && Math.abs(A - nn.ay) < du) return;
      nn.live = !0, a.sweepStart(nn.index === null ? null : r[nn.index], nn.index);
    }
    const F = {
      left: Math.min(nn.ax, x),
      right: Math.max(nn.ax, x),
      top: Math.min(nn.ay, A),
      bottom: Math.max(nn.ay, A)
    };
    ze(F), a.sweepMove(Ol(s, r, W, F, g).map((U) => r[U]));
  }
  function Et(x) {
    if (da(), Ya = !1, !Gr || x.button !== 0 || x.shiftKey) return;
    const { x: A, y: F } = ne(x.clientX, x.clientY), oe = Ol(s, r, W, { left: A, top: F, right: A, bottom: F }, g);
    nn = {
      ax: A,
      ay: F,
      cx: x.clientX,
      cy: x.clientY,
      index: oe.length ? oe[0] : null,
      live: !1
    }, window.addEventListener("pointermove", jt), window.addEventListener("pointerup", Xt), window.addEventListener("pointercancel", Xt);
  }
  function jt(x) {
    nn && (nn.cx = x.clientX, nn.cy = x.clientY, !Na && (Na = requestAnimationFrame(() => {
      Na = 0, Ue();
    })));
  }
  function Xt(x) {
    if (!nn) return;
    window.removeEventListener("pointermove", jt), window.removeEventListener("pointerup", Xt), window.removeEventListener("pointercancel", Xt), cancelAnimationFrame(Na), Na = 0, nn.cx = x.clientX, nn.cy = x.clientY, Ue();
    const A = nn.live;
    nn = null, Qn && (Qn.hidden = !0), A && (Ya = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", Et);
  function dn(x) {
    const A = x.target.closest(".tile");
    if (A || !d) return A;
    const { x: F, y: U } = ne(x.clientX, x.clientY), [oe] = Ol(s, r, W, { left: F, top: U, right: F, bottom: U }, g);
    return oe === void 0 ? null : (Pt(!0), l.get(oe) ?? null);
  }
  function Dn(x) {
    if (Ya) {
      Ya = !1;
      return;
    }
    const A = x.target.closest(".day");
    if (A) {
      a.head(o[Number(A.dataset.head)], x);
      return;
    }
    const F = dn(x);
    if (!F || !n.contains(F)) return;
    const U = Number(F.dataset.index), oe = r[U];
    oe && a.activate && a.activate(oe, x, F, U);
  }
  n.addEventListener("click", Dn);
  let or = null;
  const Xr = matchMedia("(prefers-reduced-motion: reduce)");
  function fa(x) {
    const A = En.get(x.target.closest(".tile"));
    for (const U of A?.cards ?? []) U.classList.remove("prompt");
    const F = x.type === "pointerover" && x.pointerType === "mouse" && !Xr.matches ? A?.deck : null;
    F !== or && (or?.open(!1), F?.open(!0), or = F);
  }
  n.addEventListener("pointerover", fa), n.addEventListener("pointerleave", fa);
  const vn = new MutationObserver(p.redraw);
  vn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function xn(x) {
    const A = a.menu && dn(x);
    if (!A) return;
    const F = Number(A.dataset.index);
    r[F] && a.menu(r[F], x, A, F);
  }
  n.addEventListener("contextmenu", xn), window.addEventListener("scroll", aa, { passive: !0 });
  let jn = 0;
  const lr = new ResizeObserver(() => {
    clearTimeout(jn), jn = setTimeout(Kr, 100);
  });
  lr.observe(n);
  const Vr = new IntersectionObserver(
    (x) => {
      Z && x.some((A) => A.isIntersecting) && ht();
    },
    { rootMargin: "0px 0px " + lu + "px 0px" }
  );
  Vr.observe(t);
  let Gs = 3, Er = 0;
  function Ma() {
    !a.readAhead || a.sparing || Gs-- <= 0 || (ge = null, d = cb(n, {
      next: (x) => Z ? en(x) : [],
      colour: qe,
      arrived: () => {
        d.freshen() && Pt();
      },
      idle: Ht,
      lost: () => {
        d = null, Sa(), Gn(), bt(), Er = setTimeout(() => {
          Ma(), bt();
        }, Ob);
      }
    }));
  }
  return W = n.clientWidth, ht(), Ma(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(x = null, A = !1) {
      H++, ee = !1;
      for (const F of K?.pictures ?? []) F.complete || F.removeAttribute("src");
      if (a.readAhead && r.length) {
        K = { order: x, beside: A, pictures: [] }, j = !0, Ft = Ut();
        return;
      }
      j = !1, _n(x, A), Pt(), ht();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(x) {
      const A = typeof x == "number" ? x : null;
      A !== O && (O = A, fe(), ie({ total: O }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [x, A] of mt) a.fillHead(A, o[x], et(o[x].at));
      if (a.fill)
        for (const [x, A] of l)
          a.fill(A, r[x]), xt(A);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(x, A = z, F = k, U = E) {
      K && (Object.assign(K, { order: F, beside: U }), [F, U] = [k, E]);
      const oe = x === g && F === k && U === E;
      if (!(oe && A === z)) {
        if (oe && (Be || jr())) {
          Sr(A);
          return;
        }
        g = x, z = A, I = Os(A), k = F, E = U, W = n.clientWidth, Gn(), bt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(x) {
      x !== Z && (Z = x, da(), clearTimeout(at), x && (window.scrollTo(0, re), Kr(), Pt(!0), G ? this.refresh() : it() ? ht() : bt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return G = !Z, G ? Promise.resolve() : (K ? this.reset(K.order, K.beside) : Ft = Mr(), Ft);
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
      const A = (U) => U.id === x || U.m?.some((oe) => oe.id === x);
      let F = 0;
      for (; ; ) {
        for (; F < r.length; F++) if (A(r[F])) return F;
        if (w.length) {
          In();
          continue;
        }
        if (Y) return -1;
        const U = r.length;
        if (await ht(), r.length === U) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(x) {
      Be && (da(), Pt(!0));
      const A = l.get(x);
      A && (A.classList.add("found"), setTimeout(() => A.classList.remove("found"), Ib));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(x) {
      for (da(); x >= h && !X(); ) {
        const oe = h;
        if (await ht(), h === oe) break;
      }
      const A = s.find((oe) => oe.to > x);
      if (!A) return null;
      const F = Math.max(0, (window.innerHeight - A.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + A.top - F)), Pt(!0);
      const U = l.get(x);
      return U ? { item: r[x], tile: U } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: da,
    unfold: In,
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
      const A = H, F = Dr(r, x, k);
      let U = x;
      for (; !fi(r, U, k); ) U--;
      for (; ; ) {
        const oe = et(U), _e = r.length;
        if (X() || U + oe.length < _e - Ui) return { from: U, day: F, items: oe };
        if (await ht(), A !== H || r.length === _e) return { from: x, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(x, A) {
      return r.slice(Math.min(x, A), Math.max(x, A) + 1);
    },
    destroy() {
      H++, Z = !1, n.removeEventListener("click", Dn), n.removeEventListener("pointerover", fa), n.removeEventListener("pointerleave", fa), vn.disconnect(), p.destroy(), n.removeEventListener("contextmenu", xn), clearTimeout(at), n.removeEventListener("pointerdown", Et), window.removeEventListener("pointermove", jt), window.removeEventListener("pointerup", Xt), window.removeEventListener("pointercancel", Xt), window.removeEventListener("scroll", aa), lr.disconnect(), Vr.disconnect(), clearTimeout(jn), clearTimeout(Ie), clearTimeout(Er), cancelAnimationFrame(Tt), cancelAnimationFrame(se), Sa(), d?.destroy(), cancelAnimationFrame(Na), Qn?.remove();
    }
  };
}
var Jb = /* @__PURE__ */ M("<small> </small>"), Zb = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), Qb = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function pu(n, t) {
  Nt(t, !0);
  let a = ae(t, "key", 3, ""), r = ae(t, "grouped", 3, ""), s = ae(t, "total", 3, null), o = ae(t, "triage", 3, !1), l = ae(t, "look", 3, "plain"), i = ae(t, "tall", 3, Ys), c = ae(t, "active", 3, !0), u = ae(t, "dated", 3, null), d = ae(t, "dates", 3, "above"), p = ae(t, "excludedDirs", 19, () => []), h = ae(t, "selecting", 3, !1), w = ae(t, "selectedKeys", 19, () => []), S = ae(t, "onActivate", 3, () => {
  }), b = ae(t, "onMenu", 3, null), g = ae(t, "onDay", 3, () => {
  }), y = ae(t, "onOverride", 3, async () => null), k = ae(t, "onExcludeFolder", 3, () => {
  }), E = ae(t, "onState", 3, () => {
  }), z = ae(t, "onSweepStart", 3, () => {
  }), I = ae(t, "onSweepMove", 3, () => {
  }), T = ae(t, "onSweepEnd", 3, () => {
  }), R = /* @__PURE__ */ J(null), O = /* @__PURE__ */ J(null), L = /* @__PURE__ */ J(null), P = null, Y = "", j = "";
  const W = /* @__PURE__ */ B(() => new Set(w())), H = { null: "exclude", exclude: "include", include: "clear" };
  function se(Q) {
    const xe = Q.toLowerCase().startsWith(Bs.toLowerCase()) ? Q.slice(Bs.length + 1) : Q;
    return xe.length > 64 ? "…" + xe.slice(-64) : xe;
  }
  function ie(Q) {
    const xe = document.createElement("div");
    xe.className = "tile-path", Q.appendChild(xe);
    const He = document.createElement("button");
    He.className = "chip", He.type = "button", Q.appendChild(He);
    const et = document.createElement("button");
    et.className = "dirchip", et.type = "button", et.textContent = "Exclude folder", Q.appendChild(et);
  }
  function Z(Q, xe) {
    const He = Q.querySelector(".tile-path");
    He && (He.textContent = xe.p ? se(xe.p) : "");
    const et = Q.querySelector(".dirchip");
    if (et) {
      const _t = Ld(xe.p ?? ""), lt = _t !== "" && Hi(p(), _t);
      et.hidden = _t === "", et.disabled = lt, et.dataset.state = lt ? "exclude" : "none", et.title = lt ? `Already excluded: ${_t}` : `Exclude everything in ${_t}, subfolders too`;
    }
    const wt = Q.querySelector(".chip");
    wt && (wt.dataset.state = xe.o || "none", wt.textContent = xe.o === "exclude" ? "Excluded" : xe.o === "include" ? "Kept" : "Exclude this file", wt.title = xe.o === "exclude" ? "You excluded this file. Click to keep it" : xe.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const re = /* @__PURE__ */ B(() => d() === "off" ? null : u()), pe = /* @__PURE__ */ B(() => d() === "beside"), G = N_();
  let K = !0, ee = !1;
  function X() {
    if (K && e(R).clientWidth > 0) {
      const Q = Os(i());
      G.update(P.itemsBetween(0, 1 / 0), e(R).clientWidth, l(), ee, e(re), e(pe), Q), K = !1;
    }
    return G;
  }
  const ue = (Q) => c() ? X().dayAt(Q) : void 0;
  let Se = /* @__PURE__ */ J(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function de() {
    K = !0, e(re) && requestIdleCallback(() => {
      e(R) && e(re) && m(Se, X() && ee ? G.months() : []);
    });
  }
  let fe = null;
  function we(Q) {
    const xe = Q.target.closest(".tile");
    if (!xe || Q.ctrlKey || Q.altKey || Q.metaKey) return;
    const He = Number(xe.dataset.index);
    if (Q.key === "Tab" && Q.shiftKey) {
      e(L).tabIndex = -1, setTimeout(() => e(L).tabIndex = 0);
      return;
    }
    if (Q.key === "Enter" || Q.key === " " && h()) {
      Q.preventDefault(), Q.repeat || S()(P.at(He).item, xe, He, Q.shiftKey);
      return;
    }
    const et = X().step(He, Q.key, window.innerHeight - e(R).offsetTop, fe);
    et && (Q.preventDefault(), fe = et.goal, et.at !== He && Le(et.at));
  }
  async function Le(Q) {
    $(Q), P.at(Q).tile || await P.walkTo(Q), P.focus(Q);
  }
  function $(Q) {
    const { top: xe, height: He, lead: et } = G.rowOf(Q), wt = xe - et, _t = He + et, lt = h() ? 78 : 14, Tt = wt + _t + e(R).offsetTop + lt - window.innerHeight;
    window.scrollY > wt ? window.scrollTo(0, wt) : window.scrollY < Tt && window.scrollTo(0, Tt);
  }
  function ye() {
    P.finishZoom();
    const Q = X().firstBelow(window.scrollY);
    Q >= 0 && Le(Q);
  }
  function ce(Q) {
    const xe = Q.target.closest(".tile"), He = xe && P.at(Number(xe.dataset.index)).item;
    if (!He) return;
    const et = He.d ? mr(He.d) : "No date";
    xe.setAttribute("role", "button"), xe.setAttribute("aria-label", He.n > 1 ? `${et}, stack of ${He.n}` : et);
  }
  function me() {
    e(L).tabIndex = 0, e(L).addEventListener("focus", ye), e(R).addEventListener("keydown", we), e(R).addEventListener("pointerdown", () => fe = null), e(R).addEventListener("focusin", ce);
  }
  function Je(Q) {
    const xe = document.createElement("span");
    xe.className = "tick", Q.appendChild(xe);
  }
  function $e(Q, xe) {
    Q.dataset.selected = e(W).has(sl(xe)) ? "on" : "off";
  }
  function We() {
    const Q = document.createElement("div");
    Q.className = "day", Q.setAttribute("role", "heading"), Q.setAttribute("aria-level", "2");
    const xe = document.createElement("button");
    xe.type = "button", xe.className = "day-name", xe.tabIndex = -1;
    const He = document.createElement("button");
    return He.type = "button", He.className = "day-all", He.tabIndex = -1, Q.append(xe, He), Q;
  }
  function Oe(Q, xe, He, et) {
    const wt = Rg(xe, He);
    Q.replaceChildren(...["date", "weekday", "month", "year"].map((_t) => {
      const lt = document.createElement("span");
      return lt.className = _t, lt.textContent = wt[_t], lt;
    })), Q.classList.toggle("first", He), Q.classList.toggle("leads", et);
  }
  let Ze = /* @__PURE__ */ J(
    null
    // the next part that is folded away
  ), Ee = /* @__PURE__ */ J(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function Xe(Q, xe) {
    const He = e(Ee).find((_t) => _t.t === xe), et = document.createElement("strong");
    et.textContent = He?.title ?? "";
    const wt = document.createElement("span");
    wt.textContent = He?.about ?? "", Q.replaceChildren(et, ` ${He?.photos.toLocaleString() ?? ""}`, wt), Q.title = "";
  }
  function rt(Q, { day: xe, month: He, w: et, beside: wt, leads: _t, part: lt = 0 }, Tt) {
    Q.classList.toggle("beside", wt === !0), Q.classList.toggle("part", lt > 0);
    const [Ie, gt] = Q.children;
    if (Ie.disabled = lt > 0, lt) return Xe(Ie, lt);
    wt ? Oe(Ie, xe, He, _t) : Ie.replaceChildren(...Pg(xe, He, et).flatMap(([ke, Ce], Ve) => {
      const Pe = document.createElement("strong");
      return Pe.textContent = ke, [Ve ? " · " : "", Pe, Ce && " " + Ce];
    }));
    const Dt = xe ? mr(xe) : "No date";
    Ie.title = h() || !xe ? "" : `See only ${Dt}`;
    const Pt = h() ? Tt.filter((ke) => e(W).has(sl(ke))).length : 0, St = Pt ? Pt === Tt.length ? "all" : "some" : "none";
    gt.dataset.state = St, gt.title = St === "all" ? "Deselect the whole day" : "Select the whole day", gt.setAttribute("aria-label", `Select the whole day, ${Dt}`), gt.setAttribute("aria-pressed", St === "some" ? "mixed" : String(St === "all"));
  }
  wn(() => (P = Vb(e(R), e(O), {
    fetchPage: (Q) => t.fetchPage(Q),
    thumbHash: Bi,
    average: lp,
    readAhead: !o(),
    sparing: gn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ie : Je,
    fill: o() ? Z : $e,
    look: pn(() => l()),
    tall: pn(() => i()),
    order: pn(() => e(re)),
    beside: pn(() => e(pe)),
    folded: (Q, xe) => {
      m(Ze, Q, !0), m(Ee, xe ?? []);
    },
    makeHead: We,
    fillHead: rt,
    head: ({ day: Q, at: xe, part: He }, et) => {
      !He && et.target.closest(".day-all, .day-name") && g()(Q, xe);
    },
    laid: de,
    menu: b() ? (Q, xe, He, et) => {
      xe.preventDefault(), b()(Q, He, et, xe.clientX, xe.clientY);
    } : null,
    onState: (Q) => {
      ee = Q.exhausted ?? ee, de(), E()(Q);
    },
    sweepStart: (Q, xe) => z()(Q, xe),
    sweepMove: (Q) => I()(Q),
    sweepEnd: () => T()(),
    activate: async (Q, xe, He, et) => {
      if (xe.target.closest(".dirchip")) {
        k()(Q);
        return;
      }
      if (!xe.target.closest(".chip")) {
        S()(Q, He, et, xe.shiftKey);
        return;
      }
      const wt = H[Q.o ?? "null"];
      Q.o = await y()(Q, wt), Z(He, Q);
    }
  }), Y = a(), j = r(), P.setSweeping(h()), P.setActive(c()), o() || me(), () => P?.destroy())), zt(() => {
    P?.setSweeping(h());
  }), zt(() => {
    const Q = a(), xe = r(), He = s(), et = c(), wt = l(), _t = i(), lt = e(re), Tt = e(pe);
    P && (P.setActive(et), et && (K = !0, Q !== Y ? (Y = Q, m(Se, []), P.setLook(wt, _t), P.reset(lt, Tt)) : (P.setLook(wt, _t, lt, Tt), xe !== j && P.regroup()), j = xe, He !== null && P.setTotal(He)));
  });
  function yt() {
    P?.finishZoom();
  }
  function De(Q) {
    return P?.walkTo(Q);
  }
  function Qe() {
    return P?.refresh();
  }
  function ge(Q) {
    return P?.at(Q);
  }
  function be(Q) {
    P?.focus(Q);
  }
  async function Te(Q) {
    return await P?.indexOf(Q) ?? -1;
  }
  function Fe(Q) {
    P?.flash(Q);
  }
  function at(Q, xe) {
    return P?.itemsBetween(Q, xe) ?? [];
  }
  async function pt(Q) {
    return await P?.dayAround(Q) ?? { from: Q, day: null, items: [] };
  }
  let Rt = "";
  zt(() => {
    const Q = p().join(`
`);
    !P || Q === Rt || (Rt = Q, P.refill());
  });
  let le = null, te = !1;
  zt(() => {
    const Q = w(), xe = h();
    !P || Q === le && xe === te || (le = Q, te = xe, P.refill());
  });
  var Ae = {
    finishZoom: yt,
    walkTo: De,
    refresh: Qe,
    tileAt: ge,
    focusTile: be,
    indexOf: Te,
    flash: Fe,
    itemsBetween: at,
    dayAround: pt
  }, je = Qb();
  Ot("resize", mn, () => K = !0);
  var ct = Ke(je);
  {
    var xt = (Q) => {
      {
        let xe = /* @__PURE__ */ B(() => !c());
        H_(Q, {
          dayAt: ue,
          get months() {
            return e(Se);
          },
          get hidden() {
            return e(xe);
          }
        });
      }
    };
    q(ct, (Q) => {
      e(re) && Q(xt);
    });
  }
  var qe = v(ct, 2);
  Kn(qe, (Q) => m(L, Q), () => e(L));
  var Ne = v(qe, 2);
  let ut;
  var mt = f(Ne);
  Kn(mt, (Q) => m(O, Q), () => e(O)), Kn(Ne, (Q) => m(R, Q), () => e(R));
  var Mt = v(Ne, 2);
  {
    var vt = (Q) => {
      const xe = /* @__PURE__ */ B(() => e(Ee).find((St) => St.t === e(Ze))), He = /* @__PURE__ */ B(() => e(Ee).filter((St) => St.t > e(Ze)));
      var et = Zb(), wt = f(et), _t = f(wt), lt = v(_t), Tt = f(lt), Ie = v(wt, 2), gt = f(Ie), Dt = v(Ie, 2);
      {
        var Pt = (St) => {
          var ke = Jb(), Ce = f(ke);
          D((Ve) => N(Ce, `Then ${Ve ?? ""}`), [
            () => e(He).map((Ve) => `${Ve.photos.toLocaleString()} ${Ve.title.toLowerCase()}`).join(", ")
          ]), _(St, ke);
        };
        q(Dt, (St) => {
          e(He).length && St(Pt);
        });
      }
      D(
        (St, ke) => {
          N(_t, `Show ${St ?? ""} more: `), N(Tt, ke), N(gt, e(xe)?.about);
        },
        [
          () => e(xe)?.photos.toLocaleString(),
          () => e(xe)?.title.toLowerCase()
        ]
      ), V("click", wt, () => P.unfold()), _(Q, et);
    };
    q(Mt, (Q) => {
      e(Ze) !== null && c() && Q(vt);
    });
  }
  return D(() => {
    he(qe, "hidden", !c()), ut = Ge(Ne, 1, "canvas", null, ut, { selecting: h() }), he(Ne, "hidden", !c());
  }), _(n, je), It(Ae);
}
Bt(["click"]);
const hf = "photos.stack", mu = { on: !0, level: null };
function $b(n) {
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
function ey() {
  return $b(localStorage.getItem(hf));
}
function wu({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(hf, JSON.stringify(a)), a;
}
function ty(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function ql(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var ny = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), ay = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), ry = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), sy = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), oy = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), ly = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), iy = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), cy = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), uy = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function dy(n, t) {
  Nt(t, !0);
  let a = ae(t, "rows", 19, () => []), r = ae(t, "rules", 19, () => []), s = ae(t, "root", 3, null), o = ae(t, "picked", 3, null), l = ae(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ B(() => t.screen.rule !== !1);
  function c(S) {
    const b = t.screen.id === 0 && r().find((g) => g.predicate === S.key)?.term;
    return b ? tl(b) : t.screen.label ? t.screen.label(S) : S.key;
  }
  const u = /* @__PURE__ */ B(() => new Map(a().map((S) => [
    S.key,
    t.screen.rule === !1 ? null : Nd(r(), t.screen.toRule(S, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var p = ea(), h = Ke(p);
  {
    var w = (S) => {
      var b = uy(), g = f(b), y = f(g), k = f(y);
      {
        var E = (L) => {
          var P = ny();
          _(L, P);
        };
        q(k, (L) => {
          e(i) && L(E);
        });
      }
      var z = v(k), I = f(z), T = v(z, 3);
      {
        var R = (L) => {
          var P = ay(), Y = f(P);
          D(() => N(Y, t.screen.heading[1])), _(L, P);
        };
        q(T, (L) => {
          t.screen.heading[1] && L(R);
        });
      }
      var O = v(g);
      kt(O, 21, a, ja, (L, P, Y) => {
        const j = /* @__PURE__ */ B(() => e(u).get(e(P).key));
        var W = cy();
        let H;
        var se = f(W);
        {
          var ie = ($) => {
            const ye = /* @__PURE__ */ B(() => l().has(e(P).key));
            var ce = sy(), me = f(ce);
            let Je;
            var $e = f(me);
            {
              var We = (Oe) => {
                var Ze = ry();
                _(Oe, Ze);
              };
              q($e, (Oe) => {
                e(ye) && Oe(We);
              });
            }
            D(
              (Oe) => {
                Je = Ge(me, 1, "check svelte-1v3p82v", null, Je, { on: e(ye) }), he(me, "aria-checked", e(ye)), he(me, "aria-label", `Tick ${Oe ?? ""}`);
              },
              [() => c(e(P))]
            ), V("click", me, (Oe) => {
              Oe.stopPropagation(), t.oncheck(e(P), Y, Oe.shiftKey);
            }), _($, ce);
          };
          q(se, ($) => {
            e(i) && $(ie);
          });
        }
        var Z = v(se), re = f(Z), pe = f(re);
        {
          var G = ($) => {
            var ye = oy(), ce = f(ye);
            D(() => {
              he(ye, "aria-label", d[e(j)]), he(ce, "d", e(j) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), _($, ye);
          };
          q(pe, ($) => {
            e(j) && $(G);
          });
        }
        var K = v(re, 2);
        {
          var ee = ($) => {
            var ye = ly(), ce = f(ye);
            D(
              (me) => {
                he(ye, "aria-pressed", o() === e(P).key), N(ce, me);
              },
              [() => c(e(P))]
            ), _($, ye);
          }, X = ($) => {
            var ye = fn();
            D((ce) => N(ye, ce), [() => c(e(P))]), _($, ye);
          };
          q(K, ($) => {
            t.screen.sheet !== !1 ? $(ee) : $(X, -1);
          });
        }
        var ue = v(Z), Se = f(ue), de = v(ue), fe = f(de), we = v(de);
        {
          var Le = ($) => {
            var ye = iy(), ce = f(ye);
            D(() => N(ce, e(P).detail ?? "")), _($, ye);
          };
          q(we, ($) => {
            t.screen.heading[1] && $(Le);
          });
        }
        D(
          ($, ye) => {
            H = Ge(W, 1, "svelte-1v3p82v", null, H, {
              picked: o() === e(P).key,
              clickable: t.screen.sheet !== !1
            }), Ge(re, 1, `mark ${e(j) ?? "" ?? ""}`, "svelte-1v3p82v"), he(re, "title", d[e(j)] ?? ""), N(Se, $), N(fe, ye);
          },
          [() => ft(e(P).paths), () => ta(e(P).bytes)]
        ), V("click", W, () => t.onpick(e(P))), _(L, W);
      }), D(() => N(I, t.screen.heading[0] ?? "")), _(S, b);
    };
    q(h, (S) => {
      a().length && S(w);
    });
  }
  _(n, p), It();
}
Bt(["click"]);
var fy = /* @__PURE__ */ Jn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), vy = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), hy = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), gy = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function _u(n, t) {
  Nt(t, !0);
  let a = ae(t, "error", 3, !1), r = ae(t, "action", 3, null), s = ae(t, "onclose", 3, () => {
  });
  const o = () => r() ? 8e3 : 3600;
  let l = 0;
  function i() {
    clearTimeout(l);
  }
  function c() {
    clearTimeout(l), a() || (l = setTimeout(s(), o()));
  }
  wn(() => (c(), i));
  var u = gy();
  let d;
  var p = f(u);
  {
    var h = (E) => {
      var z = fy();
      _(E, z);
    };
    q(p, (E) => {
      a() && E(h);
    });
  }
  var w = v(p, 2), S = f(w), b = v(w, 2);
  {
    var g = (E) => {
      var z = vy(), I = f(z);
      D(() => N(I, r().label)), V("click", z, () => {
        r().run(), s()();
      }), _(E, z);
    };
    q(b, (E) => {
      r() && E(g);
    });
  }
  var y = v(b, 2);
  {
    var k = (E) => {
      var z = hy();
      V("click", z, () => s()()), _(E, z);
    };
    q(y, (E) => {
      a() && E(k);
    });
  }
  Rn(u, (E) => Pn?.(E)), D(() => {
    d = Ge(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), N(S, t.text);
  }), Ot("pointerenter", u, i), Ot("pointerleave", u, c), V("focusin", u, i), V("focusout", u, c), ka(1, u, () => Fs, () => ({ duration: 180 })), ka(2, u, () => Fs, () => ({ duration: 120 })), _(n, u), It();
}
Bt(["focusin", "focusout", "click"]);
var py = /* @__PURE__ */ Jn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), my = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), wy = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), _y = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), by = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), yy = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), xy = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), ky = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), Sy = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), My = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Ey = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Ty(n, t) {
  Nt(t, !0);
  let a = ae(t, "version", 3, 0), r = ae(t, "excludedDirs", 19, () => []), s = ae(t, "picked", 3, null), o = ae(t, "busy", 3, !1), l = /* @__PURE__ */ J(Wt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ J(Wt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ J(Wt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ J(Wt(/* @__PURE__ */ new Set()));
  async function d(y) {
    m(c, new Set(e(c)).add(y), !0);
    const k = await t.onload(y), E = new Map(e(l)), z = new Set(e(u));
    k ? (E.set(y, k), z.delete(y)) : z.add(y), m(l, E, !0), m(u, z, !0), m(c, new Set([...e(c)].filter((I) => I !== y)), !0);
  }
  function p(y) {
    if (e(i).has(y)) {
      m(i, new Set([...e(i)].filter((k) => k !== y)), !0);
      return;
    }
    m(i, new Set(e(i)).add(y), !0), e(l).has(y) || d(y);
  }
  let h = -1;
  zt(() => {
    const y = a();
    if (y !== h) {
      h = y, e(i).has(t.root) || m(i, new Set(e(i)).add(t.root), !0);
      for (const k of e(i)) d(k);
    }
  });
  const w = /* @__PURE__ */ B(() => {
    const y = [], k = (T, R, O, L, P, Y) => {
      const j = e(l).get(T), W = e(i).has(T);
      if (y.push({
        key: T,
        name: R,
        depth: O,
        paths: L,
        bytes: P,
        deeper: Y,
        expanded: W,
        here: j?.here ?? null,
        truncated: !!j?.truncated,
        loading: e(c).has(T),
        failed: e(u).has(T),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Hi(r(), T)
      }), !(!W || !j))
        for (const H of j.children)
          k(H.path, H.name, O + 1, H.paths, H.bytes, H.deeper);
    }, E = e(l).get(t.root), z = E ? E.children.reduce((T, R) => T + R.paths, 0) + E.here.paths : 0, I = E ? E.children.reduce((T, R) => T + R.bytes, 0) + E.here.bytes : 0;
    return k(t.root, t.root, 0, z, I, !0), y;
  }), S = 8;
  var b = Ey(), g = v(f(b), 2);
  kt(g, 17, () => e(w), (y) => y.key, (y, k) => {
    var E = My(), z = Ke(E);
    let I;
    var T = f(z);
    let R;
    var O = v(T, 2);
    {
      var L = (de) => {
        var fe = my(), we = f(fe);
        {
          var Le = (ye) => {
            var ce = fn("…");
            _(ye, ce);
          }, $ = (ye) => {
            var ce = py(), me = f(ce);
            D(() => he(me, "d", e(k).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), _(ye, ce);
          };
          q(we, (ye) => {
            e(k).loading ? ye(Le) : ye($, -1);
          });
        }
        D(() => {
          he(fe, "aria-expanded", e(k).expanded), he(fe, "aria-label", `${e(k).expanded ? "Close" : "Open"} ${e(k).name ?? ""}`), he(fe, "title", e(k).expanded ? "Close" : "Open");
        }), V("click", fe, () => p(e(k).key)), _(de, fe);
      }, P = (de) => {
        var fe = wy();
        _(de, fe);
      };
      q(O, (de) => {
        e(k).deeper ? de(L) : de(P, -1);
      });
    }
    var Y = v(O, 2);
    {
      var j = (de) => {
        var fe = _y(), we = f(fe);
        D(() => N(we, e(k).key)), _(de, fe);
      }, W = (de) => {
        var fe = by(), we = f(fe);
        D(() => {
          he(fe, "title", `Show the kept files in ${e(k).key ?? ""}`), N(we, e(k).name);
        }), V("click", fe, () => t.onpick(e(k))), _(de, fe);
      };
      q(Y, (de) => {
        e(k).depth === 0 ? de(j) : de(W, -1);
      });
    }
    var H = v(Y, 2), se = f(H), ie = v(H, 2), Z = f(ie), re = v(ie, 2), pe = f(re);
    {
      var G = (de) => {
        var fe = yy();
        D(() => {
          fe.disabled = o() || e(k).excluded, he(fe, "aria-label", `Exclude ${e(k).name ?? ""}`), he(fe, "title", e(k).excluded ? "Already excluded" : `Exclude everything in ${e(k).key}, subfolders included. Saved at once.`);
        }), V("click", fe, () => t.onexclude(e(k))), _(de, fe);
      };
      q(pe, (de) => {
        e(k).depth > 0 && de(G);
      });
    }
    var K = v(z, 2);
    {
      var ee = (de) => {
        var fe = xy();
        let we;
        D((Le) => we = Vt(fe, "", we, Le), [
          () => ({
            "padding-left": `${Math.min(e(k).depth, S) * 11 + 24}px`
          })
        ]), _(de, fe);
      }, X = (de) => {
        var fe = ky();
        let we;
        var Le = f(fe);
        D(
          ($, ye, ce) => {
            we = Vt(fe, "", we, $), N(Le, `${ye ?? ""} files directly inside · ${ce ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(k).depth, S) * 11 + 24}px`
            }),
            () => ft(e(k).here.paths),
            () => ta(e(k).here.bytes)
          ]
        ), _(de, fe);
      };
      q(K, (de) => {
        e(k).expanded && e(k).failed ? de(ee) : e(k).expanded && e(k).here && e(k).here.paths > 0 && de(X, 1);
      });
    }
    var ue = v(K, 2);
    {
      var Se = (de) => {
        var fe = Sy();
        let we;
        D((Le) => we = Vt(fe, "", we, Le), [
          () => ({
            "padding-left": `${Math.min(e(k).depth, S) * 11 + 24}px`
          })
        ]), _(de, fe);
      };
      q(ue, (de) => {
        e(k).truncated && de(Se);
      });
    }
    D(
      (de, fe, we) => {
        I = Ge(z, 1, "row svelte-pucy57", null, I, {
          picked: s() === e(k).key,
          gone: e(k).excluded
        }), R = Vt(T, "", R, de), N(se, fe), N(Z, we);
      },
      [
        () => ({ width: `${Math.min(e(k).depth, S) * 11}px` }),
        () => ft(e(k).paths),
        () => ta(e(k).bytes)
      ]
    ), _(y, E);
  }), _(n, b), It();
}
Bt(["click"]);
var Ay = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), Ry = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Py = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), zy = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Oy = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Cy = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), Ly = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Ny = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Iy(n, t) {
  Nt(t, !0);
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
  let i = /* @__PURE__ */ J(Wt(hh())), c = /* @__PURE__ */ J(!0), u = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(Wt(Oi())), p = /* @__PURE__ */ J(Wt(window.innerWidth));
  const h = (j) => e(d) === "light" ? j.light : j.dark, w = (j) => j in ts ? ts : gr, S = (j) => `rgba(${j.r}, ${j.g}, ${j.b}, ${j.a})`, b = /* @__PURE__ */ B(() => JSON.stringify(e(i), null, 2));
  wn(() => {
    const j = localStorage.getItem(a);
    if (j)
      try {
        m(i, El(JSON.parse(j)), !0);
        return;
      } catch {
      }
    zi();
  });
  function g(j) {
    m(i, El({ ...e(i), ...j }), !0), localStorage.setItem(a, JSON.stringify(e(i))), m(u, !1);
  }
  function y(j) {
    m(i, El(j), !0), localStorage.setItem(a, JSON.stringify(e(i))), m(u, !1);
  }
  function k(j) {
    g({ [j]: w(j)[j] });
  }
  function E() {
    m(d, Ci(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function z() {
    await navigator.clipboard.writeText(e(b)), m(u, !0);
  }
  var I = Ny();
  let T;
  var R = f(I), O = v(f(R), 4), L = f(O), P = v(R, 2);
  {
    var Y = (j) => {
      var W = Ly();
      {
        const Je = (We, Oe = Zt, Ze = Zt, Ee = Zt) => {
          var Xe = Ay();
          let rt;
          D(() => {
            rt = Ge(Xe, 1, "undo svelte-1hh0fwb", null, rt, { idle: !Ze() }), he(Xe, "aria-label", `Reset ${Oe() ?? ""}`);
          }), V("click", Xe, function(...yt) {
            Ee()?.apply(this, yt);
          }), _(We, Xe);
        };
        var H = v(f(W), 2);
        kt(H, 17, () => r, ja, (We, Oe) => {
          var Ze = Py(), Ee = f(Ze), Xe = f(Ee), rt = v(Ee, 2), yt = f(rt), De = v(rt, 2);
          kt(De, 17, () => e(Oe).rows, ja, (Qe, ge) => {
            var be = /* @__PURE__ */ B(() => cs(e(ge), 5));
            let Te = () => e(be)[0], Fe = () => e(be)[1], at = () => e(be)[2], pt = () => e(be)[3], Rt = () => e(be)[4];
            const le = /* @__PURE__ */ B(() => e(i)[Te()] !== w(Te())[Te()]), te = /* @__PURE__ */ B(() => typeof pt() == "function" ? pt()(e(p)) : pt());
            var Ae = Ry();
            let je;
            var ct = f(Ae), xt = f(ct), qe = v(ct, 2), Ne = v(qe, 2), ut = v(Ne, 2);
            Je(ut, Fe, () => e(le), () => () => k(Te())), D(() => {
              je = Ge(Ae, 1, "row svelte-1hh0fwb", null, je, { moved: e(le) }), N(xt, Fe()), he(qe, "min", at()), he(qe, "max", e(te)), he(qe, "step", Rt()), he(qe, "aria-label", Fe()), hr(qe, e(i)[Te()]), he(Ne, "min", at()), he(Ne, "max", e(te)), he(Ne, "step", Rt()), he(Ne, "aria-label", `${Fe() ?? ""} value`), hr(Ne, e(i)[Te()]);
            }), V("input", qe, (mt) => g({ [Te()]: Number(mt.currentTarget.value) })), V("input", Ne, (mt) => g({ [Te()]: Number(mt.currentTarget.value) })), _(Qe, Ae);
          }), D(() => {
            N(Xe, e(Oe).title), N(yt, e(Oe).note);
          }), _(We, Ze);
        });
        var se = v(H, 2), ie = f(se), Z = v(se, 2), re = f(Z), pe = v(Z, 2);
        kt(pe, 17, () => vh, ja, (We, Oe) => {
          const Ze = /* @__PURE__ */ B(() => h(e(Oe))), Ee = /* @__PURE__ */ B(() => e(i)[e(Ze)]), Xe = /* @__PURE__ */ B(() => e(Oe).base[e(Ze)]);
          var rt = Oy(), yt = f(rt), De = f(yt), Qe = v(De), ge = f(Qe), be = v(yt, 2), Te = f(be), Fe = v(be, 2);
          kt(Fe, 17, () => o, ja, (le, te) => {
            var Ae = /* @__PURE__ */ B(() => cs(e(te), 3));
            let je = () => e(Ae)[0], ct = () => e(Ae)[1], xt = () => e(Ae)[2];
            const qe = /* @__PURE__ */ B(() => e(Ee)[je()] !== e(Xe)[je()]);
            var Ne = zy();
            let ut;
            var mt = f(Ne), Mt = f(mt), vt = v(mt, 2), Q = v(vt, 2), xe = v(Q, 2);
            Je(xe, ct, () => e(qe), () => () => g({
              [e(Ze)]: { ...e(Ee), [je()]: e(Xe)[je()] }
            })), D(() => {
              ut = Ge(Ne, 1, "row svelte-1hh0fwb", null, ut, { moved: e(qe) }), N(Mt, ct()), he(vt, "max", xt()), he(vt, "step", xt() === 1 ? 0.01 : 1), he(vt, "aria-label", `${e(d) ?? ""} ${s[e(Oe).dark].title ?? ""} ${ct() ?? ""}`), hr(vt, e(Ee)[je()]), he(Q, "max", xt()), he(Q, "step", xt() === 1 ? 0.01 : 1), he(Q, "aria-label", `${e(d) ?? ""} ${s[e(Oe).dark].title ?? ""} ${ct() ?? ""} value`), hr(Q, e(Ee)[je()]);
            }), V("input", vt, (He) => g({
              [e(Ze)]: {
                ...e(Ee),
                [je()]: Number(He.currentTarget.value)
              }
            })), V("input", Q, (He) => g({
              [e(Ze)]: {
                ...e(Ee),
                [je()]: Number(He.currentTarget.value)
              }
            })), _(le, Ne);
          });
          var at = v(Fe, 2);
          let pt;
          var Rt = f(at);
          D(
            (le, te) => {
              N(De, `${s[e(Oe).dark].title ?? ""} `), N(ge, e(d)), N(Te, s[e(Oe).dark].note), pt = Vt(at, "", pt, le), N(Rt, te);
            },
            [
              () => ({ background: S(e(Ee)) }),
              () => S(e(Ee))
            ]
          ), _(We, rt);
        });
        var G = v(pe, 2), K = v(f(G), 4);
        let $e;
        var ee = f(K), X = f(ee), ue = v(ee, 2);
        Je(ue, () => "Blur at the edge", () => e(i).blurEdge !== ts.blurEdge, () => () => k("blurEdge"));
        var Se = v(G, 2), de = v(f(Se), 4);
        kt(de, 21, () => l, ja, (We, Oe) => {
          var Ze = /* @__PURE__ */ B(() => cs(e(Oe), 2));
          let Ee = () => e(Ze)[0], Xe = () => e(Ze)[1];
          var rt = Cy(), yt = f(rt), De = f(yt), Qe = v(yt);
          D(() => {
            N(De, Ee()), N(Qe, ` — ${Xe() ?? ""}`);
          }), _(We, rt);
        });
        var fe = v(Se, 2), we = v(f(fe), 4), Le = f(we), $ = v(Le, 2), ye = v($, 2), ce = f(ye), me = v(we, 2);
        D(() => {
          N(ie, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), N(re, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), $e = Ge(K, 1, "row toggle svelte-1hh0fwb", null, $e, { moved: e(i).blurEdge !== ts.blurEdge }), rh(X, e(i).blurEdge), N(ce, e(u) ? "Copied" : "Copy"), hr(me, e(b));
        }), V("click", Z, E), V("change", X, (We) => g({ blurEdge: We.currentTarget.checked })), V("click", Le, () => y(gr)), V("click", $, () => y(ts)), V("click", ye, z);
      }
      _(j, W);
    };
    q(P, (j) => {
      e(c) && j(Y);
    });
  }
  D(() => {
    T = Ge(I, 1, "tuner svelte-1hh0fwb", null, T, { folded: !e(c) }), he(O, "title", e(c) ? "Fold away" : "Open"), N(L, e(c) ? "–" : "+");
  }), _d("innerWidth", (j) => m(p, j, !0)), V("click", O, () => m(c, !e(c))), _(n, I), It();
}
Bt(["click", "input", "change"]);
function Ul(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function Dy(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function jy(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var Fy = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), By = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), Hy = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), qy = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), Uy = /* @__PURE__ */ M("<h2> </h2>"), Wy = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Yy = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Ky = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Gy = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), Xy = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), Vy = /* @__PURE__ */ M("<!> <!> <!>", 1), Jy = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), Zy = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), Qy = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), $y = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), e2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), t2 = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), n2 = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), a2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), r2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), s2 = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), o2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), l2 = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), i2 = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function c2(n, t) {
  Nt(t, !0);
  const a = location.pathname === "/tune", r = new i1("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ B(() => r.current ? B0 : Xm);
  let o = /* @__PURE__ */ J("grid"), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ J(Wt([])), u = /* @__PURE__ */ J(null), d = /* @__PURE__ */ J(null), p = /* @__PURE__ */ J(Wt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ J(null), w = /* @__PURE__ */ J(null), S = /* @__PURE__ */ J(null), b = /* @__PURE__ */ J(null), g = /* @__PURE__ */ J(null), y = /* @__PURE__ */ J(!1), k = /* @__PURE__ */ J(!1), E = /* @__PURE__ */ J(!1), z = /* @__PURE__ */ J(!1), I = /* @__PURE__ */ J(Wt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ J(null), R = /* @__PURE__ */ J(null), O = /* @__PURE__ */ J(null), L = /* @__PURE__ */ J(0);
  function P() {
    const C = new URLSearchParams(location.search).get("person");
    return !C || !/^[1-9][0-9]*$/.test(C) ? {} : (history.replaceState(null, "", location.pathname), { person: [C] });
  }
  let Y = /* @__PURE__ */ J(null), j = /* @__PURE__ */ J(Wt(P())), W = /* @__PURE__ */ J("newest");
  const H = /* @__PURE__ */ B(() => e(W) === "newest" || e(W) === "oldest");
  let se = /* @__PURE__ */ J(Wt(
    P1()
    // how much each style counts in Best photos, remembered too
  ));
  const ie = /* @__PURE__ */ B(() => e(Y)?.mix?.sorts.includes(e(W)) ? e(Y).mix.groups : null);
  let Z = /* @__PURE__ */ J(Wt(
    zg()
    // "above" their days, "beside" them, or "off"
  )), re = /* @__PURE__ */ J(Wt(ey())), pe = /* @__PURE__ */ J(Wt(
    mm()
    // how large the photographs are drawn, remembered too
  )), G = /* @__PURE__ */ J(null), K = /* @__PURE__ */ J(null), ee = /* @__PURE__ */ J(null), X = /* @__PURE__ */ J(null), ue = /* @__PURE__ */ J(Wt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Se = /* @__PURE__ */ B(() => e(ee) ? e(X) : e(K)), de = /* @__PURE__ */ B(() => e(ee) ? e(ue) : e(I)), fe = /* @__PURE__ */ B(() => e(o) === "grid" && !e(ee) && e(I).total === null ? e(R) : null);
  let we = /* @__PURE__ */ J(null), Le = /* @__PURE__ */ J(!1), $ = /* @__PURE__ */ J(Wt([])), ye = /* @__PURE__ */ J(null), ce = null;
  const me = /* @__PURE__ */ B(() => Pc[e(l)]), Je = /* @__PURE__ */ B(() => e(me).table !== !1), $e = /* @__PURE__ */ B(() => e(Je) || e(me).tree === !0), We = /* @__PURE__ */ B(() => e(me).sheet !== !1 && (e(d) !== null || !e($e))), Oe = /* @__PURE__ */ B(() => ({
    sort: e(W),
    ...e(ie) && { mix: Lc(Cc(e(se), e(ie))) },
    ...Object.fromEntries(Object.entries(e(j)).filter(([, C]) => C.length > 0))
  })), Ze = /* @__PURE__ */ B(() => ({ ...e(Oe), ...ql(e(re)) })), Ee = /* @__PURE__ */ B(() => e(j).kind?.length ? { kind: e(j).kind } : {}), Xe = /* @__PURE__ */ B(() => ({ sort: "oldest", day: e(ee)?.day, ...e(Ee) })), rt = /* @__PURE__ */ B(() => ({ ...e(Xe), ...ql(e(re)) })), yt = /* @__PURE__ */ B(() => e(re).on ? "deck" : "plain"), De = /* @__PURE__ */ B(() => e($).map((C) => C.key)), Qe = /* @__PURE__ */ B(() => O_(e($))), ge = /* @__PURE__ */ B(() => df(e(re)));
  zt(() => {
    e(ge), pn(() => {
      m($, [], !0), e(
        O
        // it would bring back stacks that are gone
      )?.undo && m(O, null);
    });
  }), zt(() => {
    e(Ze), pn(() => {
      m(ye, null);
    });
  });
  const be = (C) => e(o) === "grid" ? `grid:${JSON.stringify(C)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Te = /* @__PURE__ */ B(() => be(e(Oe))), Fe = /* @__PURE__ */ B(() => be(e(Ze))), at = /* @__PURE__ */ B(() => e(me).rule === !1 || e(p).size === 0 ? [] : e(c).filter((C) => e(p).has(C.key)).map((C) => e(me).toRule(C, e(i))).filter((C) => C && Nd(e(w)?.rules ?? [], C) !== "exclude")), pt = /* @__PURE__ */ B(() => (e(w)?.rules ?? []).filter((C) => C.decision === "exclude" && C.term?.column === "dir_under").map((C) => String(C.term.value).replace(/[\\/]+$/, "").toLowerCase())), Rt = Kh();
  function le(C, ve = null) {
    const { text: Re, again: dt, soon: Lt } = sw(C, gn);
    if (gn && ve && dt && e(o) === "grid" && !e(ee) && e(I).total === null) {
      const an = String(C).includes("/api/") ? "Your photos did not load" : Re;
      m(
        R,
        {
          text: an,
          soon: Lt,
          retries: new Set(e(R)?.retries).add(ve)
        },
        !0
      );
      return;
    }
    const cn = new Set(e(T)?.retries);
    ve && dt && cn.add(ve), m(T, { text: Re, retries: cn }, !0);
  }
  function te() {
    const { retries: C } = e(T);
    m(T, null);
    for (const ve of C) ve();
  }
  function Ae() {
    for (const C of e(R).retries) C();
  }
  zt(() => {
    if (!e(fe)?.soon) return;
    const C = setInterval(() => document.hidden || Ae(), 2e4);
    return () => clearInterval(C);
  });
  async function je(C, ve = null) {
    try {
      return e(T)?.retries.size || m(T, null), await C();
    } catch (Re) {
      return le(Re, ve), null;
    }
  }
  function ct(C, { undo: ve = null } = {}) {
    m(O, { text: C, undo: ve }, !0);
  }
  const xt = () => e(Se)?.refresh();
  async function qe(C) {
    const ve = await C;
    return e(T)?.retries.has(xt) && m(T, null), ve;
  }
  function Ne({ error: C, ...ve }) {
    return C && le(C, xt), ve;
  }
  const ut = Ed(
    () => {
      m(k, !0), je(async () => {
        const C = e(d), ve = C?.at === "end" || C?.at === void 0 ? void 0 : 0, { stale: Re, value: dt } = await Rt(() => Yt.counts(C, ve));
        Re || (m(w, dt, !0), m(S, C, !0));
      }).finally(() => {
        m(k, !1);
      });
    },
    220
  );
  async function mt() {
    m(b, "loading");
    const C = await je(() => Yt.files());
    m(b, C, !0), m(y, !1), m(g, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function Mt(C = !1) {
    if (e(o) !== "triage" || !e(Je)) {
      m(c, [], !0);
      return;
    }
    m(z, !0);
    const ve = e(me).name === "source_folder" && e(i) ? { root: e(i) } : {};
    C && (ve.live = "1");
    const Re = await je(() => Yt.screen(e(me).name, ve));
    m(c, Re?.rows ?? [], !0), m(z, !1);
  }
  let vt = !1;
  zt(() => {
    e(l), e(o), pn(() => {
      m(u, null), m(d, null), m(i, null), wt(), e(o) === "triage" && (Mt(), ut.now(), vt || (vt = !0, mt()));
    });
  }), zt(() => {
    e(i), pn(() => {
      e(o) === "triage" && (wt(), Mt());
    });
  });
  async function Q() {
    await je(
      async () => {
        m(Y, await Yt.facets(), !0);
      },
      Q
    );
  }
  wn(Q), zt(() => {
    if (!e(Y)) return;
    const C = e(Y).stacking?.levels ?? [];
    pn(() => {
      const ve = ty(e(re), C);
      ve !== e(re) && m(re, wu(ve), !0);
    });
  });
  function xe(C, ve) {
    m(j, { ...e(j), [C]: ve }, !0);
  }
  function He(C) {
    if (e(me).sheet !== !1) {
      if (e(me).drill && !e(i)) {
        m(u, C.key, !0), m(
          d,
          {
            ...e(me).toRule(C, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), m(i, C.key, !0), ut();
        return;
      }
      m(u, C.key, !0), m(
        d,
        {
          ...e(me).toRule(C, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function et(C, ve, Re) {
    const dt = new Set(e(p)), Lt = !dt.has(C.key), cn = Re && e(h) !== null ? e(c).findIndex((ln) => ln.key === e(h)) : -1, [an, rn] = cn < 0 ? [ve, ve] : cn < ve ? [cn, ve] : [ve, cn];
    for (let ln = an; ln <= rn; ln++)
      Lt ? dt.add(e(c)[ln].key) : dt.delete(e(c)[ln].key);
    m(p, dt, !0), m(h, C.key, !0);
  }
  function wt() {
    m(p, /* @__PURE__ */ new Set(), !0), m(h, null);
  }
  function _t(C) {
    m(d, C, !0), m(
      u,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function lt(C = !1) {
    m(d, null), m(u, null), C && m(i, null), ut.now();
  }
  async function Tt() {
    m(
      y,
      !0
      // the distinct-content number now says so on its face
    ), Mi(L), await Mt(), ut.now();
  }
  async function Ie() {
    if (!e(d)) return;
    m(E, !0);
    const C = e(d).at === "end" ? void 0 : 0, ve = await je(() => Yt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      },
      C
    ));
    m(E, !1), ve && (m(d, null), m(u, null), await Tt());
  }
  async function gt() {
    const C = e(at);
    if (!C.length) {
      wt();
      return;
    }
    m(E, !0);
    for (const ve of C)
      if (!await je(() => Yt.addRule({
        column: ve.column,
        op: ve.op,
        value: ve.value,
        decision: "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      }))) break;
    m(E, !1), wt(), m(d, null), m(u, null), await Tt();
  }
  async function Dt(C) {
    if (!C || Hi(e(pt), C)) return;
    m(E, !0);
    const ve = await je(() => Yt.addRule({
      column: "dir_under",
      op: "=",
      value: C,
      decision: "exclude",
      note: `screen ${e(me).id} ${e(me).title}`
    }));
    m(E, !1), ve && await Tt();
  }
  const Pt = (C) => Dt(Ld(C.p ?? "")), St = (C) => Dt(C.key);
  async function ke(C) {
    m(E, !0), await je(() => Yt.deleteRule(C.id)), m(E, !1), await Tt();
  }
  async function Ce(C, ve) {
    m(E, !0), await je(() => Yt.moveRule(C.id, ve)), m(E, !1), await Tt();
  }
  async function Ve() {
    await je(async () => {
      m(Y, await Yt.facets(), !0);
    });
  }
  async function Pe(C, ve) {
    const Re = await je(() => Yt.override(C.s, ve));
    return Re ? (m(y, !0), ut(), Re.decision) : C.o ?? null;
  }
  let st = /* @__PURE__ */ J(null);
  const it = 15e3;
  let tt = !1;
  const bt = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Ht = gn && tw() && (bt || navigator.serviceWorker.controller) ? nw({
    onState: (C) => m(st, C, !0),
    onSaid: ht,
    views: Ft
  }) : null;
  function Ft() {
    const C = ql(e(re)), ve = (Re) => ({
      sort: Re,
      ...e(Y)?.mix?.sorts.includes(Re) && { mix: Lc(Cc(e(se), e(Y).mix.groups)) }
    });
    return [
      () => ri("/api/facets"),
      ...[
        { ...ve("newest"), ...C },
        { ...ve("oldest"), ...C },
        { ...ve("best"), ...C },
        ...e(re).on ? [ve("newest")] : []
      ].map((Re) => (dt) => ri("/api/photos", kn(Re, dt)))
    ];
  }
  function ht({ signedOut: C, released: ve, changed: Re }) {
    C ? location.replace("/login") : ve && performance.now() < it && !e(G) && !e(we) && !e(Le) && !e(ee) && !window.scrollY ? location.reload() : Re && (tt = !0, At());
  }
  async function At() {
    !tt || e(G) || (tt = !1, e(ee) && e(K)?.refresh(), e(Se)?.refresh(), m(Y, await Yt.facets().catch(() => null) ?? e(Y), !0));
  }
  zt(() => {
    e(G) || pn(At);
  });
  let qt = !1;
  zt(() => {
    qt || !Ht || !e(Y) || e(I).total === null || (qt = !0, Ht.start(bt).catch(() => {
    }));
  });
  async function Ut() {
    const C = !!Ht?.halt();
    await je(() => Yt.signOut(C)) === null && Ht?.resume();
  }
  const kn = (C, ve) => ({ limit: ve ? 1e3 : 200, ...C, ...ve || {} });
  async function _n(C) {
    if (e(o) !== "grid") return Yt.page(e(d), C);
    const ve = e(Fe), Re = await qe(Yt.photos(kn(e(Ze), C)));
    return e($).length && ve === e(Fe) && m($, P_(e($), Re.photos.map(ys)), !0), Re;
  }
  const Zn = (C) => C.m ?? [{ id: C.id, s: C.s, w: C.w, h: C.h }];
  function In(C, ve, Re, dt = !1) {
    if (e(o) === "grid") {
      if (e(Le) && !e(ee)) {
        if (dt && e(ye) !== null) {
          const Lt = e(K)?.itemsBetween(e(ye), Re) ?? [];
          m($, Dl(e($), Lt.map(ys), !Qt(C)), !0);
        } else
          m($, Xc(e($), ys(C)), !0);
        m(ye, Re, !0);
        return;
      }
      Jt(C, ve, Re);
      return;
    }
    je(() => Yt.revealOrigin(C.id));
  }
  function Jt(C, ve, Re) {
    m(
      G,
      {
        name: C.k ?? null,
        frames: Zn(C),
        cover: C.id,
        origin: ve && Gb(ve),
        prints: ve ? Xb(ve) : /* @__PURE__ */ new Map(),
        at: Re,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Qt = (C) => e($).some((ve) => ve.key === sl(C));
  function Sn(C, ve) {
    ce = {
      from: e($),
      adding: C === null || !Qt(C)
    }, ve !== null && m(ye, ve, !0);
  }
  function Ua(C) {
    m($, Dl(ce.from, C.map(ys), ce.adding), !0);
  }
  function un() {
    ce = null;
  }
  function en() {
    m($, [], !0), m(ye, null);
  }
  function tn() {
    const C = e($);
    en(), !(C.length < 2) && ct("Selection cleared", {
      undo: () => {
        m(Le, !0), m($, C, !0);
      }
    });
  }
  function na(C, ve) {
    m(Le, !0), m($, Xc(e($), ys(C)), !0), m(ye, ve, !0);
  }
  async function aa(C, ve = !1) {
    const Re = e(Fe), { from: dt, items: Lt } = await e(K)?.dayAround(C) ?? { from: C, items: [] };
    !Lt.length || Re !== e(Fe) || (m(Le, !0), m($, Dl(e($), Lt.map(ys), ve || !Lt.every(Qt)), !0), m(ye, dt, !0));
  }
  function bn(C, ve) {
    e(Le) ? aa(ve) : C && Et({ day: C }, ve);
  }
  const ca = /* @__PURE__ */ B(() => e(G) !== null && Ul(e(G).at, -1, e(de).count, e(de).exhausted) !== null), ar = /* @__PURE__ */ B(() => e(G) !== null && Ul(e(G).at, 1, e(de).count, e(de).exhausted) !== null), Gn = 120;
  let Be = !1, wa = 0;
  async function jr(C, ve = !1) {
    const Re = performance.now();
    if (!e(G) || Be || ve && Re - wa < Gn) return;
    const dt = Ul(e(G).at, C, e(de).count, e(de).exhausted);
    if (dt !== null) {
      wa = Re, Be = !0;
      try {
        const Lt = await e(Se)?.walkTo(dt);
        if (!Lt || !e(G)) return;
        Jt(Lt.item, Lt.tile, dt), e(G).still = !0;
      } finally {
        Be = !1;
      }
    }
  }
  zt(() => {
    const C = e(G)?.at;
    if (C === void 0 || gn && !e(G).still) return;
    const ve = setTimeout(
      () => {
        for (const Re of [C + 1, C - 1]) {
          const dt = Re >= 0 && Re < e(de).count ? e(Se)?.tileAt(Re)?.item : null;
          dt && !(gn && dt.m) && (new Image().src = Qo(dt.s));
        }
      },
      200
    );
    return () => clearTimeout(ve);
  });
  async function Fr() {
    const C = e(G)?.at ?? null;
    m(G, null), await Nr(), C !== null && e(Se)?.focusTile(C);
  }
  function kr(C) {
    je(() => Yt.revealPhoto(C.id));
  }
  let ua = /* @__PURE__ */ J(!1);
  const Br = (C) => Sr(() => Yt.fixStack(C));
  async function Sr(C) {
    if (e(ua)) return !1;
    m(ua, !0);
    try {
      return await je(async () => (await C(), !0)) ? (e(
        ee
        // hidden, so it waits until it is shown
      ) && e(K)?.refresh(), await e(Se)?.refresh(), !0) : !1;
    } finally {
      m(ua, !1);
    }
  }
  async function rr(C, ve) {
    const { frames: Re, cover: dt, taken: Lt } = e(G), cn = C === "cover" ? xw(Re, ve) : C === "remove" ? kw(ve) : Sw(Re, Lt);
    if (!await Br(cn)) return;
    ct(C === "reset" && Re.length === 1 ? "Put back in its stack" : Hr[C]);
    const an = C === "remove" ? Re.filter((ln) => ln.id !== ve.id) : Re, rn = C === "cover" ? ve : an.find((ln) => ln.id === dt) ?? an[0];
    await ms(rn) && (e(G).taken = C === "remove" ? [...Lt, ve.s] : C === "reset" ? [] : Lt);
  }
  async function ms(C) {
    if (!e(G)) return !1;
    const ve = C ? await e(Se)?.indexOf(C.id) ?? -1 : -1;
    if (!e(G)) return !1;
    if (ve < 0)
      return m(G, null), !1;
    const { item: Re, tile: dt } = e(Se).tileAt(ve);
    return Jt(Re, dt, ve), e(G).still = !0, !0;
  }
  const Hr = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, qr = "out", sr = /* @__PURE__ */ B(() => e(j).kind?.includes(qr) ?? !1);
  async function Ur(C, ve) {
    if (!await Sr(() => Yt.takeOut(C, ve))) return !1;
    ct(`${ft(C.length)} ${C.length === 1 ? "photo" : "photos"} ${ve ? "taken out" : "put back"}`, { undo: () => Ur(C, !ve) }), await Q();
    const Re = e(Y)?.dimensions.find((dt) => dt.name === "kind")?.options ?? [];
    return e(sr) && !Re.some((dt) => dt.value === qr) && xe("kind", []), !0;
  }
  async function Ks() {
    await Ur(e($).flatMap((C) => C.shas), !e(sr)) && en();
  }
  async function Wr(C) {
    const { frames: ve, cover: Re } = e(G);
    if (!await Ur([C.s], !e(sr))) return;
    const dt = ve.filter((Lt) => Lt.id !== C.id);
    await ms(dt.find((Lt) => Lt.id === Re) ?? dt[0]);
  }
  let Wa = /* @__PURE__ */ J([]), Sa = !1;
  const Yr = /* @__PURE__ */ B(() => Dy(e($).length ? e(Wa) : [], e(j)));
  zt(() => {
    e($), (!gn || ls) && pn(da);
  });
  async function da() {
    if (Sa) return;
    Sa = !0;
    let C = null;
    try {
      for (; C !== e($); )
        C = e($), m(Wa, C.length ? (await Yt.whoIn(C.flatMap((ve) => ve.shas))).people : []);
    } catch {
      m(Wa, []);
    } finally {
      Sa = !1;
    }
  }
  async function Mr({ id: C, name: ve }) {
    const Re = e($).flatMap((an) => an.shas);
    let dt;
    if (!await Sr(async () => dt = await Yt.notIn(C, Re))) return;
    en(), ct(`${ve} taken off ${ft(dt.photos)} ${dt.photos === 1 ? "photo" : "photos"}`, { undo: () => Kr(C, ve, Re, dt) }), await Q();
    const Lt = e(Y)?.dimensions.find((an) => an.name === "person")?.options ?? [], cn = jy(e(j), Lt.map((an) => an.value));
    cn && xe("person", cn);
  }
  async function Kr(C, ve, Re, dt) {
    await Sr(() => Yt.undoNotIn(dt.undo)) && (ct(`${ve} put back`), await je(async () => {
      let Lt = !1;
      for (; ; ) {
        const { people: cn, matching: an } = await Yt.whoIn(Re);
        if (!an || cn.find((rn) => rn.id === C)?.photos >= dt.photos) break;
        Lt = !0, await new Promise((rn) => setTimeout(rn, 1e3));
      }
      Lt && await e(Se)?.refresh();
    }), await Q());
  }
  async function Gr() {
    const [C] = e($)[0].ids, { photos: ve } = e(Qe);
    if (!await Br(yw(e($)))) return;
    en(), ct(`Stacked ${ft(ve)} photos`);
    const Re = await e(K)?.indexOf(C) ?? -1;
    Re >= 0 && e(K).flash(Re);
  }
  function nn(C, ve, Re, dt, Lt) {
    m(we, { item: C, tile: ve, at: Re, x: dt, y: Lt }, !0);
  }
  function Na() {
    const C = e(we)?.at ?? null;
    m(we, null), C !== null && e(Se)?.focusTile(C);
  }
  function Qn({ item: C, tile: ve, at: Re }) {
    return [
      {
        label: C.m?.length > 1 ? "Open stack" : "Open",
        run: () => Jt(C, ve, Re)
      },
      ...e(ee) ? [] : [
        {
          label: "Same day",
          run: () => Et({ photo: C.id }, Re)
        }
      ],
      ...gn ? [] : [{ label: "Show in folder", run: () => kr(C) }],
      ...e(ee) ? [] : [
        {
          label: Qt(C) ? "Deselect" : "Select",
          run: () => na(C, Re)
        }
      ],
      ...e(Le) && !e(ee) && e(H) && e(Z) !== "off" ? [{ label: "Select whole day", run: () => aa(Re, !0) }] : []
    ];
  }
  const Ya = (C) => Yt.day({ photo: C, ...e(Ee) }).catch(() => null), ne = (C) => location.pathname + (C ? `?day=${C}` : "");
  async function ze(C, ve) {
    const Re = await je(() => Yt.day({ ...C, ...e(Ee) }), ve);
    return Re && !Re.day && ct("That photo has no date, so it is not in any day"), Re?.day ? Re : null;
  }
  let Ue = null;
  async function Et(C, ve) {
    const Re = await ze(C, () => Et(C, ve));
    if (!Re || e(ee)) return;
    const dt = C.photo ?? null;
    m(G, null), Ue = ve, e(
      K
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: dt, entered: !0 }, "", ne(Re.day)), m(ee, { ...Re, photo: dt }, !0);
  }
  async function jt(C) {
    const ve = await ze({ day: C }, () => jt(C));
    !ve || !e(ee) || (history.replaceState({ ...history.state, photo: null }, "", ne(ve.day)), m(ee, { ...ve, photo: null }, !0));
  }
  function Xt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ne(null)), dn();
  }
  async function dn() {
    m(G, null), m(we, null), e(ee) && (m(ee, null), await Nr(), Ue !== null && e(K)?.flash(Ue), Ue = null);
  }
  async function Dn() {
    const C = new URLSearchParams(location.search).get("day"), ve = C ? await ze({ day: C }, Dn) : null;
    if (!ve) {
      dn();
      return;
    }
    m(G, null), m(we, null), m(ee, { ...ve, photo: history.state?.photo ?? null }, !0);
  }
  wn(Dn), zt(() => {
    const C = e(ee)?.photo, ve = e(X);
    !C || !ve || pn(async () => {
      const Re = await ve.indexOf(C);
      Re < 0 || e(ee)?.photo !== C || (await ve.walkTo(Re), ve.flash(Re));
    });
  });
  const or = (C) => qe(Yt.photos({ limit: 500, ...e(rt), ...C || {} }));
  async function Xr() {
    const { photos: C } = e(Qe);
    try {
      await navigator.clipboard.writeText(L_(
        {
          stacking: e(re),
          sort: e(W),
          filters: e(j)
        },
        e($)
      )), ct(`Copied the ${C === 1 ? "id" : "ids"} of ${ft(C)} ${C === 1 ? "photo" : "photos"}`);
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
  function fa(C) {
    C.key !== "Escape" || e(o) !== "grid" || e(G) || e(we) || document.querySelector(".popover") || (e(ee) ? Xt() : e($).length ? tn() : m(Le, !1));
  }
  zt(() => {
    document.title = e(ee) ? `${mr(e(ee).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var vn = i2();
  Ot("popstate", mn, Dn), Ot("keydown", mn, fa, !0);
  var xn = Ke(vn);
  {
    var jn = (C) => {
      var ve = Hy(), Re = f(ve);
      {
        var dt = (an) => {
          var rn = Fy();
          _(an, rn);
        }, Lt = (an) => {
          var rn = By(), ln = Ke(rn), $n = f(ln), hn = v(ln, 2);
          D(() => N($n, e(fe).text)), V("click", hn, Ae), _(an, rn);
        };
        q(Re, (an) => {
          e(fe).soon ? an(dt) : an(Lt, -1);
        });
      }
      var cn = v(Re, 2);
      V("click", cn, Ut), _(C, ve);
    }, lr = (C) => {
      var ve = ea(), Re = Ke(ve);
      {
        let dt = /* @__PURE__ */ B(() => e(H) ? e(Z) : null), Lt = /* @__PURE__ */ B(() => !gn && e(re).on && e($).length > 1 ? Gr : null), cn = /* @__PURE__ */ B(() => ls ? Ks : null), an = /* @__PURE__ */ B(() => gn ? Ut : null), rn = /* @__PURE__ */ B(() => ls ? () => location.assign("/people") : null);
        Kv(Re, () => e(s), (ln, $n) => {
          $n(ln, {
            get facets() {
              return e(Y);
            },
            get filters() {
              return e(j);
            },
            get sort() {
              return e(W);
            },
            get dates() {
              return e(dt);
            },
            get stacking() {
              return e(re);
            },
            get total() {
              return e(de).total;
            },
            get tiles() {
              return e(de).tiles;
            },
            get stacked() {
              return e(de).stacked;
            },
            get loading() {
              return e(de).loading;
            },
            get day() {
              return e(ee);
            },
            onday: jt,
            onleaveday: Xt,
            get selecting() {
              return e(Le);
            },
            get selectedTally() {
              return e(Qe);
            },
            onfilter: xe,
            onsort: (hn) => m(W, hn, !0),
            get mixes() {
              return e(ie);
            },
            get mix() {
              return e(se);
            },
            onmix: (hn) => m(se, z1(hn), !0),
            ondates: (hn) => m(Z, Og(hn), !0),
            onstack: (hn) => m(re, wu(hn), !0),
            get size() {
              return e(pe);
            },
            onzoom: (hn) => m(pe, wm(hn), !0),
            onclear: () => m(j, {}, !0),
            onselecting: (hn) => {
              m(Le, hn, !0), hn || tn();
            },
            oncopy: Xr,
            get onstackthese() {
              return e(Lt);
            },
            get ontakeout() {
              return e(cn);
            },
            get seeingOut() {
              return e(sr);
            },
            get who() {
              return e(Yr);
            },
            onnot: Mr,
            get fixing() {
              return e(ua);
            },
            ondeselect: tn,
            ontriage: () => m(o, "triage"),
            get onsignout() {
              return e(an);
            },
            get onpeople() {
              return e(rn);
            },
            get keeping() {
              return e(st);
            },
            onkeep: (hn) => Ht.keep(hn),
            onlookkeep: () => Ht.look()
          });
        });
      }
      _(C, ve);
    };
    q(xn, (C) => {
      e(fe) ? C(jn) : e(o) === "grid" && C(lr, 1);
    });
  }
  var Vr = v(xn, 2);
  {
    var Gs = (C) => {
      Iy(C, {});
    };
    q(Vr, (C) => {
      a && C(Gs);
    });
  }
  var Er = v(Vr, 2);
  let Ma;
  var x = f(Er);
  {
    var A = (C) => {
      var ve = Jy(), Re = f(ve), dt = v(Re, 4);
      kt(dt, 21, () => Pc, ja, (Mn, Bn, Ga) => {
        var yn = qy();
        let va;
        var Ia = f(yn), ir = f(Ia), Hn = v(Ia, 1, !0);
        D(() => {
          va = Ge(yn, 1, "nav svelte-1n46o8q", null, va, { on: Ga === e(l) }), he(yn, "aria-current", Ga === e(l) ? "page" : void 0), N(ir, e(Bn).id), N(Hn, e(Bn).title);
        }), V("click", yn, () => m(l, Ga, !0)), _(Mn, yn);
      });
      var Lt = v(dt, 2);
      {
        var cn = (Mn) => {
          var Bn = Uy(), Ga = f(Bn);
          D(() => N(Ga, e(me).picker)), _(Mn, Bn);
        };
        q(Lt, (Mn) => {
          e(me).picker && Mn(cn);
        });
      }
      var an = v(Lt, 2);
      {
        var rn = (Mn) => {
          var Bn = Vy(), Ga = Ke(Bn);
          {
            var yn = (Hn) => {
              var ra = Gy(), sa = f(ra);
              {
                var Da = (Va) => {
                  var Ja = Wy(), oa = Ke(Ja), Za = /* @__PURE__ */ B(() => lt.bind(null, !0)), Js = v(oa, 2), Zs = f(Js);
                  D(() => N(Zs, `in ${e(i) ?? ""}`)), V("click", oa, function(...Qs) {
                    e(Za)?.apply(this, Qs);
                  }), _(Va, Ja);
                }, Xa = (Va) => {
                  var Ja = Ky(), oa = Ke(Ja), Za = f(oa), Js = v(oa, 2);
                  {
                    var Zs = (Qs) => {
                      var wf = Yy();
                      _(Qs, wf);
                    };
                    q(Js, (Qs) => {
                      e(c)[0]?.scope === "whole inventory" && Qs(Zs);
                    });
                  }
                  D(() => N(Za, e(me).relive)), V("click", oa, () => Mt(!0)), _(Va, Ja);
                };
                q(sa, (Va) => {
                  e(me).drill && e(i) ? Va(Da) : Va(Xa, -1);
                });
              }
              _(Hn, ra);
            };
            q(Ga, (Hn) => {
              (e(me).drill && e(i) || e(me).relive) && Hn(yn);
            });
          }
          var va = v(Ga, 2);
          {
            var Ia = (Hn) => {
              var ra = Xy();
              _(Hn, ra);
            };
            q(va, (Hn) => {
              e(z) && Hn(Ia);
            });
          }
          var ir = v(va, 2);
          {
            let Hn = /* @__PURE__ */ B(() => e(w)?.rules ?? []);
            dy(ir, {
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
                return e(p);
              },
              get rules() {
                return e(Hn);
              },
              get picked() {
                return e(u);
              },
              onpick: He,
              oncheck: et
            });
          }
          _(Mn, Bn);
        };
        q(an, (Mn) => {
          e(Je) && Mn(rn);
        });
      }
      var ln = v(an, 2);
      {
        var $n = (Mn) => {
          Ty(Mn, {
            get root() {
              return Bs;
            },
            get version() {
              return e(L);
            },
            get excludedDirs() {
              return e(pt);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(E);
            },
            onload: (Bn) => je(() => Yt.tree(Bn)),
            onpick: He,
            onexclude: St
          });
        };
        q(ln, (Mn) => {
          e(me).tree && Mn($n);
        });
      }
      var hn = v(ln, 2);
      {
        let Mn = /* @__PURE__ */ B(() => e(w)?.rules ?? []), Bn = /* @__PURE__ */ B(() => e(w)?.unmatched ?? null);
        R_(hn, {
          get rules() {
            return e(Mn);
          },
          get unmatched() {
            return e(Bn);
          },
          get busy() {
            return e(E);
          },
          ondelete: ke,
          onmove: Ce
        });
      }
      var Ka = v(hn, 2);
      b_(Ka, { oncomplete: Ve }), V("click", Re, () => m(o, "grid")), _(C, ve);
    };
    q(x, (C) => {
      e(o) === "triage" && C(A);
    });
  }
  var F = v(x, 2), U = f(F);
  {
    var oe = (C) => {
      var ve = n2(), Re = Ke(ve), dt = f(Re), Lt = v(Re, 2), cn = f(Lt), an = v(Lt, 2);
      v1(an, {
        get counts() {
          return e(w);
        },
        get files() {
          return e(b);
        },
        get filesAt() {
          return e(g);
        },
        get stale() {
          return e(y);
        },
        get busy() {
          return e(k);
        },
        onfiles: mt
      });
      var rn = v(an, 2);
      {
        var ln = (yn) => {
          c_(yn, {});
        };
        q(rn, (yn) => {
          e(me).name === "dimensions" && yn(ln);
        });
      }
      var $n = v(rn, 2);
      {
        var hn = (yn) => {
          var va = Zy(), Ia = f(va), ir = f(Ia), Hn = v(Ia, 2), ra = f(Hn);
          {
            var sa = (oa) => {
              var Za = fn("Already excluded.");
              _(oa, Za);
            }, Da = (oa) => {
              var Za = fn();
              D(
                (Js, Zs) => N(Za, `Saves ${Js ?? ""} exclude ${e(at).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Zs ?? ""}`),
                [
                  () => ft(e(at).length),
                  () => e(at).length < e(p).size ? ` ${ft(e(p).size - e(at).length)} already excluded.` : ""
                ]
              ), _(oa, Za);
            };
            q(ra, (oa) => {
              e(at).length ? oa(Da, -1) : oa(sa);
            });
          }
          var Xa = v(Hn, 2), Va = f(Xa), Ja = v(Xa, 2);
          D(
            (oa, Za) => {
              N(ir, `${oa ?? ""} ticked`), Xa.disabled = e(E) || !e(at).length, N(Va, Za), Ja.disabled = e(E);
            },
            [
              () => ft(e(p).size),
              () => e(E) ? "Saving…" : `Exclude ${ft(e(at).length)}`
            ]
          ), V("click", Xa, gt), V("click", Ja, wt), _(yn, va);
        };
        q($n, (yn) => {
          e(p).size && yn(hn);
        });
      }
      var Ka = v($n, 2);
      {
        let yn = /* @__PURE__ */ B(() => e(S) === e(d) ? e(w) : null);
        S_(Ka, {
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
            return e(yn);
          },
          get busy() {
            return e(k);
          },
          onedit: _t,
          onconfirm: Ie,
          onclear: lt
        });
      }
      var Mn = v(Ka, 2);
      {
        var Bn = (yn) => {
          var va = Qy(), Ia = f(va), ir = f(Ia);
          {
            var Hn = (sa) => {
              var Da = fn("No kept files match.");
              _(sa, Da);
            }, ra = (sa) => {
              var Da = fn();
              D((Xa) => N(Da, `${Xa ?? ""} files${e(I).loading ? " · loading…" : ""}`), [() => ft(e(I).total ?? e(I).count)]), _(sa, Da);
            };
            q(ir, (sa) => {
              e(I).exhausted && !e(I).count ? sa(Hn) : sa(ra, -1);
            });
          }
          _(yn, va);
        }, Ga = (yn) => {
          var va = t2(), Ia = f(va);
          {
            var ir = (ra) => {
              var sa = $y();
              _(ra, sa);
            }, Hn = (ra) => {
              var sa = e2(), Da = Ke(sa), Xa = f(Da), Va = v(Da, 2), Ja = f(Va);
              D(() => {
                N(Xa, `${e(me).prompt ?? ""} on the left`), N(Ja, `Its files appear here${e(me).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), _(ra, sa);
            };
            q(Ia, (ra) => {
              e(me).sheet === !1 ? ra(ir) : ra(Hn, -1);
            });
          }
          _(yn, va);
        };
        q(Mn, (yn) => {
          e(We) ? yn(Bn) : yn(Ga, -1);
        });
      }
      D(() => {
        N(dt, e(me).title), N(cn, e(me).blurb);
      }), _(C, ve);
    };
    q(U, (C) => {
      e(o) === "triage" && C(oe);
    });
  }
  var _e = v(U, 2);
  {
    var Me = (C) => {
      var ve = ea(), Re = Ke(ve);
      po(Re, () => e(o), (dt) => {
        {
          let Lt = /* @__PURE__ */ B(() => e(o) === "grid" ? e(ge) : ""), cn = /* @__PURE__ */ B(() => e(o) === "grid" ? null : e(w)?.page_paths ?? null), an = /* @__PURE__ */ B(() => e(o) === "triage"), rn = /* @__PURE__ */ B(() => e(o) === "grid" && e(Le)), ln = /* @__PURE__ */ B(() => e(o) === "grid" ? e(yt) : "plain"), $n = /* @__PURE__ */ B(() => e(o) === "grid" ? e(pe) : void 0), hn = /* @__PURE__ */ B(() => !e(ee)), Ka = /* @__PURE__ */ B(() => e(o) === "grid" && e(H) ? e(W) : null), Mn = /* @__PURE__ */ B(() => e(o) === "grid" ? nn : null);
          Kn(
            pu(dt, {
              get key() {
                return e(Te);
              },
              get grouped() {
                return e(Lt);
              },
              fetchPage: _n,
              get total() {
                return e(cn);
              },
              get triage() {
                return e(an);
              },
              get excludedDirs() {
                return e(pt);
              },
              get selecting() {
                return e(rn);
              },
              get selectedKeys() {
                return e(De);
              },
              get look() {
                return e(ln);
              },
              get tall() {
                return e($n);
              },
              get active() {
                return e(hn);
              },
              get dated() {
                return e(Ka);
              },
              get dates() {
                return e(Z);
              },
              onDay: bn,
              get onMenu() {
                return e(Mn);
              },
              onActivate: In,
              onOverride: Pe,
              onExcludeFolder: Pt,
              onSweepStart: Sn,
              onSweepMove: Ua,
              onSweepEnd: un,
              onState: (Bn) => m(I, { ...e(I), ...Ne(Bn) }, !0)
            }),
            (Bn) => m(K, Bn, !0),
            () => e(K)
          );
        }
      }), _(C, ve);
    };
    q(_e, (C) => {
      (e(We) || e(o) === "grid") && C(Me);
    });
  }
  var Ye = v(_e, 2);
  {
    var ot = (C) => {
      var ve = l2(), Re = f(ve);
      {
        var dt = (rn) => {
          var ln = a2(), $n = v(Ke(ln), 2);
          V("click", $n, Xt), _(rn, ln);
        }, Lt = (rn) => {
          var ln = r2(), $n = v(Ke(ln), 2);
          V("click", $n, () => m(j, {}, !0)), _(rn, ln);
        }, cn = /* @__PURE__ */ B(() => Object.values(e(j)).some((rn) => rn.length)), an = (rn) => {
          var ln = o2(), $n = v(Ke(ln), 2);
          {
            var hn = (Ka) => {
              var Mn = s2();
              V("click", Mn, () => location.assign("/add")), _(Ka, Mn);
            };
            q($n, (Ka) => {
              gn || Ka(hn);
            });
          }
          _(rn, ln);
        };
        q(Re, (rn) => {
          e(ee) ? rn(dt) : e(cn) ? rn(Lt, 1) : rn(an, -1);
        });
      }
      _(C, ve);
    };
    q(Ye, (C) => {
      e(o) === "grid" && e(de).total === 0 && !e(de).loading && C(ot);
    });
  }
  var nt = v(Ye, 2);
  {
    var Ct = (C) => {
      {
        let ve = /* @__PURE__ */ B(() => JSON.stringify(e(Xe)));
        Kn(
          pu(C, {
            get key() {
              return e(ve);
            },
            get grouped() {
              return e(ge);
            },
            fetchPage: or,
            get look() {
              return e(yt);
            },
            get tall() {
              return e(pe);
            },
            onMenu: nn,
            onActivate: In,
            onState: (Re) => m(ue, { ...e(ue), ...Ne(Re) }, !0)
          }),
          (Re) => m(X, Re, !0),
          () => e(X)
        );
      }
    };
    q(nt, (C) => {
      e(ee) && C(Ct);
    });
  }
  var sn = v(Er, 2);
  {
    var _a = (C) => {
      {
        let ve = /* @__PURE__ */ B(() => gn ? null : e(G).name), Re = /* @__PURE__ */ B(() => e(ee) ? null : (cn) => Et({ photo: cn }, e(G).at)), dt = /* @__PURE__ */ B(() => gn ? null : kr), Lt = /* @__PURE__ */ B(() => ls ? Wr : null);
        r_(C, {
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
            return e(ve);
          },
          get still() {
            return e(G).still;
          },
          get fixing() {
            return e(ua);
          },
          onfix: rr,
          caption: Ya,
          get onsameday() {
            return e(Re);
          },
          get back() {
            return e(ca);
          },
          get forward() {
            return e(ar);
          },
          onstep: jr,
          get onreveal() {
            return e(dt);
          },
          get ontakeout() {
            return e(Lt);
          },
          get seeingOut() {
            return e(sr);
          },
          onclose: Fr
        });
      }
    };
    q(sn, (C) => {
      e(G) && C(_a);
    });
  }
  var ba = v(sn, 2);
  {
    var on = (C) => {
      {
        let ve = /* @__PURE__ */ B(() => Qn(e(we)));
        Fi(C, {
          get x() {
            return e(we).x;
          },
          get y() {
            return e(we).y;
          },
          get items() {
            return e(ve);
          },
          onclose: Na
        });
      }
    };
    q(ba, (C) => {
      e(we) && C(on);
    });
  }
  var Fn = v(ba, 2);
  let Xs;
  var Vs = f(Fn);
  {
    var gf = (C) => {
      {
        let ve = /* @__PURE__ */ B(() => e(T)?.text), Re = /* @__PURE__ */ B(() => e(T)?.retries.size ? { label: "Try again", run: te } : null);
        _u(C, {
          error: !0,
          get text() {
            return e(ve);
          },
          get action() {
            return e(Re);
          },
          onclose: () => m(T, null)
        });
      }
    };
    q(Vs, (C) => {
      e(T) && C(gf);
    });
  }
  var pf = v(Vs, 2);
  {
    var mf = (C) => {
      var ve = ea(), Re = Ke(ve);
      po(Re, () => e(O), (dt) => {
        {
          let Lt = /* @__PURE__ */ B(() => e(O)?.text), cn = /* @__PURE__ */ B(() => e(O)?.undo ? { label: "Undo", run: e(O).undo } : null);
          _u(dt, {
            get text() {
              return e(Lt);
            },
            get action() {
              return e(cn);
            },
            onclose: () => m(O, null)
          });
        }
      }), _(C, ve);
    };
    q(pf, (C) => {
      e(O) && C(mf);
    });
  }
  D(() => {
    Ma = Ge(Er, 1, "shell", null, Ma, { bare: e(o) === "grid" }), Xs = Ge(Fn, 1, "status", null, Xs, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(G) || e(Le) && !e(ee))
    });
  }), _(n, vn), It();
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
function u2(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function yu({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function d2(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const f2 = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, xu = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var v2 = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), h2 = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), g2 = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), p2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), m2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), w2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), _2 = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), b2 = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), y2 = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), x2 = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), k2 = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), S2 = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), M2 = /* @__PURE__ */ M("<button><!> <!></button>"), E2 = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), T2 = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), A2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), R2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), P2 = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), z2 = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), O2 = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function C2(n, t) {
  Nt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ J((() => {
    const ge = new URLSearchParams(location.search).get("list");
    return Io.find((be) => be.list === ge) ?? Io[0];
  })()), o = /* @__PURE__ */ J([]), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), c = /* @__PURE__ */ J(!1), u = /* @__PURE__ */ J(""), d = null, p = /* @__PURE__ */ J(null), h = 0, w = /* @__PURE__ */ J(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), S = 0, b = /* @__PURE__ */ J(!1), g = /* @__PURE__ */ J(!1), y = /* @__PURE__ */ J([]), k = /* @__PURE__ */ J(""), E = /* @__PURE__ */ J(
    null
    // `{x, y, s}`
  );
  const z = /* @__PURE__ */ B(() => e(g) || e(s).list === "rules");
  async function I(ge = !1) {
    if (ge && (e(c) || !e(l))) return;
    const be = ge ? h : ++h;
    m(c, !0), m(u, "");
    try {
      const Te = await Yt.out({ list: e(s).list, ...ge ? e(l) : {} });
      if (be !== h) return;
      m(o, ge ? [...e(o), ...Te.photos] : Te.photos), m(l, Te.next), Te.counts && m(i, Te.counts);
    } catch (Te) {
      be === h && m(u, Te.message, !0);
    } finally {
      be === h && m(c, !1);
    }
  }
  function T(ge) {
    history.replaceState(null, "", ge === Io[0] ? "/out" : `/out?list=${ge.list}`), m(s, ge), m(o, []), m(l, null), d = null, m(y, []), j(), scrollTo(0, 0), I();
  }
  async function R(ge, be) {
    j();
    const Te = ge.shiftKey ? d : null;
    if (e(z)) {
      m(y, u2(e(y), bu(e(o), be, Te))), d = be;
      return;
    }
    const Fe = Te === null ? !e(o)[be].hidden : e(o)[Te].hidden, at = bu(e(o), be, Te);
    d = be;
    try {
      const pt = await Yt.hide(at, Fe);
      m(o, d2(e(o), pt.photos, pt.hidden)), m(i, { ...e(i), marked: pt.marked }), m(u, "");
    } catch (pt) {
      m(u, pt.message, !0);
    }
  }
  async function O(ge) {
    try {
      await navigator.clipboard.writeText(ge.join(`
`)), m(k, ge.length === 1 ? "ID copied" : `${ft(ge.length)} IDs copied`, !0), setTimeout(() => m(k, ""), 2e3);
    } catch (be) {
      m(u, be.message, !0);
    }
  }
  function L(ge) {
    m(g, ge, !0), m(y, []), d = null;
  }
  function P() {
    m(b, !1), j();
  }
  function Y(ge, be) {
    if (ge.pointerType !== "mouse" || be.hidden && !e(b) || !be.th) return;
    const Te = ge.currentTarget.getBoundingClientRect();
    clearTimeout(S), S = setTimeout(
      () => {
        const Fe = Te.right + 540 < document.documentElement.clientWidth;
        m(w, {
          src: yu(be, { large: !0, show: e(b) }),
          x: Fe ? Te.right + 10 : Math.max(10, Te.left - 530),
          y: Math.max(10, Math.min(Te.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function j() {
    clearTimeout(S), m(w, null);
  }
  wn(() => (document.title = "Triaged out", I(), j)), zt(() => {
    if (e(o), !e(p) || !e(l)) return;
    const ge = new IntersectionObserver(([be]) => be.isIntersecting && I(!0), { rootMargin: "1200px" });
    return ge.observe(e(p)), () => ge.disconnect();
  });
  var W = O2();
  Ot("scroll", mn, j), Ot("blur", mn, P), Ot("visibilitychange", Zu, () => document.hidden && P());
  var H = Ke(W);
  Eo(H, { title: "Triaged out" });
  var se = v(H, 2), ie = f(se), Z = f(ie);
  kt(Z, 17, () => Io, (ge) => ge.list, (ge, be) => {
    var Te = h2(), Fe = f(Te), at = v(Fe);
    {
      var pt = (Rt) => {
        var le = v2(), te = f(le);
        D((Ae) => N(te, Ae), [() => ft(e(i)[e(be).list])]), _(Rt, le);
      };
      q(at, (Rt) => {
        e(i) && Rt(pt);
      });
    }
    D(() => {
      he(Te, "aria-pressed", e(be) === e(s)), N(Fe, e(be).title);
    }), V("click", Te, () => T(e(be))), _(ge, Te);
  });
  var re = v(Z, 2), pe = f(re);
  {
    var G = (ge) => {
      var be = g2();
      D(() => he(be, "aria-pressed", e(g))), V("click", be, () => L(!e(g))), _(ge, be);
    };
    q(pe, (ge) => {
      e(s).list !== "rules" && ge(G);
    });
  }
  var K = v(pe, 2), ee = f(K), X = v(ie, 2), ue = f(X), Se = v(ue);
  {
    var de = (ge) => {
      var be = fn();
      D((Te) => N(be, `Another ${Te ?? ""} have no preview to show.`), [() => ft(e(i).no_preview)]), _(ge, be);
    };
    q(Se, (ge) => {
      e(s).list === "rules" && e(i)?.no_preview && ge(de);
    });
  }
  var fe = v(X, 2);
  {
    var we = (ge) => {
      var be = p2();
      _(ge, be);
    }, Le = (ge) => {
      var be = m2();
      _(ge, be);
    };
    q(fe, (ge) => {
      e(z) ? ge(we) : e(s).list === "picked" && ge(Le, 1);
    });
  }
  var $ = v(fe, 2);
  {
    var ye = (ge) => {
      var be = w2();
      _(ge, be);
    };
    q($, (ge) => {
      e(b) && ge(ye);
    });
  }
  var ce = v($, 2);
  {
    var me = (ge) => {
      var be = _2(), Te = f(be);
      D(() => N(Te, `That did not work: ${e(u) ?? ""}`)), _(ge, be);
    };
    q(ce, (ge) => {
      e(u) && ge(me);
    });
  }
  var Je = v(ce, 2);
  kt(Je, 23, () => e(o), (ge) => ge.s, (ge, be, Te) => {
    var Fe = M2();
    let at, pt;
    var Rt = f(Fe);
    {
      var le = (qe) => {
        var Ne = b2(), ut = v(f(Ne), 2);
        {
          var mt = (Mt) => {
            var vt = fn("Hidden from Claude");
            _(Mt, vt);
          };
          q(ut, (Mt) => {
            e(s).list !== "rules" && Mt(mt);
          });
        }
        _(qe, Ne);
      }, te = (qe) => {
        var Ne = x2(), ut = Ke(Ne), mt = v(ut, 2);
        {
          var Mt = (vt) => {
            var Q = y2();
            _(vt, Q);
          };
          q(mt, (vt) => {
            e(be).hidden && e(s).list !== "rules" && vt(Mt);
          });
        }
        D((vt) => he(ut, "src", vt), [() => yu(e(be), { show: e(b) })]), _(qe, Ne);
      }, Ae = (qe) => {
        var Ne = k2(), ut = f(Ne);
        D(() => N(ut, e(be).name ?? "No preview")), _(qe, Ne);
      };
      q(Rt, (qe) => {
        e(be).hidden && !e(b) ? qe(le) : e(be).th ? qe(te, 1) : qe(Ae, -1);
      });
    }
    var je = v(Rt, 2);
    {
      var ct = (qe) => {
        var Ne = S2(), ut = f(Ne);
        D((mt) => N(ut, mt), [() => xu(e(be))]), _(qe, Ne);
      }, xt = /* @__PURE__ */ B(() => xu(e(be)));
      q(je, (qe) => {
        e(xt) && qe(ct);
      });
    }
    D(
      (qe, Ne, ut) => {
        at = Ge(Fe, 1, "photo svelte-g686va", null, at, qe), he(Fe, "aria-pressed", Ne), he(Fe, "aria-label", `${e(be).name ?? "Unnamed" ?? ""}${e(be).hidden ? ", hidden from Claude" : ""}`), he(Fe, "title", e(be).name), pt = Vt(Fe, "", pt, ut);
      },
      [
        () => ({
          hidden: e(be).hidden,
          selected: e(y).includes(e(be).s)
        }),
        () => e(z) ? e(y).includes(e(be).s) : e(be).hidden,
        () => ({
          "--shape": f2(e(be)),
          "background-image": e(be).hidden && !e(b) && e(be).th ? `url(${Bi(e(be).th)})` : null
        })
      ]
    ), V("click", Fe, (qe) => R(qe, e(Te))), Ot("pointerenter", Fe, (qe) => Y(qe, e(be))), Ot("pointerleave", Fe, j), V("contextmenu", Fe, (qe) => {
      qe.preventDefault(), j(), m(E, { x: qe.clientX, y: qe.clientY, s: e(be).s });
    }), _(ge, Fe);
  });
  var $e = v(Je, 2);
  {
    var We = (ge) => {
      var be = E2();
      _(ge, be);
    }, Oe = (ge) => {
      var be = T2(), Te = f(be);
      D(() => N(Te, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), _(ge, be);
    };
    q($e, (ge) => {
      e(c) ? ge(We) : !e(o).length && !e(u) && ge(Oe, 1);
    });
  }
  var Ze = v($e, 2);
  Kn(Ze, (ge) => m(p, ge), () => e(p));
  var Ee = v(se, 2);
  {
    var Xe = (ge) => {
      var be = ea(), Te = Ke(be);
      po(Te, () => e(E), (Fe) => {
        {
          let at = /* @__PURE__ */ B(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((pt) => () => O([pt]))(e(E).s)
            }
          ]);
          Fi(Fe, {
            get x() {
              return e(E).x;
            },
            get y() {
              return e(E).y;
            },
            get items() {
              return e(at);
            },
            onclose: () => m(E, null)
          });
        }
      }), _(ge, be);
    };
    q(Ee, (ge) => {
      e(E) && ge(Xe);
    });
  }
  var rt = v(Ee, 2);
  {
    var yt = (ge) => {
      var be = P2(), Te = f(be);
      {
        var Fe = (pt) => {
          var Rt = A2(), le = f(Rt);
          D(() => N(le, e(k))), _(pt, Rt);
        }, at = (pt) => {
          var Rt = R2(), le = Ke(Rt), te = f(le), Ae = v(le, 2), je = f(Ae), ct = v(Ae, 2);
          D(
            (xt) => {
              N(te, `${xt ?? ""} selected`), N(je, `Copy ${e(y).length === 1 ? "ID" : "IDs"}`);
            },
            [() => ft(e(y).length)]
          ), V("click", Ae, () => O(e(y))), V("click", ct, () => m(y, [])), _(pt, Rt);
        };
        q(Te, (pt) => {
          e(k) ? pt(Fe) : pt(at, -1);
        });
      }
      _(ge, be);
    };
    q(rt, (ge) => {
      (e(y).length || e(k)) && ge(yt);
    });
  }
  var De = v(rt, 2);
  {
    var Qe = (ge) => {
      var be = z2();
      let Te;
      D(() => {
        he(be, "src", e(w).src), Te = Vt(be, "", Te, {
          left: `${e(w).x ?? ""}px`,
          top: `${e(w).y ?? ""}px`
        });
      }), _(ge, be);
    };
    q(De, (ge) => {
      e(w) && ge(Qe);
    });
  }
  D(() => {
    he(K, "aria-pressed", e(b)), N(ee, e(b) ? "Blur hidden photos" : "Show hidden photos"), N(ue, `${e(s).about ?? ""} `);
  }), V("click", K, () => e(b) ? P() : m(b, !0)), _(n, W), It();
}
Bt(["click", "contextmenu"]);
var L2 = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), N2 = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), I2 = /* @__PURE__ */ M("<div></div> <!>", 1);
function wi(n, t) {
  Nt(t, !0);
  let a = ae(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = ae(t, "onpress", 3, () => {
  }), s = ae(t, "word", 3, "marked"), o = ae(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ J(
    null
    // `{s, x, y}`
  ), c = 0;
  function u(g, y) {
    if (g.pointerType !== "mouse") return;
    const k = g.currentTarget.getBoundingClientRect();
    clearTimeout(c), c = setTimeout(
      () => {
        const E = k.right + 340 < document.documentElement.clientWidth;
        m(
          i,
          {
            s: y.s,
            x: E ? k.right + 10 : k.left - 330,
            y: Math.max(10, Math.min(k.top - 60, window.innerHeight - 340))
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
  var p = I2();
  Ot("scroll", mn, d);
  var h = Ke(p);
  let w;
  kt(h, 23, () => t.faces, (g) => g.id, (g, y, k) => {
    var E = L2();
    let z;
    var I = f(E);
    D(
      (T, R, O) => {
        he(E, "aria-pressed", T), he(E, "aria-label", `Face ${e(k) + 1}${R ?? ""}`), z = Ge(E, 1, "svelte-1v0n1ex", null, z, O), he(I, "src", `/f/${e(y).id ?? ""}`);
      },
      [
        () => a().has(e(y).id),
        () => a().has(e(y).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(y).id) })
      ]
    ), V("click", E, () => r()(e(y))), Ot("pointerenter", E, (T) => u(T, e(y))), Ot("pointerleave", E, d), _(g, E);
  });
  var S = v(h, 2);
  {
    var b = (g) => {
      var y = N2();
      let k;
      D(
        (E) => {
          he(y, "src", E), k = Vt(y, "", k, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => Es(e(i).s)]
      ), _(g, y);
    };
    q(S, (g) => {
      e(i) && g(b);
    });
  }
  D(() => w = Ge(h, 1, "faces svelte-1v0n1ex", null, w, { good: o() })), _(n, p), It();
}
Bt(["click"]);
var D2 = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), j2 = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), F2 = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function ku(n, t) {
  Nt(t, !0);
  let a = ae(t, "busy", 3, !1), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ J(Wt(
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
  var c = F2(), u = f(c);
  kt(u, 20, () => t.group.faces.slice(0, 8), (T) => T, (T, R) => {
    var O = D2();
    D(() => he(O, "src", `/f/${R ?? ""}`)), _(T, O);
  });
  var d = v(u, 2), p = f(d), h = v(p, 2), w = v(d, 2), S = f(w), b = f(S), g = v(S, 2), y = f(g), k = v(g, 2), E = f(k), z = v(w, 2);
  {
    var I = (T) => {
      var R = j2(), O = f(R), L = f(O), P = v(O, 2);
      wi(P, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (Y) => m(o, si(e(o), Y.id), !0)
      }), D((Y) => N(L, Y), [
        () => e(o).size ? `${ft(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), _(T, R);
    };
    q(z, (T) => {
      e(s) && T(I);
    });
  }
  D(
    (T, R) => {
      he(p, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), he(p, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = T, N(b, `${R ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), he(g, "aria-expanded", e(s) !== null), N(y, e(s) ? "Hide them" : "See them all"), k.disabled = a(), N(E, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !$a(e(r)),
      () => ft(t.group.photos)
    ]
  ), Ot("submit", d, i), gs(p, () => e(r), (T) => m(r, T)), V("click", g, l), V("click", k, () => t.onanswer({ action: "nobody", grp: t.group.grp })), _(n, c), It();
}
Bt(["click"]);
var B2 = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), H2 = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), q2 = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), U2 = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), Su = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), W2 = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), Mu = /* @__PURE__ */ M("<button> </button>"), Y2 = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), K2 = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), G2 = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), X2 = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function V2(n, t) {
  Nt(t, !0);
  let a = ae(t, "busy", 3, !1), r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ J(Wt(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ J(Wt(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J(""), u = /* @__PURE__ */ J(!1);
  zt(() => {
    t.version;
    const H = t.person.id;
    let se = !0;
    return Yt.faces({ person: H }).then(
      (ie) => {
        se && (m(r, ie.faces), m(s, ie.wrong), m(o, kc(e(o), e(r)), !0), m(l, kc(e(l), e(s)), !0));
      },
      (ie) => se && t.onfail(ie)
    ), () => se = !1;
  });
  const d = /* @__PURE__ */ B(() => og(e(r) ?? [])), p = (H) => m(o, si(e(o), H.id), !0);
  async function h(H) {
    await t.onanswer(H) && (m(o, /* @__PURE__ */ new Set(), !0), m(i, ""));
  }
  async function w(H) {
    H.preventDefault();
    const se = $a(e(c));
    if (!se || se === t.person.name) return m(u, !1);
    const ie = t.people.find((Z) => Z.id !== t.person.id && Z.name.toLowerCase() === se.toLowerCase());
    ie && !confirm(`${ie.name} is already here. Make ${t.person.name} and ${ie.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: se }) && m(u, !1);
  }
  function S() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = (H) => t.onanswer({ action: "yes", person: t.person.id, faces: H });
  var g = X2(), y = Ke(g), k = f(y);
  {
    var E = (H) => {
      var se = B2(), ie = f(se);
      dl(ie, !0);
      var Z = v(ie, 2), re = v(Z, 2);
      D(() => Z.disabled = a()), Ot("submit", se, w), gs(ie, () => e(c), (pe) => m(c, pe)), V("click", re, () => m(u, !1)), _(H, se);
    }, z = (H) => {
      var se = H2(), ie = Ke(se), Z = f(ie), re = v(ie, 2), pe = f(re), G = v(re, 2), K = v(G, 2);
      D(
        (ee) => {
          N(Z, t.person.name), N(pe, `See ${ee ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), K.disabled = a();
        },
        [() => ft(t.person.photos)]
      ), V("click", re, () => location.assign(`/?person=${t.person.id}`)), V("click", G, () => (m(c, t.person.name, !0), m(u, !0))), V("click", K, S), _(H, se);
    };
    q(k, (H) => {
      e(u) ? H(E) : H(z, -1);
    });
  }
  var I = v(y, 2);
  {
    var T = (H) => {
      var se = q2();
      _(H, se);
    }, R = (H) => {
      var se = U2(), ie = f(se);
      D(() => N(ie, `No faces are ${t.person.name ?? ""}’s any more.`)), _(H, se);
    }, O = (H) => {
      var se = W2(), ie = Ke(se), Z = f(ie);
      kt(Z, 17, () => e(d), (ee) => ee.level, (ee, X) => {
        var ue = Su(), Se = f(ue), de = v(Se), fe = f(de);
        D(
          (we) => {
            N(Se, `${e(X).title ?? ""} `), N(fe, we);
          },
          [() => ft(e(X).faces.length)]
        ), V("click", ue, () => document.getElementById(e(X).level)?.scrollIntoView({ behavior: "smooth" })), _(ee, ue);
      });
      var re = v(Z, 2);
      {
        var pe = (ee) => {
          var X = Su(), ue = f(X), Se = v(ue), de = f(Se);
          D(
            (fe) => {
              N(ue, `Not ${t.person.name ?? ""} `), N(de, fe);
            },
            [() => ft(e(s).length)]
          ), V("click", X, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), _(ee, X);
        };
        q(re, (ee) => {
          e(s).length && ee(pe);
        });
      }
      var G = v(ie, 2), K = f(G);
      D(() => N(K, `Press the ones that are not ${t.person.name ?? ""}.`)), _(H, se);
    };
    q(I, (H) => {
      e(r) === null ? H(T) : e(d).length ? H(O, -1) : H(R, 1);
    });
  }
  var L = v(I, 2);
  kt(L, 17, () => e(d), (H) => H.level, (H, se) => {
    const ie = /* @__PURE__ */ B(() => e(se).faces.filter((de) => !e(o).has(de.id)).map((de) => de.id));
    var Z = Y2(), re = f(Z), pe = f(re), G = f(pe), K = v(pe, 2);
    {
      var ee = (de) => {
        var fe = Mu(), we = f(fe);
        D(() => {
          fe.disabled = a() || !e(ie).length, N(we, e(ie).length < e(se).faces.length ? "The unmarked ones are right" : "These are all right");
        }), V("click", fe, () => b(e(ie))), _(de, fe);
      };
      q(K, (de) => {
        e(se).level !== "said" && de(ee);
      });
    }
    var X = v(re, 2), ue = f(X), Se = v(X, 2);
    wi(Se, {
      get faces() {
        return e(se).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: p
    }), D(() => {
      he(Z, "id", e(se).level), N(G, e(se).title), N(ue, e(se).about);
    }), _(H, Z);
  });
  var P = v(L, 2);
  {
    var Y = (H) => {
      var se = K2(), ie = f(se), Z = f(ie), re = f(Z), pe = v(Z, 2);
      {
        var G = (ue) => {
          var Se = Mu(), de = f(Se);
          D(
            (fe) => {
              Se.disabled = a(), N(de, `${fe ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${ft(e(l).size)} are`
            ]
          ), V("click", Se, () => b([...e(l)])), _(ue, Se);
        };
        q(pe, (ue) => {
          e(l).size && ue(G);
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
        onpress: (ue) => m(l, si(e(l), ue.id), !0)
      }), D(() => {
        N(re, `Not ${t.person.name ?? ""}`), N(ee, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), _(H, se);
    };
    q(P, (H) => {
      e(s).length && H(Y);
    });
  }
  var j = v(P, 2);
  {
    var W = (H) => {
      var se = G2(), ie = f(se), Z = f(ie), re = v(ie, 2), pe = f(re), G = v(re, 2), K = v(G, 2), ee = v(K, 2);
      D(
        (X, ue) => {
          N(Z, X), re.disabled = a(), N(pe, `Not ${t.person.name ?? ""}`), K.disabled = ue;
        },
        [
          () => ft(e(o).size),
          () => a() || !$a(e(i))
        ]
      ), Ot("submit", se, (X) => {
        X.preventDefault(), $a(e(i)) && h({
          action: "name",
          name: $a(e(i)),
          faces: [...e(o)]
        });
      }), V("click", re, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), gs(G, () => e(i), (X) => m(i, X)), V("click", ee, () => m(o, /* @__PURE__ */ new Set(), !0)), _(H, se);
    };
    q(j, (H) => {
      e(o).size && H(W);
    });
  }
  _(n, g), It();
}
Bt(["click"]);
var J2 = /* @__PURE__ */ M("<option></option>"), Z2 = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), Q2 = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), $2 = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), ex = /* @__PURE__ */ M('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), tx = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), nx = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), ax = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), rx = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), sx = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), ox = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), lx = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), ix = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), cx = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), ux = /* @__PURE__ */ M("<button>Show more</button>"), dx = /* @__PURE__ */ M("<button> </button>"), fx = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), vx = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function hx(n, t) {
  Nt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(""), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(Wt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ J(Wt(xc)), u = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(!1);
  const p = /* @__PURE__ */ B(() => e(r)?.people.find((Z) => Z.id === e(i)) ?? null), h = /* @__PURE__ */ B(() => ag(e(r)?.groups ?? [])), w = /* @__PURE__ */ B(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), S = (Z) => m(s, Z.message, !0);
  let b = 0;
  async function g() {
    clearTimeout(b);
    try {
      m(r, await Yt.people()), Mi(l);
    } catch (Z) {
      S(Z);
    }
    e(r)?.matching && (b = setTimeout(g, 1200));
  }
  async function y(Z) {
    if (e(o)) return !1;
    m(o, !0), m(s, "");
    try {
      const { person: re } = await Yt.name(Z);
      return await g(), Z.action === "rename" && k(re, !0), !0;
    } catch (re) {
      return S(re), !1;
    } finally {
      m(o, !1);
    }
  }
  function k(Z, re = !1) {
    const pe = Z ? `/people?who=${Z}` : "/people";
    re ? history.replaceState(null, "", pe) : history.pushState(null, "", pe), m(i, Z, !0), scrollTo(0, 0);
  }
  wn(() => {
    g();
    const Z = ({ data: re }) => re.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", Z), () => {
      clearTimeout(b), navigator.serviceWorker?.removeEventListener("message", Z);
    };
  }), zt(() => {
    document.title = e(p) ? `${e(p).name} · People` : "People";
  });
  var E = vx();
  Ot("popstate", mn, () => m(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var z = Ke(E);
  Eo(z, { title: "People" });
  var I = v(z, 2);
  kt(I, 21, () => e(r)?.people ?? [], (Z) => Z.id, (Z, re) => {
    var pe = J2(), G = {};
    D(() => {
      G !== (G = e(re).name) && (pe.value = (pe.__value = e(re).name) ?? "");
    }), _(Z, pe);
  });
  var T = v(I, 2), R = f(T);
  {
    var O = (Z) => {
      var re = Z2(), pe = f(re);
      D(() => N(pe, `That did not work: ${e(s) ?? ""}`)), _(Z, re);
    };
    q(R, (Z) => {
      e(s) && Z(O);
    });
  }
  var L = v(R, 2);
  {
    var P = (Z) => {
      var re = Q2();
      _(Z, re);
    };
    q(L, (Z) => {
      e(r)?.failed && Z(P);
    });
  }
  var Y = v(L, 2);
  {
    var j = (Z) => {
      var re = ea(), pe = Ke(re);
      {
        var G = (K) => {
          var ee = $2();
          _(K, ee);
        };
        q(pe, (K) => {
          e(s) || K(G);
        });
      }
      _(Z, re);
    }, W = (Z) => {
      var re = ex();
      _(Z, re);
    }, H = (Z) => {
      var re = tx();
      _(Z, re);
    }, se = (Z) => {
      var re = nx(), pe = Ke(re), G = v(pe, 2);
      po(G, () => e(p).id, (K) => {
        V2(K, {
          get person() {
            return e(p);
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
          onfail: S
        });
      }), V("click", pe, () => k(null)), _(Z, re);
    }, ie = (Z) => {
      var re = fx(), pe = Ke(re);
      {
        var G = (Ee) => {
          var Xe = lx();
          kt(Xe, 21, () => e(r).people, (rt) => rt.id, (rt, yt) => {
            var De = ox(), Qe = f(De);
            {
              var ge = (te) => {
                var Ae = ax();
                D(() => he(Ae, "src", `/f/${e(yt).face ?? ""}`)), _(te, Ae);
              }, be = (te) => {
                var Ae = rx();
                _(te, Ae);
              };
              q(Qe, (te) => {
                e(yt).face ? te(ge) : te(be, -1);
              });
            }
            var Te = v(Qe, 2), Fe = f(Te), at = v(Te, 2), pt = f(at), Rt = v(at, 2);
            {
              var le = (te) => {
                var Ae = sx(), je = f(Ae);
                D((ct) => N(je, `${ct ?? ""} to check`), [() => ft(e(yt).unsure)]), _(te, Ae);
              };
              q(Rt, (te) => {
                e(yt).unsure && te(le);
              });
            }
            D(
              (te) => {
                N(Fe, e(yt).name), N(pt, `${te ?? ""} ${e(yt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => ft(e(yt).photos)]
            ), V("click", De, () => k(e(yt).id)), _(rt, De);
          }), _(Ee, Xe);
        };
        q(pe, (Ee) => {
          e(r).people.length && Ee(G);
        });
      }
      var K = v(pe, 2);
      {
        var ee = (Ee) => {
          var Xe = cx(), rt = v(f(Xe), 4);
          kt(rt, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (Qe) => Qe.grp, (Qe, ge) => {
            ku(Qe, {
              get group() {
                return e(ge);
              },
              get busy() {
                return e(o);
              },
              onanswer: y,
              onfail: S
            });
          });
          var yt = v(rt, 2);
          {
            var De = (Qe) => {
              var ge = ix(), be = f(ge), Te = f(be);
              D((Fe) => N(Te, `Show all ${Fe ?? ""}`), [() => ft(e(h).pets.length)]), V("click", be, () => m(d, !0)), _(Qe, ge);
            };
            q(yt, (Qe) => {
              e(h).pets.length > a && !e(d) && Qe(De);
            });
          }
          _(Ee, Xe);
        };
        q(K, (Ee) => {
          e(h).pets.length && Ee(ee);
        });
      }
      var X = v(K, 2), ue = f(X), Se = f(ue), de = v(ue, 2), fe = f(de);
      {
        var we = (Ee) => {
          var Xe = fn("Finding more photos of the people you named…");
          _(Ee, Xe);
        }, Le = (Ee) => {
          var Xe = fn();
          D((rt) => N(Xe, `${rt ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => ft(e(h).likely.length)]), _(Ee, Xe);
        }, $ = (Ee) => {
          var Xe = fn("Everybody you seem to know has a name.");
          _(Ee, Xe);
        };
        q(fe, (Ee) => {
          e(r).matching ? Ee(we) : e(h).likely.length ? Ee(Le, 1) : Ee($, -1);
        });
      }
      var ye = v(fe, 2);
      {
        var ce = (Ee) => {
          var Xe = fn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          _(Ee, Xe);
        };
        q(ye, (Ee) => {
          gn && Ee(ce);
        });
      }
      var me = v(de, 2);
      kt(me, 17, () => e(w).slice(0, e(c)), (Ee) => Ee.grp, (Ee, Xe) => {
        ku(Ee, {
          get group() {
            return e(Xe);
          },
          get busy() {
            return e(o);
          },
          onanswer: y,
          onfail: S
        });
      });
      var Je = v(me, 2), $e = f(Je);
      {
        var We = (Ee) => {
          var Xe = ux();
          V("click", Xe, () => m(c, e(c) + xc)), _(Ee, Xe);
        };
        q($e, (Ee) => {
          e(w).length > e(c) && Ee(We);
        });
      }
      var Oe = v($e, 2);
      {
        var Ze = (Ee) => {
          var Xe = dx(), rt = f(Xe);
          D((yt) => N(rt, `Include ${yt ?? ""} who look like strangers`), [() => ft(e(h).others.length)]), V("click", Xe, () => m(u, !0)), _(Ee, Xe);
        };
        q(Oe, (Ee) => {
          e(h).others.length && !e(u) && Ee(Ze);
        });
      }
      D(() => N(Se, e(r).people.length ? "Who else is here" : "Who is here")), _(Z, re);
    };
    q(Y, (Z) => {
      e(r) === null ? Z(j) : !e(r).ready && gn ? Z(W, 1) : e(r).ready ? e(p) ? Z(se, 3) : Z(ie, -1) : Z(H, 2);
    });
  }
  _(n, E), It();
}
Bt(["click"]);
const gx = 6e4;
async function px() {
  return (await fetch("/api/here", { cache: "no-store" }).catch(() => null))?.status === 401;
}
function mx(n) {
  return new Promise((t) => {
    const { port1: a, port2: r } = new MessageChannel();
    a.onmessage = t, setTimeout(t, 5e3), n.postMessage({ ask: "check" }, [r]);
  });
}
function wx() {
  async function n() {
    if (document.hidden || !navigator.onLine || !await px()) return;
    const t = navigator.serviceWorker?.controller;
    t && await mx(t), location.replace("/login");
  }
  setInterval(n, gx), document.addEventListener("visibilitychange", n), window.addEventListener("online", n);
}
Ah();
zi();
document.documentElement.dataset.hosted !== void 0 && wx();
const _x = { "/accounts": kg, "/add": r1, "/people": hx, "/out": C2 };
Fv(_x[location.pathname] ?? c2, { target: document.getElementById("app") });
