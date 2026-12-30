var cl = Array.isArray, kf = Array.prototype.indexOf, Ko = Array.prototype.includes, ul = Array.from, Sf = Object.defineProperty, Or = Object.getOwnPropertyDescriptor, Mf = Object.getOwnPropertyDescriptors, Pu = Object.prototype, Ef = Array.prototype, _i = Object.getPrototypeOf, ec = Object.isExtensible;
function Ms(n) {
  return typeof n == "function";
}
const Zt = () => {
};
function Tf(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function zu() {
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
function ss(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Wn = 2, Ns = 4, dl = 8, Ou = 1 << 24, Ca = 16, Na = 32, br = 64, Wl = 128, La = 512, Dn = 1024, jn = 2048, Ya = 4096, ia = 8192, ba = 16384, fs = 32768, Yl = 1 << 25, yr = 65536, Go = 1 << 17, Af = 1 << 18, Ws = 1 << 19, Rf = 1 << 20, er = 1 << 25, cs = 65536, Xo = 1 << 21, Ps = 1 << 22, Cr = 1 << 23, Lr = Symbol("$state"), Cu = Symbol("legacy props"), Pf = Symbol(""), Lu = Symbol("attributes"), Kl = Symbol("class"), Gl = Symbol("style"), Xl = Symbol("text"), Do = Symbol("form reset"), wo = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), zf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Nu(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Of() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Cf(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Lf(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Nf() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function If(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Df() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function jf(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Ff() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Bf() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Hf() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function qf() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Uf = 1, Wf = 2, Iu = 4, Yf = 8, Kf = 16, Gf = 1, Xf = 4, Vf = 8, Jf = 16, Zf = 1, Qf = 2, $f = 4, Du = 1, ev = 2, In = Symbol("uninitialized"), tv = "http://www.w3.org/1999/xhtml";
function nv() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function av() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function rv() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function ju(n) {
  return n === this.v;
}
function sv(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Fu(n) {
  return !sv(n, this.v);
}
const ov = [];
function tc(n, t = !1, a = !1) {
  return jo(n, /* @__PURE__ */ new Map(), "", ov, null, a);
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
    if (cl(n)) {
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
    if (_i(n) === Pu) {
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
let Zn = null;
function Is(n) {
  Zn = n;
}
function jt(n, t = !1, a) {
  Zn = {
    p: Zn,
    i: !1,
    c: null,
    e: null,
    s: n,
    x: null,
    r: (
      /** @type {Effect} */
      Kt
    ),
    l: null
  };
}
function Ft(n) {
  var t = (
    /** @type {ComponentContext} */
    Zn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      od(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Zn = t.p, n ?? /** @type {T} */
  {};
}
function Bu() {
  return !0;
}
let ts = [];
function Hu() {
  var n = ts;
  ts = [], Tf(n);
}
function qa(n) {
  if (ts.length === 0 && !co) {
    var t = ts;
    queueMicrotask(() => {
      t === ts && Hu();
    });
  }
  ts.push(n);
}
function lv() {
  for (; ts.length > 0; )
    Hu();
}
function qu(n) {
  var t = Kt;
  if (t === null)
    return Qt.f |= Cr, n;
  if ((t.f & fs) === 0 && (t.f & Ns) === 0)
    throw n;
  zr(n, t);
}
function zr(n, t) {
  if (!(t !== null && (t.f & ba) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Wl) !== 0) {
        if ((t.f & fs) === 0)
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
const iv = -7169;
function Rn(n, t) {
  n.f = n.f & iv | t;
}
function yi(n) {
  (n.f & La) !== 0 || n.deps === null ? Rn(n, Dn) : Rn(n, Ya);
}
function Uu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Wn) === 0 || (t.f & cs) === 0 || (t.f ^= cs, Uu(
        /** @type {Derived} */
        t.deps
      ));
}
function Wu(n, t, a) {
  (n.f & jn) !== 0 ? t.add(n) : (n.f & Ya) !== 0 && a.add(n), Uu(n.deps), Rn(n, Dn);
}
let Ao = !1;
function cv(n) {
  var t = Ao;
  try {
    return Ao = !1, [n(), Ao];
  } finally {
    Ao = t;
  }
}
function fl(n, t) {
  if (t) {
    const a = document.body;
    n.autofocus = !0, qa(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let nc = !1;
function uv() {
  nc || (nc = !0, document.addEventListener(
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
function dv(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  yo(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function rr(n) {
  var t = Qt, a = Kt;
  Ia(null), ar(null);
  try {
    return n();
  } finally {
    Ia(t), ar(a);
  }
}
function Yu(n, t, a, r = a) {
  n.addEventListener(t, () => rr(a));
  const s = (
    /** @type {any} */
    n[Do]
  );
  s ? n[Do] = () => {
    s(), r(!0);
  } : n[Do] = () => r(!0), uv();
}
function Ku(n) {
  let t = 0, a = us(0), r;
  return () => {
    Ei() && (e(a), xo(() => (t === 0 && (r = mn(() => n(() => uo(a)))), t += 1, () => {
      qa(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, uo(a));
      });
    })));
  };
}
var fv = yr | Ws;
function vv(n, t, a, r) {
  new hv(n, t, a, r);
}
class hv {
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
  #w = Ku(() => (this.#d = us(this.#g), () => {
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
        Kt
      );
      l.b = this, l.f |= Wl, r(o);
    }, this.parent = /** @type {Effect} */
    Kt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Ks(() => {
      this.#v();
    }, fv);
  }
  #m() {
    try {
      this.#o = za(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#_(t);
    qa(s), a && (this.#i = za(() => {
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
        rv();
        return;
      }
      a = !0, r && qf(), this.#i !== null && ls(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        zr(l, this.#r && this.#r.parent);
      }
    } };
  }
  #x() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = za(() => t(this.#e)), qa(() => {
      var a = this.#s = document.createDocumentFragment(), r = mr();
      a.append(r), this.#o = this.#h(() => za(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, ls(
        /** @type {Effect} */
        this.#a,
        () => {
          this.#a = null;
        }
      ), this.#b(
        /** @type {Batch} */
        Yt
      ));
    }));
  }
  #v() {
    try {
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = za(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Ai(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = za(() => a(this.#e));
      } else
        this.#b(
          /** @type {Batch} */
          Yt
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
    Wu(t, this.#f, this.#p);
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
    var a = Kt, r = Qt, s = Zn;
    ar(this.#r), Ia(this.#r), Is(this.#r.ctx);
    try {
      return Nr.ensure(), t();
    } catch (o) {
      return qu(o), null;
    } finally {
      ar(a), Ia(r), Is(s);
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
    this.#c += t, this.#c === 0 && (this.#b(a), this.#a && ls(this.#a, () => {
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
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, qa(() => {
      this.#u = !1, this.#d && Ds(this.#d, this.#g);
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
    Yt?.is_fork ? (this.#o && Yt.skip_effect(this.#o), this.#a && Yt.skip_effect(this.#a), this.#i && Yt.skip_effect(this.#i), Yt.oncommit(() => {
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
          return za(() => {
            var i = (
              /** @type {Effect} */
              Kt
            );
            i.b = this, i.f |= Wl, a(
              this.#e,
              () => s,
              () => o
            );
          });
        } catch (i) {
          return zr(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    qa(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        zr(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => zr(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function gv(n, t, a, r) {
  const s = ho;
  var o = n.filter((w) => !w.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Kt
  ), c = pv(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((w) => w.promise)) : null;
  function d(w) {
    if ((i.f & ba) === 0) {
      c();
      try {
        r([...l, ...w]);
      } catch (k) {
        zr(k, i);
      }
      Vo();
    }
  }
  var g = Gu();
  if (a.length === 0) {
    u.then(() => d([])).finally(g);
    return;
  }
  function h() {
    Promise.all(a.map((w) => /* @__PURE__ */ mv(w))).then(d).catch((w) => zr(w, i)).finally(g);
  }
  u ? u.then(() => {
    c(), h(), Vo();
  }) : h();
}
function pv() {
  var n = (
    /** @type {Effect} */
    Kt
  ), t = Qt, a = Zn, r = (
    /** @type {Batch} */
    Yt
  );
  return function(o = !0) {
    ar(n), Ia(t), Is(a), o && (n.f & ba) === 0 && (r?.activate(), r?.apply());
  };
}
function Vo(n = !0) {
  ar(null), Ia(null), Is(null), n && Yt?.deactivate();
}
function Gu() {
  var n = (
    /** @type {Effect} */
    Kt
  ), t = n.b, a = (
    /** @type {Batch} */
    Yt
  ), r = !!t?.is_rendered();
  return t?.update_pending_count(1, a), a.increment(r, n), () => {
    t?.update_pending_count(-1, a), a.decrement(r, n);
  };
}
// @__NO_SIDE_EFFECTS__
function ho(n) {
  var t = Wn | jn;
  return Kt !== null && (Kt.f |= Ws), {
    ctx: Zn,
    deps: null,
    effects: null,
    equals: ju,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      In
    ),
    wv: 0,
    parent: Kt,
    ac: null
  };
}
const no = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function mv(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Kt
  );
  r === null && Of();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = us(
    /** @type {V} */
    In
  ), l = !Qt, i = /* @__PURE__ */ new Set();
  return Ov(() => {
    var c = (
      /** @type {Effect} */
      Kt
    ), u = zu();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (w) => {
        w !== wo && u.reject(w);
      }).finally(Vo);
    } catch (w) {
      u.reject(w), Vo();
    }
    var d = (
      /** @type {Batch} */
      Yt
    );
    if (l) {
      if ((c.f & fs) !== 0)
        var g = Gu();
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
      g?.(), i.delete(u), k !== no && (d.activate(), k ? (o.f |= Cr, Ds(o, k)) : ((o.f & Cr) !== 0 && (o.f ^= Cr), Ds(o, w)), d.deactivate());
    };
    u.promise.then(h, (w) => h(null, w || "unknown"));
  }), yo(() => {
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
function U(n) {
  const t = /* @__PURE__ */ ho(n);
  return dd(t), t;
}
// @__NO_SIDE_EFFECTS__
function _o(n) {
  const t = /* @__PURE__ */ ho(n);
  return t.equals = Fu, t;
}
function wv(n) {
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
  var t, a = Kt, r = n.parent;
  if (!xr && r !== null && n.v !== In && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (ba | ia)) !== 0)
    return nv(), n.v;
  ar(r);
  try {
    n.f &= ~cs, wv(n), t = gd(n);
  } finally {
    ar(a);
  }
  return t;
}
function Xu(n) {
  var t = xi(n);
  if (!n.equals(t) && (n.wv = vd(), (!Yt?.is_fork || n.deps === null) && (Yt !== null ? (Yt.capture(n, t, !0), Vl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    Rn(n, Dn);
    return;
  }
  xr || (Ua !== null ? (Ei() || Yt?.is_fork) && Ua.set(n, t) : yi(n));
}
function _v(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && rr(() => {
        t.ac.abort(wo), t.ac = null;
      }), t.fn !== null && (t.teardown = Zt), go(t, 0), Ti(t));
}
function Vu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && js(t);
}
let yl = null, _s = null, Yt = null, Vl = null, Ua = null, Jl = null, co = !1, xl = !1, Es = null, Fo = null;
var ac = 0;
let bv = 1;
class Nr {
  id = bv++;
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
    _s === null ? yl = _s = this : (_s.#t = this, this.#n = _s), _s = this;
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
        Rn(s, jn), a(s);
      for (s of r.m)
        Rn(s, Ya), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, ac++ > 1e3 && (this.#h(), xv());
    for (const c of this.#c)
      this.#u.delete(c), Rn(c, jn), this.schedule(c);
    for (const c of this.#u)
      Rn(c, Ya), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = Es = [], r = [], s = Fo = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Qu(c), this.#w() || this.discard(), u;
      }
    if (Yt = null, s.length > 0) {
      var o = Nr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Es = null, Fo = null, this.#w()) {
      this.#v(r), this.#v(a);
      for (const [c, u] of this.#f)
        Zu(c, u);
      s.length > 0 && /** @type {unknown} */
      Yt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#v(r), this.#v(a), l.#x(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Vl = this, rc(r), rc(a), Vl = null, this.#i?.resolve();
    var i = (
      /** @type {Batch | null} */
      /** @type {unknown} */
      Yt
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
      var o = s.f, l = (o & (Na | br)) !== 0, i = l && (o & Dn) !== 0, c = i || (o & ia) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= Dn : (o & Ns) !== 0 ? a.push(s) : ko(s) && ((o & Ca) !== 0 && this.#u.add(s), js(s));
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
      if (s !== null && !((r.f & Wn) !== 0 && (r.f & (jn | Ya)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Wn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (Ps | Ca) && !this.async_deriveds.has(l) && (this.#u.delete(l), Rn(l, jn), this.schedule(l));
          }
        }
    };
    for (const r of this.current.keys())
      a(r);
    this.oncommit(() => t.discard()), t.#h(), Yt = this, this.#m();
  }
  /**
   * @param {Effect[]} effects
   */
  #v(t) {
    for (var a = 0; a < t.length; a += 1)
      Wu(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== In && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Cr) === 0 && (this.current.set(t, [a, r]), Ua?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Yt = this;
  }
  deactivate() {
    Yt = null, Ua = null;
  }
  flush() {
    try {
      xl = !0, Yt = this, this.#m();
    } finally {
      ac = 0, Jl = null, Es = null, Fo = null, xl = !1, Yt = null, Ua = null, os.clear();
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
    for (let g = yl; g !== null; g = g.#t) {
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
                (w.f & (Ca | Ps)) !== 0 ? g.schedule(w) : g.#v([w]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Ju(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([h, w]) => {
            const k = this.current.get(h);
            return k ? k[0] !== w[0] || k[1] !== w[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (ba | ia | Go)) === 0 && ki(h, u, i) && ((h.f & (Ps | Ca)) !== 0 ? (Rn(h, jn), g.schedule(h)) : g.#c.add(h));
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
    this.#d || (this.#d = !0, qa(() => {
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
    return (this.#i ??= zu()).promise;
  }
  static ensure() {
    if (Yt === null) {
      const t = Yt = new Nr();
      !xl && !co && qa(() => {
        t.#e || t.flush();
      });
    }
    return Yt;
  }
  apply() {
    {
      Ua = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Jl = t, t.b?.is_pending && (t.f & (Ns | dl | Ou)) !== 0 && (t.f & fs) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Es !== null && a === Kt && (Qt === null || (Qt.f & Wn) === 0))
        return;
      if ((r & (br | Na)) !== 0) {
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
      t === null ? yl = a : t.#t = a, a === null ? _s = t : a.#n = t, this.linked = !1;
    }
  }
}
function yv(n) {
  var t = co;
  co = !0;
  try {
    for (var a; ; ) {
      if (lv(), Yt === null)
        return (
          /** @type {T} */
          a
        );
      Yt.flush();
    }
  } finally {
    co = t;
  }
}
function xv() {
  try {
    Df();
  } catch (n) {
    zr(n, Jl);
  }
}
let fr = null;
function rc(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (ba | ia)) === 0 && ko(r) && (fr = /* @__PURE__ */ new Set(), js(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && id(r), fr?.size > 0)) {
        os.clear();
        for (const s of fr) {
          if ((s.f & (ba | ia)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            fr.has(l) && (fr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (ba | ia)) === 0 && js(c);
          }
        }
        fr.clear();
      }
    }
    fr = null;
  }
}
function Ju(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Wn) !== 0 ? Ju(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Ps | Ca)) !== 0 && (o & jn) === 0 && ki(s, t, r) && (Rn(s, jn), Si(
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
      if (Ko.call(t, s))
        return !0;
      if ((s.f & Wn) !== 0 && ki(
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
  Yt.schedule(n);
}
function Zu(n, t) {
  if (!((n.f & Na) !== 0 && (n.f & Dn) !== 0)) {
    (n.f & jn) !== 0 ? t.d.push(n) : (n.f & Ya) !== 0 && t.m.push(n), Rn(n, Dn);
    for (var a = n.first; a !== null; )
      Zu(a, t), a = a.next;
  }
}
function Qu(n) {
  Rn(n, Dn);
  for (var t = n.first; t !== null; )
    Qu(t), t = t.next;
}
let Jo = /* @__PURE__ */ new Set();
const os = /* @__PURE__ */ new Map();
let $u = !1;
function us(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: ju,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function J(n, t) {
  const a = us(n);
  return dd(a), a;
}
// @__NO_SIDE_EFFECTS__
function kv(n, t = !1, a = !0) {
  const r = us(n);
  return t || (r.equals = Fu), r;
}
function p(n, t, a = !1) {
  Qt !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Wa || (Qt.f & Go) !== 0) && Bu() && (Qt.f & (Wn | Ca | Ps | Go)) !== 0 && (nr === null || !nr.has(n)) && Hf();
  let r = a ? qt(t) : t;
  return Ds(n, r, Fo);
}
function Ds(n, t, a = null) {
  if (!n.equals(t)) {
    os.set(n, xr ? t : n.v);
    var r = Nr.ensure();
    if (r.capture(n, t), (n.f & Wn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & jn) !== 0 && xi(s), Ua === null && yi(s);
    }
    n.wv = vd(), ed(n, jn, a), Kt !== null && (Kt.f & Dn) !== 0 && (Kt.f & (Na | br)) === 0 && (Ra === null ? Nv([n]) : Ra.push(n)), !r.is_fork && Jo.size > 0 && !$u && Sv();
  }
  return t;
}
function Sv() {
  $u = !1;
  for (const n of Jo) {
    (n.f & Dn) !== 0 && Rn(n, Ya);
    let t;
    try {
      t = ko(n);
    } catch {
      t = !0;
    }
    t && js(n);
  }
  Jo.clear();
}
function Mi(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return p(n, a), r;
}
function uo(n) {
  p(n, n.v + 1);
}
function ed(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & jn) === 0;
      if (c && Rn(l, t), (i & Go) !== 0)
        Jo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Wn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Ua?.delete(u), (i & cs) === 0 && (i & La && (Kt === null || (Kt.f & Xo) === 0) && (l.f |= cs), ed(u, Ya, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Ca) !== 0 && fr !== null && fr.add(d), a !== null ? a.push(d) : Si(d);
      }
    }
}
function qt(n) {
  if (typeof n != "object" || n === null || Lr in n)
    return n;
  const t = _i(n);
  if (t !== Pu && t !== Ef)
    return n;
  var a = /* @__PURE__ */ new Map(), r = cl(n), s = /* @__PURE__ */ J(0), o = is, l = (i) => {
    if (is === o)
      return i();
    var c = Qt, u = is;
    Ia(null), lc(o);
    var d = i();
    return Ia(c), lc(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ J(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Ff();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var g = /* @__PURE__ */ J(u.value);
          return a.set(c, g), g;
        }) : p(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ J(In));
            a.set(c, d), uo(s);
          }
        } else
          p(u, In), uo(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Lr)
          return n;
        var d = a.get(c), g = c in i;
        if (d === void 0 && (!g || Or(i, c)?.writable) && (d = l(() => {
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
        if (u !== void 0 || Kt !== null && (!d || Or(i, c)?.writable)) {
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
            k !== void 0 ? p(k, In) : w in i && (k = l(() => /* @__PURE__ */ J(In)), a.set(w + "", k));
          }
        if (g === void 0)
          (!h || Or(i, c)?.writable) && (g = l(() => /* @__PURE__ */ J(void 0)), p(g, qt(u)), a.set(c, g));
        else {
          h = g.v !== In;
          var b = l(() => qt(u));
          p(g, b);
        }
        var m = Reflect.getOwnPropertyDescriptor(i, c);
        if (m?.set && m.set.call(d, u), !h) {
          if (r && typeof c == "string") {
            var y = (
              /** @type {Source<number>} */
              a.get("length")
            ), S = Number(c);
            Number.isInteger(S) && S >= y.v && p(y, S + 1);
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
        Bf();
      }
    }
  );
}
function sc(n) {
  try {
    if (n !== null && typeof n == "object" && Lr in n)
      return n[Lr];
  } catch {
  }
  return n;
}
function Mv(n, t) {
  return Object.is(sc(n), sc(t));
}
var wn, td, nd, ad, rd;
function Ev() {
  if (wn === void 0) {
    wn = window, td = document, nd = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    ad = Or(t, "firstChild").get, rd = Or(t, "nextSibling").get, ec(n) && (n[Kl] = void 0, n[Lu] = null, n[Gl] = void 0, n.__e = void 0), ec(a) && (a[Xl] = void 0);
  }
}
function mr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function vr(n) {
  return (
    /** @type {TemplateNode | null} */
    ad.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function bo(n) {
  return (
    /** @type {TemplateNode | null} */
    rd.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ vr(n);
}
function Ke(n, t = !1) {
  {
    var a = /* @__PURE__ */ vr(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ bo(a) : a;
  }
}
function v(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ bo(r);
  return r;
}
function Tv(n) {
  n.textContent = "";
}
function sd() {
  return !1;
}
function Av(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function Rv(n) {
  Kt === null && (Qt === null && If(), Nf()), xr && Lf();
}
function Pv(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function kr(n, t) {
  var a = Kt;
  a !== null && (a.f & ia) !== 0 && (n |= ia);
  var r = {
    ctx: Zn,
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
  Yt?.register_created_effect(r);
  var s = r;
  if ((n & Ns) !== 0)
    Es !== null ? Es.push(r) : Nr.ensure().schedule(r);
  else if (t !== null) {
    try {
      js(r);
    } catch (l) {
      throw ma(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ws) === 0 && (s = s.first, (n & Ca) !== 0 && (n & yr) !== 0 && s !== null && (s.f |= yr));
  }
  if (s !== null && (s.parent = a, a !== null && Pv(s, a), Qt !== null && (Qt.f & Wn) !== 0 && (n & br) === 0)) {
    var o = (
      /** @type {Derived} */
      Qt
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Ei() {
  return Qt !== null && !Wa;
}
function yo(n) {
  const t = kr(dl, null);
  return Rn(t, Dn), t.teardown = n, t;
}
function zt(n) {
  Rv();
  var t = (
    /** @type {Effect} */
    Kt.f
  ), a = !Qt && (t & Na) !== 0 && Zn !== null && !Zn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Zn
    );
    (r.e ??= []).push(n);
  } else
    return od(n);
}
function od(n) {
  return kr(Ns | Rf, n);
}
function zv(n) {
  Nr.ensure();
  const t = kr(br | Ws, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? ls(t, () => {
      ma(t), r(void 0);
    }) : (ma(t), r(void 0));
  });
}
function Ys(n) {
  return kr(Ns, n);
}
function Ov(n) {
  return kr(Ps | Ws, n);
}
function xo(n, t = 0) {
  return kr(dl | t, n);
}
function I(n, t = [], a = [], r = []) {
  gv(r, t, a, (s) => {
    kr(dl, () => {
      n(...s.map(e));
    });
  });
}
function Ks(n, t = 0) {
  var a = kr(Ca | t, n);
  return a;
}
function za(n) {
  return kr(Na | Ws, n);
}
function ld(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = xr, r = Qt;
    oc(!0), Ia(null);
    try {
      t.call(null);
    } finally {
      oc(a), Ia(r);
    }
  }
}
function Ti(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && rr(() => {
      s.abort(wo);
    });
    var r = a.next;
    (a.f & br) !== 0 ? a.parent = null : ma(a, t), a = r;
  }
}
function Cv(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Na) === 0 && ma(t), t = a;
  }
}
function ma(n, t = !0) {
  var a = !1;
  (t || (n.f & Af) !== 0) && n.nodes !== null && n.nodes.end !== null && (Lv(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Yl, Ti(n, t && !a), go(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  ld(n), n.f ^= Yl, n.f |= ba;
  var s = n.parent;
  s !== null && s.first !== null && id(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function Lv(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ bo(n);
    n.remove(), n = a;
  }
}
function id(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function ls(n, t, a = !0) {
  var r = [];
  cd(n, r, !0);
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
function cd(n, t, a) {
  if ((n.f & ia) === 0) {
    n.f ^= ia;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & br) === 0) {
        var l = (s.f & yr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Na) !== 0 && (n.f & Ca) !== 0;
        cd(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function Zo(n) {
  ud(n, !0);
}
function ud(n, t) {
  if ((n.f & ia) !== 0) {
    n.f ^= ia, (n.f & Dn) === 0 && (Rn(n, jn), Nr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & yr) !== 0 || (a.f & Na) !== 0;
      ud(a, s ? t : !1), a = r;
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
      var s = a === r ? null : /* @__PURE__ */ bo(a);
      t.append(a), a = s;
    }
}
let Bo = !1, xr = !1;
function oc(n) {
  xr = n;
}
let Qt = null, Wa = !1;
function Ia(n) {
  Qt = n;
}
let Kt = null;
function ar(n) {
  Kt = n;
}
let nr = null;
function dd(n) {
  Qt !== null && (nr ??= /* @__PURE__ */ new Set()).add(n);
}
let pa = null, _a = 0, Ra = null;
function Nv(n) {
  Ra = n;
}
let fd = 1, ns = 0, is = ns;
function lc(n) {
  is = n;
}
function vd() {
  return ++fd;
}
function ko(n) {
  var t = n.f;
  if ((t & jn) !== 0)
    return !0;
  if (t & Wn && (n.f &= ~cs), (t & Ya) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (ko(
        /** @type {Derived} */
        o
      ) && Xu(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & La) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Ua === null && Rn(n, Dn);
  }
  return !1;
}
function hd(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(nr !== null && nr.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Wn) !== 0 ? hd(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? Rn(o, jn) : (o.f & Dn) !== 0 && Rn(o, Ya), Si(
        /** @type {Effect} */
        o
      ));
    }
}
function gd(n) {
  var t = pa, a = _a, r = Ra, s = Qt, o = nr, l = Zn, i = Wa, c = is, u = n.f;
  pa = /** @type {null | Value[]} */
  null, _a = 0, Ra = null, Qt = (u & (Na | br)) === 0 ? n : null, nr = null, Is(n.ctx), Wa = !1, is = ++ns, n.ac !== null && (rr(() => {
    n.ac.abort(wo);
  }), n.ac = null);
  try {
    n.f |= Xo;
    var d = (
      /** @type {Function} */
      n.fn
    ), g = d();
    n.f |= fs;
    var h = n.deps, w = Yt?.is_fork;
    if (pa !== null) {
      var k;
      if (w || go(n, _a), h !== null && _a > 0)
        for (h.length = _a + pa.length, k = 0; k < pa.length; k++)
          h[_a + k] = pa[k];
      else
        n.deps = h = pa;
      if (Ei() && (n.f & La) !== 0)
        for (k = _a; k < h.length; k++)
          (h[k].reactions ??= []).push(n);
    } else !w && h !== null && _a < h.length && (go(n, _a), h.length = _a);
    if (Bu() && Ra !== null && !Wa && h !== null && (n.f & (Wn | Ya | jn)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Ra.length; k++)
        hd(
          Ra[k],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (ns++, s.deps !== null)
        for (let b = 0; b < a; b += 1)
          s.deps[b].rv = ns;
      if (t !== null)
        for (const b of t)
          b.rv = ns;
      Ra !== null && (r === null ? r = Ra : r.push(.../** @type {Source[]} */
      Ra));
    }
    return (n.f & Cr) !== 0 && (n.f ^= Cr), g;
  } catch (b) {
    return qu(b);
  } finally {
    n.f ^= Xo, pa = t, _a = a, Ra = r, Qt = s, nr = o, Is(l), Wa = i, is = c;
  }
}
function Iv(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = kf.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Wn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (pa === null || !Ko.call(pa, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & La) !== 0 && (o.f ^= La, o.f &= ~cs), o.v !== In && yi(o), o.ac !== null && rr(() => {
      o.ac.abort(wo), o.ac = null, Rn(o, jn);
    }), _v(o), go(o, 0);
  }
}
function go(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      Iv(n, a[r]);
}
function js(n) {
  var t = n.f;
  if ((t & ba) === 0) {
    Rn(n, Dn);
    var a = Kt, r = Bo;
    Kt = n, Bo = (t & (Na | br)) === 0;
    try {
      (t & (Ca | Ou)) !== 0 ? Cv(n) : Ti(n), ld(n);
      var s = gd(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = fd;
      var o;
    } finally {
      Bo = r, Kt = a;
    }
  }
}
async function Ir() {
  await Promise.resolve(), yv();
}
function e(n) {
  var t = n.f, a = (t & Wn) !== 0;
  if (Qt !== null && !Wa) {
    var r = Kt !== null && (Kt.f & ba) !== 0;
    if (!r && (nr === null || !nr.has(n))) {
      var s = Qt.deps;
      if ((Qt.f & Xo) !== 0)
        n.rv < ns && (n.rv = ns, pa === null && s !== null && s[_a] === n ? _a++ : pa === null ? pa = [n] : pa.push(n));
      else {
        Qt.deps ??= [], Ko.call(Qt.deps, n) || Qt.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [Qt] : Ko.call(o, Qt) || o.push(Qt);
      }
    }
  }
  if (xr && os.has(n))
    return os.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (xr) {
      var i = l.v;
      return ((l.f & Dn) === 0 && l.reactions !== null || md(l)) && (i = xi(l)), os.set(l, i), i;
    }
    var c = (l.f & La) === 0 && !Wa && Qt !== null && (Bo || (Qt.f & La) !== 0), u = (l.f & fs) === 0;
    ko(l) && (c && (l.f |= La), Xu(l)), c && !u && (Vu(l), pd(l));
  }
  if (Ua?.has(n))
    return Ua.get(n);
  if ((n.f & Cr) !== 0)
    throw n.v;
  return n.v;
}
function pd(n) {
  if (n.f |= La, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Wn) !== 0 && (t.f & La) === 0 && (Vu(
        /** @type {Derived} */
        t
      ), pd(
        /** @type {Derived} */
        t
      ));
}
function md(n) {
  if (n.v === In) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (os.has(t) || (t.f & Wn) !== 0 && md(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function mn(n) {
  var t = Wa;
  try {
    return Wa = !0, n();
  } finally {
    Wa = t;
  }
}
const Dv = ["touchstart", "touchmove"];
function jv(n) {
  return Dv.includes(n);
}
const ao = Symbol("events"), wd = /* @__PURE__ */ new Set(), Zl = /* @__PURE__ */ new Set();
function _d(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || Ql.call(t, o), !o.cancelBubble)
      return rr(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? qa(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function Fv(n, t, a, r = {}) {
  var s = _d(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Nt(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = _d(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && yo(() => {
    t.removeEventListener(n, l, o);
  });
}
function V(n, t, a) {
  (t[ao] ??= {})[n] = a;
}
function Ht(n) {
  for (var t = 0; t < n.length; t++)
    wd.add(n[t]);
  for (var a of Zl)
    a(n);
}
let ic = null;
function Ql(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  ic = n;
  var l = 0, i = ic === n && n[ao];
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
    Sf(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = Qt, g = Kt;
    Ia(null), ar(null);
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
      n[ao] = t, delete n.currentTarget, Ia(d), ar(g);
    }
  }
}
const Bv = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function Hv(n) {
  return (
    /** @type {string} */
    Bv?.createHTML(n) ?? n
  );
}
function bd(n) {
  var t = Av("template");
  return t.innerHTML = Hv(n.replaceAll("<!>", "<!---->")), t.content;
}
function Fs(n, t) {
  var a = (
    /** @type {Effect} */
    Kt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(n, t) {
  var a = (t & Du) !== 0, r = (t & ev) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = bd(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ vr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || nd ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ vr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Fs(i, c);
    } else
      Fs(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function qv(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & Du) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        bd(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ vr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ vr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ vr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ vr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ vr(u)
      ), g = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Fs(d, g);
    } else
      Fs(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function Qn(n, t) {
  return /* @__PURE__ */ qv(n, t, "svg");
}
function fn(n = "") {
  {
    var t = mr(n + "");
    return Fs(t, t), t;
  }
}
function na() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = mr();
  return n.append(t, a), Fs(t, a), n;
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
function Uv(n, t) {
  return Wv(n, t);
}
const Ro = /* @__PURE__ */ new Map();
function Wv(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Ev();
  var c = void 0, u = zv(() => {
    var d = a ?? t.appendChild(mr());
    vv(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (w) => {
        jt({});
        var k = (
          /** @type {ComponentContext} */
          Zn
        );
        o && (k.c = o), s && (r.$$events = s), $l = l, c = n(w, r) || {}, $l = !0, Ft();
      },
      i
    );
    var g = /* @__PURE__ */ new Set(), h = (w) => {
      for (var k = 0; k < w.length; k++) {
        var b = w[k];
        if (!g.has(b)) {
          g.add(b);
          var m = jv(b);
          for (const E of [t, document]) {
            var y = Ro.get(E);
            y === void 0 && (y = /* @__PURE__ */ new Map(), Ro.set(E, y));
            var S = y.get(b);
            S === void 0 ? (E.addEventListener(b, Ql, { passive: m }), y.set(b, 1)) : y.set(b, S + 1);
          }
        }
      }
    };
    return h(ul(wd)), Zl.add(h), () => {
      for (var w of g)
        for (const m of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            Ro.get(m)
          ), b = (
            /** @type {number} */
            k.get(w)
          );
          --b == 0 ? (m.removeEventListener(w, Ql), k.delete(w), k.size === 0 && Ro.delete(m)) : k.set(w, b);
        }
      Zl.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Yv.set(c, u), c;
}
let Yv = /* @__PURE__ */ new WeakMap();
class vl {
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
        Zo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Zo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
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
            Ai(l, u), u.append(mr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            ma(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), ls(l, i, !1)) : i();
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
      Yt
    ), s = sd();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = mr();
        o.append(l), this.#t.set(t, {
          effect: za(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          za(() => a(this.anchor))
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
  var r = new vl(n), s = a ? yr : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Ks(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Kv = Symbol("NaN");
function po(n, t, a) {
  var r = new vl(n);
  Ks(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Kv), r.ensure(s, a);
  });
}
function Ha(n, t) {
  return t;
}
function Gv(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let g = t[i];
    ls(
      g,
      () => {
        if (o) {
          if (o.pending.delete(g), o.done.add(g), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            ei(n, ul(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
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
      Tv(d), d.append(u), n.items.clear();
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
      o.f |= er;
      const l = document.createDocumentFragment();
      Ai(o, l);
    } else
      ma(t[s], a);
  }
}
var cc;
function _t(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & Iu) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(mr());
  }
  var d = null, g = /* @__PURE__ */ _o(() => {
    var E = a();
    return (
      /** @type {V[]} */
      cl(E) ? E : E == null ? [] : ul(E)
    );
  }), h, w = /* @__PURE__ */ new Map(), k = !0;
  function b(E) {
    (S.effect.f & ba) === 0 && (S.pending.delete(E), S.fallback = d, Xv(S, h, l, t, r), d !== null && (h.length === 0 ? (d.f & er) === 0 ? Zo(d) : (d.f ^= er, ro(d, null, l)) : ls(d, () => {
      d = null;
    })));
  }
  function m(E) {
    S.pending.delete(E);
  }
  var y = Ks(() => {
    h = /** @type {V[]} */
    e(g);
    for (var E = h.length, A = /* @__PURE__ */ new Set(), C = (
      /** @type {Batch} */
      Yt
    ), T = sd(), P = 0; P < E; P += 1) {
      var j = h[P], D = r(j, P), O = k ? null : i.get(D);
      O ? (O.v && Ds(O.v, j), O.i && Ds(O.i, P), T && C.unskip_effect(O.e)) : (O = Vv(
        i,
        k ? l : cc ??= mr(),
        j,
        D,
        P,
        s,
        t,
        a
      ), k || (O.e.f |= er), i.set(D, O)), A.add(D);
    }
    if (E === 0 && o && !d && (k ? d = za(() => o(l)) : (d = za(() => o(cc ??= mr())), d.f |= er)), E > A.size && Cf(), !k)
      if (w.set(C, A), T) {
        for (const [B, L] of i)
          A.has(B) || C.skip_effect(L.e);
        C.oncommit(b), C.ondiscard(m);
      } else
        b(C);
    e(g);
  }), S = { effect: y, items: i, pending: w, outrogroups: null, fallback: d };
  k = !1;
}
function $s(n) {
  for (; n !== null && (n.f & Na) === 0; )
    n = n.next;
  return n;
}
function Xv(n, t, a, r, s) {
  var o = (r & Yf) !== 0, l = t.length, i = n.items, c = $s(n.effect.first), u, d = null, g, h = [], w = [], k, b, m, y;
  if (o)
    for (y = 0; y < l; y += 1)
      k = t[y], b = s(k, y), m = /** @type {EachItem} */
      i.get(b).e, (m.f & er) === 0 && (m.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(m));
  for (y = 0; y < l; y += 1) {
    if (k = t[y], b = s(k, y), m = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const O of n.outrogroups)
        O.pending.delete(m), O.done.delete(m);
    if ((m.f & ia) !== 0 && (Zo(m), o && (m.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & er) !== 0)
      if (m.f ^= er, m === c)
        ro(m, null, a);
      else {
        var S = d ? d.next : c;
        m === n.effect.last && (n.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), Ar(n, d, m), Ar(n, m, S), ro(m, S, a), d = m, h = [], w = [], c = $s(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (h.length < w.length) {
          var E = w[0], A;
          d = E.prev;
          var C = h[0], T = h[h.length - 1];
          for (A = 0; A < h.length; A += 1)
            ro(h[A], E, a);
          for (A = 0; A < w.length; A += 1)
            u.delete(w[A]);
          Ar(n, C.prev, T.next), Ar(n, d, C), Ar(n, T, E), c = E, d = T, y -= 1, h = [], w = [];
        } else
          u.delete(m), ro(m, c, a), Ar(n, m.prev, m.next), Ar(n, m, d === null ? n.effect.first : d.next), Ar(n, d, m), d = m;
        continue;
      }
      for (h = [], w = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), w.push(c), c = $s(c.next);
      if (c === null)
        continue;
    }
    (m.f & er) === 0 && h.push(m), d = m, c = $s(m.next);
  }
  if (n.outrogroups !== null) {
    for (const O of n.outrogroups)
      O.pending.size === 0 && (ei(n, ul(O.done)), n.outrogroups?.delete(O));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var P = [];
    if (u !== void 0)
      for (m of u)
        (m.f & ia) === 0 && P.push(m);
    for (; c !== null; )
      (c.f & ia) === 0 && c !== n.fallback && P.push(c), c = $s(c.next);
    var j = P.length;
    if (j > 0) {
      var D = (r & Iu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (y = 0; y < j; y += 1)
          P[y].nodes?.a?.measure();
        for (y = 0; y < j; y += 1)
          P[y].nodes?.a?.fix();
      }
      Gv(n, P, D);
    }
  }
  o && qa(() => {
    if (g !== void 0)
      for (m of g)
        m.nodes?.a?.apply();
  });
}
function Vv(n, t, a, r, s, o, l, i) {
  var c = (l & Uf) !== 0 ? (l & Kf) === 0 ? /* @__PURE__ */ kv(a, !1, !1) : us(a) : null, u = (l & Wf) !== 0 ? us(s) : null;
  return {
    v: c,
    i: u,
    e: za(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function ro(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & er) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ bo(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Ar(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function So(n, t, ...a) {
  var r = new vl(n);
  Ks(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, yr);
}
function Jv(n, t, a) {
  var r = new vl(n);
  Ks(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, yr);
}
const Zv = () => performance.now(), hr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Zv(),
  tasks: /* @__PURE__ */ new Set()
};
function yd() {
  const n = hr.now();
  hr.tasks.forEach((t) => {
    t.c(n) || (hr.tasks.delete(t), t.f());
  }), hr.tasks.size !== 0 && hr.tick(yd);
}
function Qv(n) {
  let t;
  return hr.tasks.size === 0 && hr.tick(yd), {
    promise: new Promise((a) => {
      hr.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      hr.tasks.delete(t);
    }
  };
}
function Po(n, t) {
  rr(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function $v(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function uc(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = $v(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const eh = (n) => n;
function th(n, t, a) {
  var r = (
    /** @type {Effect} */
    Kt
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
        i = Qo(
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
function ya(n, t, a, r) {
  var s = (n & Zf) !== 0, o = (n & Qf) !== 0, l = s && o, i = (n & $f) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, g = t.style.overflow, h, w;
  function k() {
    return rr(() => u ??= a()(t, r?.() ?? /** @type {P} */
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
      o || h?.abort(), h = Qo(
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
      t.inert = !0, w = Qo(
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
  }, m = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Kt
  );
  if ((m.nodes.t ??= []).push(b), s && $l) {
    var y = i;
    if (!y) {
      for (var S = (
        /** @type {Effect | null} */
        m.parent
      ); S && (S.f & yr) !== 0; )
        for (; (S = S.parent) && (S.f & Ca) === 0; )
          ;
      y = !S || (S.f & fs) !== 0;
    }
    y && Ys(() => {
      mn(() => b.in());
    });
  }
}
function Qo(n, t, a, r, s, o) {
  var l = r === 1;
  if (Ms(t)) {
    var i, c = !1;
    return qa(() => {
      if (!c) {
        var y = t({ direction: l ? "in" : "out" });
        i = Qo(n, y, a, r, s, o);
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
  const { delay: u = 0, css: d, tick: g, easing: h = eh } = t;
  var w = [];
  if (l && a === void 0 && (g && g(0, 1), d)) {
    var k = uc(d(0, 1));
    w.push(k, k);
  }
  var b = () => 1 - r, m = n.animate(w, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var y = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - y, E = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), A = [];
    if (E > 0) {
      var C = !1;
      if (d)
        for (var T = Math.ceil(E / 16.666666666666668), P = 0; P <= T; P += 1) {
          var j = y + S * h(P / T), D = uc(d(j, 1 - j));
          A.push(D), C ||= D.overflow === "hidden";
        }
      C && (n.style.overflow = "hidden"), b = () => {
        var O = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return y + S * h(O / E);
      }, g && Qv(() => {
        if (m.playState !== "running") return !1;
        var O = b();
        return g(O, 1 - O), !0;
      });
    }
    m = n.animate(A, { duration: E, fill: "forwards" }), m.onfinish = () => {
      b = () => r, g?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = Zt);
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
function Pn(n, t, a) {
  Ys(() => {
    var r = mn(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function xd(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = xd(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function nh() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = xd(n)) && (r && (r += " "), r += t);
  return r;
}
function hl(n) {
  return typeof n == "object" ? nh(n) : n ?? "";
}
const dc = [...` 	
\r\f \v\uFEFF`];
function ah(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || dc.includes(r[l - 1])) && (i === r.length || dc.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function fc(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function rh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += fc(r)), s && (a += fc(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ge(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Kl]
  );
  if (l !== a || l === void 0) {
    var i = ah(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Kl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function kl(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Xt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[Gl]
  );
  if (s !== t) {
    var o = rh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Gl] = t;
  } else r && (Array.isArray(r) ? (kl(n, a?.[0], r[0]), kl(n, a?.[1], r[1], "important")) : kl(n, a, r));
  return r;
}
function so(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!cl(t))
      return av();
    for (var r of n.options)
      r.selected = t.includes(vc(r));
    return;
  }
  for (r of n.options) {
    var s = vc(r);
    if (Mv(s, t)) {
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
  }), yo(() => {
    t.disconnect();
  });
}
function vc(n) {
  return "__value" in n ? n.__value : n.value;
}
const sh = Symbol("is custom element"), oh = Symbol("is html"), lh = zf ? "progress" : "PROGRESS";
function gr(n, t) {
  var a = Ri(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== lh) || (n.value = t ?? "");
}
function ih(n, t) {
  var a = Ri(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ve(n, t, a, r) {
  var s = Ri(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Pf] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && ch(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function Ri(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[Lu] ??= {
      [sh]: n.nodeName.includes("-"),
      [oh]: n.namespaceURI === tv
    }
  );
}
var hc = /* @__PURE__ */ new Map();
function ch(n) {
  var t = n.getAttribute("is") || n.nodeName, a = hc.get(t);
  if (a) return a;
  hc.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = Mf(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = _i(s);
  }
  return a;
}
function ds(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Yu(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = Sl(n) ? Ml(o) : o, a(o), Yt !== null && r.add(Yt), await Ir(), o !== (o = t())) {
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
  mn(t) == null && n.value && (a(Sl(n) ? Ml(n.value) : n.value), Yt !== null && r.add(Yt)), xo(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Yt
      );
      if (r.has(o))
        return;
    }
    Sl(n) && s === Ml(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function uh(n, t, a = t) {
  Yu(n, "change", (r) => {
    var s = r ? n.defaultChecked : n.checked;
    a(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  mn(t) == null && a(n.checked), xo(() => {
    var r = t();
    n.checked = !!r;
  });
}
function Sl(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function Ml(n) {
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
var dh = /* @__PURE__ */ new Pi({
  box: "border-box"
});
function Dr(n, t, a) {
  var r = dh.observe(n, () => a(n[t]));
  Ys(() => (mn(() => a(n[t])), r));
}
function El(n, t) {
  return n === t || n?.[Lr] === t;
}
function Yn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Zn.r
  ), o = (
    /** @type {Effect} */
    Kt
  );
  return Ys(() => {
    var l, i;
    return xo(() => {
      l = i, i = [], mn(() => {
        El(a(...i), n) || (t(n, ...i), l && El(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Yl; )
        c = c.parent;
      const u = () => {
        i && El(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function fh(n, t, a = t) {
  var r = n === "x", s = () => rr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  xo(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Ys(s), yo(() => {
    removeEventListener("scroll", s);
  });
}
function kd(n, t) {
  dv(window, ["resize"], () => rr(() => t(window[n])));
}
const vh = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ms(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      Ms(s) && (s = s());
      const o = Or(s, t);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ms(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = Or(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Lr || t === Cu) return !1;
    for (let a of n.props)
      if (Ms(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (Ms(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function hh(...n) {
  return new Proxy({ props: n }, vh);
}
function ae(n, t, a, r) {
  var s = !0, o = (a & Vf) !== 0, l = (a & Jf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ ho(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? mn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let g;
  if (o) {
    var h = Lr in n || Cu in n;
    g = Or(n, t)?.set ?? (h && t in n ? (A) => n[t] = A : void 0);
  }
  var w, k = !1;
  o ? [w, k] = cv(() => (
    /** @type {V} */
    n[t]
  )) : w = /** @type {V} */
  n[t], w === void 0 && r !== void 0 && (w = d(), g && (jf(), g(w)));
  var b;
  if (b = () => {
    var A = (
      /** @type {V} */
      n[t]
    );
    return A === void 0 ? d() : (c = !0, A);
  }, (a & Xf) === 0)
    return b;
  if (g) {
    var m = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(A, C) {
        return arguments.length > 0 ? ((!C || m || k) && g(C ? b() : A), A) : b();
      })
    );
  }
  var y = !1, S = ((a & Gf) !== 0 ? ho : _o)(() => (y = !1, b()));
  o && e(S);
  var E = (
    /** @type {Effect} */
    Kt
  );
  return (
    /** @type {() => V} */
    (function(A, C) {
      if (arguments.length > 0) {
        const T = C ? e(S) : o ? qt(A) : A;
        return p(S, T), y = !0, i !== void 0 && (i = T), A;
      }
      return xr && y || (E.f & ba) !== 0 ? S.v : e(S);
    })
  );
}
function _n(n) {
  Zn === null && Nu(), zt(() => {
    const t = mn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function gh(n) {
  Zn === null && Nu(), _n(() => () => mn(n));
}
const ph = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(ph);
const ti = "http://www.w3.org/2000/svg", Zr = {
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
}, pr = {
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
}, mh = [
  { dark: "tint", light: "tintLight", base: Zr },
  { dark: "sheet", light: "sheetLight", base: pr },
  { dark: "control", light: "controlLight", base: pr },
  { dark: "ink", light: "inkLight", base: pr },
  { dark: "tally", light: "tallyLight", base: pr },
  { dark: "tallyInk", light: "tallyInkLight", base: pr }
], ni = /* @__PURE__ */ new Set();
let Oa = { ...pr };
function wh() {
  return Oa;
}
function Tl(n) {
  Oa = yh(n), zi();
  for (const t of ni) t(Oa);
  return Oa;
}
function _h(n) {
  return ni.add(n), () => ni.delete(n);
}
function oo(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function bh(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: qn(oo(n.r, t.r), 0, 255),
    g: qn(oo(n.g, t.g), 0, 255),
    b: qn(oo(n.b, t.b), 0, 255),
    a: qn(oo(n.a, t.a), 0, 1)
  };
}
function yh(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(pr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = bh(t[r], s) : a[r] = oo(t[r], s);
  return a;
}
function Aa({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${An(r, 3)})`;
}
function An(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function gc(n, t) {
  const a = 0.4 + qn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - qn(t, 0, 100) / 100) };
}
function pc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? qn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return qn(o ** (0.1 + qn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const xh = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function kh(n, t, a) {
  const r = qn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let w = 0; w <= u; w++) {
    const k = w / u * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const g = [], h = (w, k, b, m) => {
    let y = Math.atan2(w, -k);
    y < 0 && (y += Math.PI * 2);
    let S = Math.atan2(m, b);
    S < 0 && (S += Math.PI * 2);
    const E = An(pc(S, a), 3);
    g.push(`rgba(255, 255, 255, ${E}) ${An(y / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [w, k, b] of xh)
    for (let m = 0; m <= u; m++) {
      const [y, S] = d[b ? u - m : m];
      h(w * (i + y), k * (c + S), w * y ** (r - 1), -k * S ** (r - 1));
    }
  return g.push(`rgba(255, 255, 255, ${An(pc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
}
function zi() {
  const n = Oa, t = document.documentElement.style, a = gc(n.refFresnelRange, n.refFresnelHardness), r = gc(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${An(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${An(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Aa(n.tint)), t.setProperty("--glass-tint-light", Aa(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Aa(n.sheet)), t.setProperty("--glass-tint-sheet-light", Aa(n.sheetLight)), t.setProperty("--glass-ctl-dark", Aa(n.control)), t.setProperty("--glass-ctl-light", Aa(n.controlLight)), t.setProperty("--glass-text-dark", Aa(n.ink)), t.setProperty("--glass-text-light", Aa(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Aa(n.tally)), t.setProperty("--glass-tint-tally-light", Aa(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Aa(n.tallyInk)), t.setProperty("--glass-text-tally-light", Aa(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${An(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${An(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${An(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${An(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${An(n.shadowX)}px ${An(-n.shadowY)}px ${An(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(An(qn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${An(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(An(Math.log2(qn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${An(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${An(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${An(qn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${An(r.width)}px`), t.setProperty("--glass-glare-blur", `${An(r.blur)}px`);
}
function qn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function Sh(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Mh = 0.75;
function Eh(n, t, a) {
  const r = n / 2, s = t / 2, o = qn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, w) => Sh(h - r, w - s, r, s, l, o), d = 256, g = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const w = 1 - h / d, k = Math.asin(qn(w * w, 0, 1)), b = Math.asin(qn(Math.sin(k) / c, 0, 1));
    g[h] = Math.tan(k - b) * i;
  }
  return (h, w) => {
    const k = Math.max(-u(h, w), Mh);
    if (k >= i) return null;
    const b = g[Math.round(k / i * d)];
    if (b === 0) return null;
    const m = 0.75, y = u(h + m, w) - u(h - m, w), S = u(h, w + m) - u(h, w - m), E = Math.hypot(y, S);
    if (E === 0) return null;
    const A = -b / E;
    return { dx: y * A, dy: S * A };
  };
}
function Th(n, t, a, r) {
  const s = Math.round(n * a), o = Math.round(t * a), l = document.createElement("canvas");
  l.width = s, l.height = o;
  const i = l.getContext("2d", { willReadFrequently: !0 }), c = i.createImageData(s, o), u = c.data, d = s * o, g = new Float32Array(d), h = new Float32Array(d);
  let w = 0;
  for (let b = 0; b < o; b++)
    for (let m = 0; m < s; m++) {
      const y = r((m + 0.5) / a, (b + 0.5) / a);
      if (!y) continue;
      const S = b * s + m;
      g[S] = y.dx, h[S] = y.dy;
      const E = Math.hypot(y.dx, y.dy);
      E > w && (w = E);
    }
  const k = w > 0 ? 127 / w : 0;
  for (let b = 0; b < d; b++) {
    const m = b * 4;
    u[m] = 128 + qn(Math.round(g[b] * k), -127, 127), u[m + 1] = 128 + qn(Math.round(h[b] * k), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: w * 2 };
}
const Al = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Rl(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${An(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const Ah = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let bs = null, Rh = 0;
function Ph() {
  if (bs) return bs;
  const n = document.createElementNS(ti, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), bs = document.createElementNS(ti, "defs"), n.appendChild(bs), document.body.appendChild(n), bs.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Ah}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, bs;
}
function zn(n) {
  const t = `glass-refract-${++Rh}`, a = document.createElementNS(ti, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Ph().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const g = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", Oa.blurEdge ? "" : d), n.style.setProperty("--glass-post", Oa.blurEdge ? d : "");
  }
  function w() {
    const C = getComputedStyle(n), T = C.borderTopLeftRadius, P = Number.parseFloat(C.getPropertyValue("--glass-roundness"));
    return {
      ...Oa,
      shapeRadius: T.endsWith("px") ? Number.parseFloat(T) : Oa.shapeRadius,
      shapeRoundness: P ? 2 ** P : Oa.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", kh(r, s, w()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const C = w(), T = Th(r, s, o, Eh(r, s, C)), P = C.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${T.url}" result="map"/>` + Rl(T.scale * (1 + P), Al[0], "r") + Rl(T.scale, Al[1], "g") + Rl(T.scale * (1 - P), Al[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const j = getComputedStyle(n).backdropFilter.includes("url(");
    j || (d = "", h()), n.classList.toggle("bends", j), u = c.map((D) => Oa[D]).join(" ");
  }
  function m() {
    g || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const y = new ResizeObserver(([C]) => {
    const T = C.borderBoxSize?.[0], P = T ? { w: Math.round(T.inlineSize), h: Math.round(T.blockSize) } : { w: Math.round(C.contentRect.width), h: Math.round(C.contentRect.height) };
    P.w === r && P.h === s || (r = P.w, s = P.h, k(), m());
  });
  y.observe(n);
  let S = null;
  function E() {
    S?.removeEventListener("change", E), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", E), m();
  }
  E();
  const A = _h(() => {
    k(), c.map((C) => Oa[C]).join(" ") !== u ? m() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), A(), y.disconnect(), S.removeEventListener("change", E), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
const Sd = "photos.theme", Md = "dark", zh = { dark: "#000000", light: "#ffffff" };
function Ed(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", zh[n]), n;
}
function Oi() {
  return document.documentElement.dataset.theme === "light" ? "light" : Md;
}
function Oh() {
  const n = localStorage.getItem(Sd);
  return Ed(n === "dark" || n === "light" ? n : Md);
}
function Ci(n) {
  return localStorage.setItem(Sd, n), Ed(n);
}
var Ch = /* @__PURE__ */ Qn('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Lh = /* @__PURE__ */ Qn('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Nh = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function ai(n, t) {
  jt(t, !0);
  let a = /* @__PURE__ */ J(qt(Oi()));
  const r = /* @__PURE__ */ U(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Nh(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Ch();
      _(u, d);
    }, c = (u) => {
      var d = Lh();
      _(u, d);
    };
    W(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  I(() => {
    ve(s, "title", e(r)), ve(s, "aria-label", e(r));
  }), V("click", s, () => p(a, Ci(e(a) === "dark" ? "light" : "dark"), !0)), _(n, s), Ft();
}
Ht(["click"]);
var Ih = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), Dh = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Mo(n, t) {
  jt(t, !0);
  let a = ae(t, "title", 3, "Add photos"), r = ae(t, "children", 3, void 0), s = ae(t, "wide", 3, !1), o = ae(t, "height", 15, 0);
  var l = Dh();
  let i;
  var c = f(l), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  {
    var w = (y) => {
      var S = na(), E = Ke(S);
      So(E, r), _(y, S);
    }, k = (y) => {
      var S = Ih(), E = f(S);
      I(() => N(E, a())), _(y, S);
    };
    W(h, (y) => {
      r() ? y(w) : y(k, -1);
    });
  }
  var b = v(g, 2), m = f(b);
  ai(m, {}), Pn(c, (y) => zn?.(y)), Ys(() => Dr(c, "clientHeight", o)), I(() => i = Ge(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), V("click", d, () => location.assign("/")), _(n, l), Ft();
}
Ht(["click"]);
const jh = (n) => `lists-${n}`, Fh = "X-Keep", Bh = "X-Stay", gl = 1 / 0, Eo = (n) => n === gl ? "full" : String(n), Td = (n) => n === "full" ? gl : Number(n), Hh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function qh(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function Uh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function Wh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: gl, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Yh(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const zs = [768, 1536], Ad = 0.9, pn = globalThis.document?.documentElement.dataset.hosted !== void 0, as = globalThis.document?.documentElement.dataset.hosted === "out", Li = /* @__PURE__ */ new Set();
function Kh(n = []) {
  for (const t of n) Li.add(t);
}
const Ni = (n, t) => `/${n}/${t}.webp${Li.has(t) ? "?hidden" : ""}`, Ts = (n, t = pn) => t ? `/p/384/${n}` : Ni("t", n), mc = (n, t = pn) => t ? `/p/160/${n}` : Ni("t", n), Qr = (n) => zs.find((t) => n * Ad <= t) ?? zs[zs.length - 1], $o = (n, t = 1 / 0, a = pn) => a ? `/p/${Qr(t)}/${n}` : Ni(Qr(t) === zs[0] ? "m" : "d", n), Rd = zs[zs.length - 1], Gh = (n) => n * Ad > Rd, Xh = (n, t = pn) => t ? `/p/full/${n}` : `/x/${n}.avif${Li.has(n) ? "?hidden" : ""}`;
function Vh(n) {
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
const ri = (n, t = {}) => n + Vh(t);
async function la(n, t = {}) {
  const a = await fetch(ri(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Kh(r.hidden), r;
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
function wc(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Wt = {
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
  counts: (n, t) => la("/api/triage/counts", { ...wc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => la("/api/triage/files"),
  screen: (n, t = {}) => la("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => la("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => la("/api/triage/page", { ...wc(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => la("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => ga("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => ga("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => ga("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => ga("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => la("/api/people"),
  faces: (n) => la("/api/people/faces", n),
  name: (n) => ga("/api/people", n),
  // The grid's, on both sites: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => ga("/api/people/in", { photos: n }),
  notIn: (n, t) => ga("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => ga("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => la("/api/out", n),
  hide: (n, t) => ga("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => ga("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => ga("/api/take-out", { photos: n, out: t }),
  // The hosted site's: who else may see some of it, how many photographs some people are in, and a change.
  accounts: () => la("/api/accounts"),
  accountPhotos: (n) => la("/api/accounts/count", { person: n }),
  account: (n) => ga("/api/accounts", n),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [Bh]: "1" } : {} });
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
  rebuildStatus: () => la("/api/triage/rebuild")
};
function Jh() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Pd(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const _c = ["B", "KB", "MB", "GB", "TB"];
function aa(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < _c.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${_c[a]}`;
}
function ft(n) {
  return (Number(n) || 0).toLocaleString();
}
const Zh = "bdfghjkmnprstvwz", Qh = "aeiou", bc = 5;
function yc(n = (t) => crypto.getRandomValues(new Uint32Array(t))) {
  const t = (r) => Zh[r % 16] + Qh[Math.floor(r / 16) % 5], a = Array.from(n(bc * 2), t);
  return Array.from({ length: bc }, (r, s) => a[2 * s] + a[2 * s + 1]).join("-");
}
function $h(n, t) {
  const a = t.filter((r) => n.includes(r.id)).map((r) => r.name);
  return a.length < 2 ? a[0] ?? "" : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
}
const xc = (
  /** @type {const} */
  [["day", 86400], ["hour", 3600], ["minute", 60]]
);
function eg(n, t) {
  const a = t - n, [r, s] = xc.find(([, o]) => a >= o) ?? xc[2];
  return a < 360 ? "just now" : new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-Math.floor(a / s), r);
}
const tg = (n, t) => `${n}
Password: ${t}`;
function kc({ message: n }, t) {
  return / 409 \(password\)/.test(n) ? "That password is already used here. Choose another one." : / 409 \(full\)/.test(n) ? "There is no room for more accounts. Remove one first." : / 400 \(password\)/.test(n) ? `A password has at least ${t} characters, and not the same few over and over.` : / 400 \(name\)/.test(n) ? "Give the account a name of up to 60 characters." : / 400 \(people\)/.test(n) ? "Somebody you chose is no longer named. Load the page again." : / 400 \(id\)/.test(n) ? "That account is no longer there. Load the page again." : / 400 \(session\)/.test(n) ? "That device is no longer signed in. Load the page again." : / 503 /.test(n) ? "The site is busy. Try again in a moment." : `That did not work: ${n}`;
}
var ng = /* @__PURE__ */ M("<button>Sign out</button>"), ag = /* @__PURE__ */ M('<li class="svelte-a2hlo7"><span class="svelte-a2hlo7"> <small class="svelte-a2hlo7"> </small></span> <!></li>'), rg = /* @__PURE__ */ M('<button class="all svelte-a2hlo7"> </button>'), sg = /* @__PURE__ */ M('<ul class="svelte-a2hlo7"></ul> <!>', 1), og = /* @__PURE__ */ M('<p class="svelte-a2hlo7">Not signed in anywhere.</p>');
function Sc(n, t) {
  jt(t, !0);
  let a = ae(t, "busy", 3, !1);
  const r = Date.now() / 1e3, s = /* @__PURE__ */ U(() => t.devices.filter((g) => !g.here)), o = /* @__PURE__ */ U(() => [
    ...t.devices.filter((g) => g.here),
    ...e(s)
  ]), l = (g) => new Date(g * 1e3).toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  var i = na(), c = Ke(i);
  {
    var u = (g) => {
      var h = sg(), w = Ke(h);
      _t(w, 21, () => e(o), (m) => m.id, (m, y) => {
        var S = ag(), E = f(S), A = f(E), C = v(A), T = f(C), P = v(E, 2);
        {
          var j = (D) => {
            var O = ng();
            I(() => {
              O.disabled = a(), ve(O, "aria-label", `Sign out ${(e(y).device || "the unknown device") ?? ""}`);
            }), V("click", O, () => t.onend(e(y))), _(D, O);
          };
          W(P, (D) => {
            e(y).here || D(j);
          });
        }
        I(
          (D, O) => {
            N(A, `${(e(y).device || "Unknown device") ?? ""} `), N(T, `${D ?? ""} · signed in ${O ?? ""}`);
          },
          [
            () => e(y).here ? "This device" : `Last used ${eg(e(y).used, r)}`,
            () => l(e(y).started)
          ]
        ), _(m, S);
      });
      var k = v(w, 2);
      {
        var b = (m) => {
          var y = rg(), S = f(y);
          I(() => {
            y.disabled = a(), N(S, e(s).length < t.devices.length ? "Sign out all other devices" : "Sign out everywhere");
          }), V("click", y, function(...E) {
            t.onendall?.apply(this, E);
          }), _(m, y);
        };
        W(k, (m) => {
          e(s).length > 1 && m(b);
        });
      }
      _(g, h);
    }, d = (g) => {
      var h = og();
      _(g, h);
    };
    W(c, (g) => {
      t.devices.length ? g(u) : g(d, -1);
    });
  }
  _(n, i), Ft();
}
Ht(["click"]);
const Mc = 40;
function lg(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const tr = (n) => n.trim().split(/\s+/).join(" ");
function ig(n, t, a, r) {
  return r.size ? { action: "name", name: tr(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: tr(n), grp: t.grp };
}
const cg = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function ug(n) {
  return cg.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function Ec(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function si(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var dg = /* @__PURE__ */ M('<button type="button"> <span class="svelte-1wjmhws"> </span></button>'), fg = /* @__PURE__ */ M(' <a target="_blank" rel="noopener" class="svelte-1wjmhws">Look through them</a>', 1), vg = /* @__PURE__ */ M('<p class="failed svelte-1wjmhws" role="alert"> </p>'), hg = /* @__PURE__ */ M('<form autocomplete="off" class="svelte-1wjmhws"><label class="field svelte-1wjmhws"><span class="svelte-1wjmhws">Name</span> <input placeholder="Who it is for" maxlength="60" autocomplete="off" class="svelte-1wjmhws"/></label> <fieldset class="svelte-1wjmhws"><legend class="svelte-1wjmhws">Photos of</legend> <div class="people svelte-1wjmhws"></div> <label class="check svelte-1wjmhws"><input type="checkbox" class="svelte-1wjmhws"/> <span> <small class="svelte-1wjmhws">Some of these can be photos of somebody else.</small></span></label> <p aria-live="polite" class="svelte-1wjmhws"><!></p></fieldset> <label class="field svelte-1wjmhws"><span class="svelte-1wjmhws"> </span> <span class="with svelte-1wjmhws"><input class="mono svelte-1wjmhws" name="account-password" maxlength="1024" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="long"/> <button type="button" class="svelte-1wjmhws">Suggest</button></span></label> <p id="long"> </p> <!> <div class="row svelte-1wjmhws"><button class="go svelte-1wjmhws"> </button> <button type="button" class="svelte-1wjmhws">Cancel</button></div></form>');
function Tc(n, t) {
  jt(t, !0);
  let a = ae(t, "account", 3, null), r = ae(t, "busy", 3, !1), s = ae(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ J(qt(o?.name ?? "")), i = /* @__PURE__ */ J(qt(o?.people.filter((Z) => t.people.some((we) => we.id === Z)) ?? [])), c = /* @__PURE__ */ J(qt(o?.unsure ?? !1)), u = /* @__PURE__ */ J(qt(o ? "" : yc())), d = /* @__PURE__ */ J(
    null
    // how many photographs that is: `{sure, all}`
  );
  const g = /* @__PURE__ */ U(() => e(i).join(",")), h = /* @__PURE__ */ U(() => e(u) !== "" && e(u).length < t.shortest), w = /* @__PURE__ */ U(() => tr(e(l)) && e(i).length && !e(h) && (o || e(u))), k = (Z) => `${ft(Z)} ${Z === 1 ? "photo" : "photos"}`;
  zt(() => {
    const Z = e(g);
    if (p(d, null), !Z) return;
    let we = !0;
    return Wt.accountPhotos(Z).then(
      (ce) => we && p(d, ce),
      () => {
      }
      // the number is only not shown
    ), () => we = !1;
  });
  const b = (Z) => p(
    i,
    e(i).includes(Z) ? e(i).filter((we) => we !== Z) : [...e(i), Z],
    !0
  );
  function m(Z) {
    Z.preventDefault(), !(!e(w) || r()) && t.onsave({
      ...o && { id: o.id },
      name: tr(e(l)),
      people: e(i),
      unsure: e(c),
      ...e(u) && { password: e(u) }
    });
  }
  var y = hg(), S = f(y), E = v(f(S), 2);
  fl(E, !o);
  var A = v(S, 2), C = v(f(A), 2);
  _t(C, 21, () => t.people, (Z) => Z.id, (Z, we) => {
    const ce = /* @__PURE__ */ U(() => e(i).includes(e(we).id));
    var me = dg();
    let Je;
    var et = f(me), De = v(et), Oe = f(De);
    I(
      (Ze) => {
        ve(me, "aria-pressed", e(ce)), Je = Ge(me, 1, "svelte-1wjmhws", null, Je, { on: e(ce) }), N(et, e(we).name), N(Oe, Ze);
      },
      [
        () => ft(e(c) ? e(we).all : e(we).sure)
      ]
    ), V("click", me, () => b(e(we).id)), _(Z, me);
  });
  var T = v(C, 2), P = f(T), j = v(P, 2), D = f(j), O = v(T, 2), B = f(O);
  {
    var L = (Z) => {
      var we = fn("Choose one or more people. A photo is shown if any of them is in it.");
      _(Z, we);
    }, q = (Z) => {
      var we = fg(), ce = Ke(we), me = v(ce);
      I(
        (Je) => {
          N(ce, `They will see ${Je ?? ""}. `), ve(me, "href", `/?person=${e(g) ?? ""}`);
        },
        [
          () => k(e(c) ? e(d).all : e(d).sure)
        ]
      ), _(Z, we);
    }, F = (Z) => {
      var we = fn(" ");
      _(Z, we);
    };
    W(B, (Z) => {
      e(i).length ? e(d) ? Z(q, 1) : Z(F, -1) : Z(L);
    });
  }
  var te = v(A, 2), le = f(te), $ = f(le), se = v(le, 2), ge = f(se), G = v(ge, 2), K = v(te, 2);
  let ee;
  var X = f(K), be = v(K, 2);
  {
    var ye = (Z) => {
      var we = vg(), ce = f(we);
      I(() => N(ce, s())), _(Z, we);
    };
    W(be, (Z) => {
      s() && Z(ye);
    });
  }
  var ue = v(be, 2), fe = f(ue), pe = f(fe), He = v(fe, 2);
  I(
    (Z) => {
      N(D, `Include matches that are less sure${Z ?? ""} `), N($, o ? "New password" : "Password"), ve(ge, "placeholder", o ? "Unchanged" : ""), ee = Ge(K, 1, "svelte-1wjmhws", null, ee, { failed: e(h) }), N(X, `At least ${t.shortest ?? ""} characters${o && e(u) ? ". It signs them out everywhere, until they use the new one" : ""}.`), fe.disabled = !e(w) || r(), N(pe, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${ft(e(d).all - e(d).sure)} more` : ""
    ]
  ), Nt("submit", y, m), ds(E, () => e(l), (Z) => p(l, Z)), uh(P, () => e(c), (Z) => p(c, Z)), ds(ge, () => e(u), (Z) => p(u, Z)), V("click", G, () => p(u, yc(), !0)), V("click", He, function(...Z) {
    t.oncancel?.apply(this, Z);
  }), _(n, y), Ft();
}
Ht(["click"]);
var gg = /* @__PURE__ */ M('<p class="ended svelte-9lrgvc"> </p>'), pg = /* @__PURE__ */ M('<div role="status"><!></div>'), mg = /* @__PURE__ */ M('<p class="failed svelte-9lrgvc" role="alert"> </p>'), wg = /* @__PURE__ */ M('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To try it yourself, use a private window. Signing in as them here removes the photos kept on this device.</p></section>'), _g = /* @__PURE__ */ M('<p class="svelte-9lrgvc">Loading…</p>'), bg = /* @__PURE__ */ M('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), yg = /* @__PURE__ */ M("<button>New account</button>"), xg = /* @__PURE__ */ M('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!>', 1), kg = /* @__PURE__ */ M('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>Change</button> <button>Remove</button></div> <!> <!>', 1), Sg = /* @__PURE__ */ M('<li class="svelte-9lrgvc"><!></li>'), Mg = /* @__PURE__ */ M(
  `<!> <ul class="svelte-9lrgvc"><li class="svelte-9lrgvc"><div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc">You</strong><span class="svelte-9lrgvc">All your photos</span></div></div> <!> <!></li> <!></ul> <p class="after svelte-9lrgvc">A device you sign out can no longer load anything from the gallery. The photos it keeps are locked the next
      time it reaches the gallery. Until then, someone who can unlock the device can still see those.</p>`,
  1
), Eg = /* @__PURE__ */ M('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function Tg(n, t) {
  jt(t, !0);
  const a = (L, q = Zt) => {
    var F = pg(), te = f(F);
    {
      var le = ($) => {
        var se = gg(), ge = f(se);
        I(() => N(ge, e(u).said)), _($, se);
      };
      W(te, ($) => {
        e(u)?.id === q() && $(le);
      });
    }
    _(L, F);
  };
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(""), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), c = /* @__PURE__ */ J(!1), u = /* @__PURE__ */ J(null);
  const d = (L) => `${ft(L)} ${L === 1 ? "photo" : "photos"}`, g = location.origin;
  _n(async () => {
    try {
      p(r, await Wt.accounts());
    } catch (L) {
      p(s, kc(L, 0), !0);
    }
  });
  async function h(L) {
    if (e(o)) return !1;
    p(o, !0), p(s, "");
    try {
      return p(r, await Wt.account(L)), !0;
    } catch (q) {
      return p(s, kc(q, e(r).shortest), !0), !1;
    } finally {
      p(o, !1);
    }
  }
  async function w(L) {
    await h({ action: "save", ...L }) && (p(l, null), p(c, !1), p(i, L.password ? { name: L.name, password: L.password } : null), scrollTo(0, 0));
  }
  function k(L) {
    p(s, ""), p(u, null), p(i, null), p(l, L, !0);
  }
  async function b(L) {
    confirm(`Remove ${L.name}? They are signed out and their password stops working.`) && (p(i, null), p(u, null), await h({ action: "remove", id: L.id }));
  }
  async function m(L, q) {
    if (p(u, null), !await h({
      action: "sign-out",
      ...q ? { session: q.id } : L && { id: L.id }
    })) return;
    const F = q ? q.device || "The device" : L ? `${L.name}, on every device,` : "Every other device", te = L ? "Their password still works. To keep them out, change it or remove the account." : "Your password still works. If somebody else may know it, change it on your computer.";
    p(u, { id: L?.id ?? "", said: `${F} is signed out. ${te}` });
  }
  async function y() {
    try {
      await navigator.clipboard.writeText(tg(g, e(i).password)), p(c, !0);
    } catch {
      p(s, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var S = Eg(), E = Ke(S);
  Mo(E, { title: "Accounts" });
  var A = v(E, 2), C = f(A);
  {
    var T = (L) => {
      var q = mg(), F = f(q);
      I(() => N(F, e(s))), _(L, q);
    };
    W(C, (L) => {
      e(s) && !e(l) && L(T);
    });
  }
  var P = v(C, 2);
  {
    var j = (L) => {
      var q = wg(), F = f(q), te = f(F), le = v(F, 4), $ = v(f(le), 2), se = f($), ge = v($, 4), G = f(ge), K = v(le, 2), ee = f(K), X = f(ee), be = v(ee, 2);
      I(() => {
        N(te, `${e(i).name ?? ""} can sign in now`), N(se, g), N(G, e(i).password), N(X, e(c) ? "Copied" : "Copy both");
      }), V("click", ee, y), V("click", be, () => p(i, null)), _(L, q);
    };
    W(P, (L) => {
      e(i) && L(j);
    });
  }
  var D = v(P, 2);
  {
    var O = (L) => {
      var q = na(), F = Ke(q);
      {
        var te = (le) => {
          var $ = _g();
          _(le, $);
        };
        W(F, (le) => {
          e(s) || le(te);
        });
      }
      _(L, q);
    }, B = (L) => {
      var q = Mg(), F = Ke(q);
      {
        var te = (ee) => {
          var X = bg();
          _(ee, X);
        }, le = (ee) => {
          var X = xg(), be = Ke(X), ye = v(f(be), 2);
          {
            var ue = (He) => {
              var Z = yg();
              V("click", Z, () => k("new")), _(He, Z);
            };
            W(ye, (He) => {
              e(l) !== "new" && He(ue);
            });
          }
          var fe = v(be, 4);
          {
            var pe = (He) => {
              Tc(He, {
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
                oncancel: () => p(l, null)
              });
            };
            W(fe, (He) => {
              e(l) === "new" && He(pe);
            });
          }
          _(ee, X);
        };
        W(F, (ee) => {
          e(r).people.length ? ee(le, -1) : ee(te);
        });
      }
      var $ = v(F, 2), se = f($), ge = v(f(se), 2);
      Sc(ge, {
        get devices() {
          return e(r).devices;
        },
        get busy() {
          return e(o);
        },
        onend: (ee) => m(null, ee),
        onendall: () => m(null, null)
      });
      var G = v(ge, 2);
      a(G, () => "");
      var K = v(se, 2);
      _t(K, 17, () => e(r).accounts, (ee) => ee.id, (ee, X) => {
        var be = Sg(), ye = f(be);
        {
          var ue = (pe) => {
            Tc(pe, {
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
              oncancel: () => p(l, null)
            });
          }, fe = (pe) => {
            var He = kg(), Z = Ke(He), we = f(Z), ce = f(we), me = f(ce), Je = v(ce, 2), et = f(Je), De = v(we, 2), Oe = v(De, 2), Ze = v(Z, 2);
            Sc(Ze, {
              get devices() {
                return e(X).devices;
              },
              get busy() {
                return e(o);
              },
              onend: (We) => m(e(X), We),
              onendall: () => m(e(X), null)
            });
            var Te = v(Ze, 2);
            a(Te, () => e(X).id), I(
              (We, st) => {
                N(me, e(X).name), N(et, `${We ?? ""} · ${st ?? ""}`), De.disabled = e(o), Oe.disabled = e(o);
              },
              [
                () => $h(e(X).people, e(r).people) || "Nobody who is still named",
                () => d(e(X).photos)
              ]
            ), V("click", De, () => k(e(X).id)), V("click", Oe, () => b(e(X))), _(pe, He);
          };
          W(ye, (pe) => {
            e(l) === e(X).id ? pe(ue) : pe(fe, -1);
          });
        }
        _(ee, be);
      }), _(L, q);
    };
    W(D, (L) => {
      e(r) === null ? L(O) : L(B, -1);
    });
  }
  _(n, S), Ft();
}
Ht(["click"]);
const [Ag, Rg] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function wr(n, t = "long") {
  return (t === "long" ? Ag : Rg).format(pl(n));
}
const Pg = new Intl.DateTimeFormat(void 0, { month: "long" }), Ii = new Intl.DateTimeFormat(void 0, { month: "short" }), zg = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), zd = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function pl(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function Og(n) {
  return n ? { name: Ii.format(pl(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function Cg(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = pl(n);
  return {
    month: Ii.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: zd.format(a)
  };
}
function Lg(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = pl(n), s = n.slice(0, 4), o = zg.format(r), l = zd.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Pg : Ii).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Di = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Od = "photos.days";
function Ng() {
  const n = localStorage.getItem(Od);
  return Di.some(({ value: t }) => t === n) ? n : "above";
}
function Ig(n) {
  return localStorage.setItem(Od, n), n;
}
async function ur(n, t) {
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
const Ac = 2e3, Pa = {
  status: () => ur(""),
  drives: () => ur("/drives"),
  shots: () => ur("/shots"),
  pick: () => ur("/pick", {}),
  scan: (n) => ur("/scan", n === void 0 ? {} : { source: n }),
  add: () => ur("/add", {}),
  stop: () => ur("/stop", {}),
  drop: () => ur("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += Ac)
      await ur("/choose", { [n]: t.slice(a, a + Ac) });
  }
}, oi = (n) => `/api/import/t/${n.s}.webp`, Dg = (n) => `/api/import/p/${n.s}.webp`, jg = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, el = (n) => jg[n.hint], Cd = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", li = (n) => n ? wr(n) : "No reliable date";
function Fg(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function ml(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const ii = (n, t, a = t + "s") => `${ft(n)} ${n === 1 ? t : a}`, ci = (n, t) => [n && ii(n, "photo"), t && ii(t, "video")].filter(Boolean).join(" and ");
var Bg = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), Hg = /* @__PURE__ */ M("<section><!> <!></section>");
function ji(n, t) {
  let a = ae(t, "title", 3, ""), r = ae(t, "middle", 3, !1);
  var s = Hg();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Bg(), g = f(d);
      I(() => N(g, a())), _(u, d);
    };
    W(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  So(c, () => t.children), Pn(s, (u) => zn?.(u)), I(() => o = Ge(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), _(n, s);
}
var qg = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), Ug = /* @__PURE__ */ Qn('<path d="m15 25 6.5 6.5L34 18"></path>'), Wg = /* @__PURE__ */ Qn('<path d="M24 14v13M24 33.5v.1"></path>'), Yg = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Kg = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Gg = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Xg = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), Vg = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Jg = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Zg = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Qg(n, t) {
  jt(t, !0);
  const a = (i) => {
    var c = qg(), u = f(c);
    I(
      (d) => {
        ve(c, "title", t.batch.source), N(u, d);
      },
      [() => ml(t.batch.source)]
    ), _(i, c);
  }, r = /* @__PURE__ */ U(() => t.batch.summary), s = /* @__PURE__ */ U(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ U(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ U(() => [
    [
      "Added",
      ci(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && aa(e(r).bytes)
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
      var u = Zg(), d = Ke(u);
      let g;
      var h = v(f(d));
      {
        var w = (j) => {
          var D = Ug();
          _(j, D);
        }, k = (j) => {
          var D = Wg();
          _(j, D);
        };
        W(h, (j) => {
          e(r).complete ? j(w) : j(k, -1);
        });
      }
      var b = v(d, 2);
      {
        var m = (j) => {
          var D = Yg(), O = v(Ke(D), 2), B = v(f(O));
          a(B), _(j, D);
        }, y = (j) => {
          var D = Kg(), O = v(Ke(D), 2), B = f(O);
          a(B), _(j, D);
        }, S = (j) => {
          var D = Vg(), O = v(Ke(D), 2), B = f(O), L = v(B);
          a(L);
          var q = v(L), F = v(O, 2), te = f(F);
          _t(te, 17, () => e(r).problems, (se) => se.name + se.why, (se, ge) => {
            var G = Gg(), K = f(G), ee = f(K), X = v(K, 2), be = f(X);
            I(() => {
              N(ee, e(ge).name), N(be, e(ge).why);
            }), _(se, G);
          });
          var le = v(te, 2);
          {
            var $ = (se) => {
              var ge = Xg(), G = f(ge);
              I((K) => N(G, `and ${K ?? ""} more`), [
                () => ft(e(r).problem_count - e(r).problems.length)
              ]), _(se, ge);
            };
            W(le, (se) => {
              e(r).problem_count > e(r).problems.length && se($);
            });
          }
          I(
            (se) => {
              N(B, `${se ?? ""} in `), N(q, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ii(e(r).problem_count, "file")]
          ), _(j, D);
        };
        W(b, (j) => {
          e(r).complete ? j(m) : e(r).checked ? j(S, -1) : j(y, 1);
        });
      }
      var E = v(b, 2);
      _t(E, 21, () => e(l), ([j, D]) => j, (j, D) => {
        var O = /* @__PURE__ */ U(() => ss(e(D), 2));
        let B = () => e(O)[0], L = () => e(O)[1];
        var q = Jg(), F = f(q), te = f(F), le = v(F), $ = f(le);
        I(() => {
          N(te, B()), N($, L());
        }), _(j, q);
      });
      var A = v(E, 2), C = f(A), T = v(C, 2), P = f(T);
      I(() => {
        g = Ge(d, 0, "mark svelte-7wjaef", null, g, { bad: !e(r).complete }), N(P, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), V("click", C, function(...j) {
        t.onread?.apply(this, j);
      }), V("click", T, () => {
        t.onread(), location.assign("/");
      }), _(i, u);
    },
    $$slots: { default: !0 }
  }), Ft();
}
Ht(["click"]);
const ta = (
  /** @type {any} */
  globalThis.photosApp ?? null
), $r = [];
ta && addEventListener("photosback", () => {
  const n = $r.pop();
  ta.over($r.length), n?.();
});
function $g(n) {
  const t = () => n();
  return $r.push(t), ta.over($r.length), () => {
    const a = $r.indexOf(t);
    a < 0 || ($r.splice(a, 1), ta.over($r.length));
  };
}
function Bs(n) {
  if (ta) return $g(n);
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const ep = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function wl(n) {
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
    const [c, u] = ep[n.key] ?? [];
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
function tl(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Hs(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var tp = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), np = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Fi(n, t) {
  jt(t, !0);
  let a = ae(t, "items", 19, () => []), r = ae(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), o = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(0);
  zt(() => {
    p(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), p(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), _n(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), _n(() => Bs(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = np();
  Nt("pointerdown", wn, (d) => e(s) && !e(s).contains(d.target) && r()()), Nt("scroll", wn, () => r()()), Nt("blur", wn, () => r()()), Nt("keydown", wn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  _t(c, 21, a, (d) => d.label, (d, g) => {
    var h = tp(), w = f(h), k = f(w);
    I(() => N(k, e(g).label)), V("click", h, () => i(e(g))), _(d, h);
  }), Yn(c, (d) => p(s, d), () => e(s)), Pn(c, (d) => zn?.(d)), I(() => u = Xt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), V("keydown", c, function(...d) {
    wl?.apply(this, d);
  }), V("contextmenu", c, (d) => d.preventDefault()), ya(1, c, () => tl, () => ({ duration: 140 })), ya(2, c, () => tl, () => ({ duration: 90 })), _(n, c), Ft();
}
Ht(["keydown", "contextmenu", "click"]);
var ap = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), rp = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Ho(n, t) {
  jt(t, !0);
  let a = ae(t, "no", 3, "Keep reviewing"), r = ae(t, "lasting", 3, !1), s = ae(t, "onaway", 19, () => t.onno), o = /* @__PURE__ */ J(void 0);
  zt(() => {
    e(o).showModal(), e(o).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var l = rp(), i = f(l), c = f(i), u = f(c), d = v(c, 2);
  So(d, () => t.children);
  var g = v(d, 2), h = f(g);
  {
    var w = (y) => {
      var S = ap(), E = f(S);
      I(() => N(E, a())), V("click", S, function(...A) {
        t.onno?.apply(this, A);
      }), _(y, S);
    };
    W(h, (y) => {
      a() && y(w);
    });
  }
  var k = v(h, 2);
  let b;
  var m = f(k);
  Pn(l, (y) => zn?.(y)), Yn(l, (y) => p(o, y), () => e(o)), I(() => {
    ve(l, "aria-label", t.title), N(u, t.title), b = Ge(k, 1, "menu svelte-boz1c", null, b, { go: !r(), lasting: r() }), N(m, t.yes);
  }), Nt("cancel", l, (y) => {
    y.preventDefault(), t.onno();
  }), V("click", l, (y) => y.target === e(o) && s()()), V("keydown", l, (y) => y.stopPropagation()), V("click", k, function(...y) {
    t.onyes?.apply(this, y);
  }), _(n, l), Ft();
}
Ht(["click", "keydown"]);
const Gr = 236, sp = 300, As = 6, qo = 8, ui = 12, op = 42, Rc = 58, Ld = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function Nd(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: Cd(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function lp(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = Pc(a, s, r, t)), s = [];
  }, l = Nd(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((g) => g.index ?? []));
    a.push({ day: i, top: r, height: Rc, indices: u }), r += Rc;
    for (const d of c) {
      const g = { unit: d, items: d.items, first: !0, last: !0 };
      if (Xr([g], t) < Gr * 0.8) {
        o();
        const k = [[]];
        for (const m of d.items)
          Xr([{ unit: d, items: k.at(-1) }], t) <= Gr && k.push([]), k.at(-1).push(m);
        const b = Xr([{ unit: d, items: k[0] }], t);
        k.forEach((m, y) => {
          const S = y === k.length - 1;
          r = Pc(a, [{ unit: d, items: m, first: !y, last: S }], r, t, b);
        });
        continue;
      }
      const h = Xr(s, t), w = Xr([...s, g], t);
      s.length && w < Gr && Gr / w > h / Gr && o(), s.push(g), Xr(s, t) <= Gr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Os = (n) => n.unit.items.length > 1;
function Id(n, t) {
  return Os(n) || Os(t) ? ui : As;
}
function Xr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= As * (s.items.length - 1) + (Os(s) ? qo * 2 : 0), o && (a -= Id(n[o - 1], s));
    for (const l of s.items) r += Ld(l);
  }), r ? a / r : 1 / 0;
}
function Pc(n, t, a, r, s = 0) {
  const o = Xr(t, r), l = s ? Math.min(o, s) : o <= sp ? o : Gr, i = Math.round(l), c = t.some(Os), { first: u, last: d } = t[0], g = c && u ? op : 0, h = d ? qo : As;
  c && n.at(-1)?.panels?.length === 0 && (a += ui - As);
  const w = [], k = [];
  let b = 0;
  t.forEach((y, S) => {
    S && (b += Id(t[S - 1], y));
    const E = Math.round(b);
    if (Os(y) && (b += qo), y.items.forEach((A, C) => {
      C && (b += As);
      const T = Math.round(b);
      b += Ld(A) * l, w.push({ index: A.index, twin: A.twin, x: T, y: g, w: Math.round(b) - T, h: i });
    }), Os(y)) {
      b += qo;
      const { g: A, size: C } = y.unit, T = s ? r : Math.round(b) - E;
      k.push({ g: A, size: C, x: E, w: T, h: g + i + h, label: u, last: d });
    }
  });
  const m = g + i + (c ? h : 0);
  return n.push({ top: a, height: m, tiles: w, panels: k }), a + m + (c ? d ? ui : 0 : As);
}
function ip(n, t, a) {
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
function cp(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function Pl(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const Uo = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function Dd(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const up = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function zc(n, t, a, r = Dd(t)) {
  const s = t.filter((l) => Uo[n].has(l, r, a)), o = Nd(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function dp(n) {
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
    const t = Uint8Array.from(atob(n), (L) => L.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, g = r >> 15, h = Math.max(3, g ? c ? 5 : 7 : r & 7), w = Math.max(3, g ? r & 7 : c ? 5 : 7);
    let k = c ? 6 : 5, b = 0;
    const m = (L, q, F) => {
      const te = [];
      for (let le = 0; le < q; le++)
        for (let $ = le ? 0 : 1; $ * q < L * (q - le); $++) {
          const se = t[k + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          te.push((se / 7.5 - 1) * F);
        }
      return te;
    }, y = m(h, w, i), S = m(3, 3, u * 1.25), E = m(3, 3, d * 1.25), A = h / w, C = Math.max(1, Math.round(A > 1 ? 32 : 32 * A)), T = Math.max(1, Math.round(A > 1 ? 32 / A : 32)), P = document.createElement("canvas");
    P.width = C, P.height = T;
    const j = P.getContext("2d", { willReadFrequently: !0 }), D = j.createImageData(C, T), O = [], B = [];
    for (let L = 0, q = 0; L < T; L++)
      for (let F = 0; F < C; F++, q += 4) {
        let te = s, le = o, $ = l;
        for (let K = 0; K < h; K++) O[K] = Math.cos(Math.PI / C * (F + 0.5) * K);
        for (let K = 0; K < w; K++) B[K] = Math.cos(Math.PI / T * (L + 0.5) * K);
        for (let K = 0, ee = 0; K < w; K++)
          for (let X = K ? 0 : 1; X * w < h * (w - K); X++, ee++)
            te += y[ee] * O[X] * B[K] * 2;
        for (let K = 0, ee = 0; K < 3; K++)
          for (let X = K ? 0 : 1; X < 3 - K; X++, ee++) {
            const be = O[X] * B[K] * 2;
            le += S[ee] * be, $ += E[ee] * be;
          }
        const se = te - 2 / 3 * le, ge = (3 * te - se + $) / 2, G = ge - $;
        D.data[q] = Math.max(0, Math.min(255, Math.round(255 * ge))), D.data[q + 1] = Math.max(0, Math.min(255, Math.round(255 * G))), D.data[q + 2] = Math.max(0, Math.min(255, Math.round(255 * se))), D.data[q + 3] = 255;
      }
    return j.putImageData(D, 0, 0), P.toDataURL();
  } catch {
    return null;
  }
}
var fp = /* @__PURE__ */ M("<span> </span>"), vp = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), hp = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function gp(n, t) {
  jt(t, !0);
  const a = /* @__PURE__ */ U(() => [
    t.best && "Best",
    el(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = hp();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  _t(c, 20, () => e(a), (w) => w, (w, k) => {
    var b = fp();
    let m;
    var y = f(b);
    I(
      (S) => {
        m = Ge(b, 1, "svelte-1q5l86f", null, m, S), N(y, k);
      },
      [
        () => ({ best: k === "Best", hint: k === el(t.shot) })
      ]
    ), _(w, b);
  });
  var u = v(c, 2), d = f(u);
  {
    var g = (w) => {
      var k = fn("Discard");
      _(w, k);
    }, h = (w) => {
      var k = vp(), b = Ke(k), m = f(b);
      I(() => N(m, t.shot.old ? "Turned down before" : "Discarded")), _(w, k);
    };
    W(d, (w) => {
      t.kept ? w(g) : w(h, -1);
    });
  }
  I(
    (w, k) => {
      s = Ge(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ve(r, "data-shot", t.shot.s), ve(r, "data-at", t.box.index), o = Xt(r, "", o, w), ve(l, "aria-label", t.shot.files[0]), ve(i, "src", k), ve(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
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
  }), _(n, r), Ft();
}
Ht(["contextmenu", "click"]);
var pp = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), mp = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), wp = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), _p = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), bp = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), yp = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), xp = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), kp = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Sp = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Mp(n, t) {
  jt(t, !0);
  const a = 15, r = /* @__PURE__ */ U(() => t.members[t.index]), s = /* @__PURE__ */ U(() => e(r).twin ?? t.group.find((ce) => ce.twin)?.twin), o = /* @__PURE__ */ U(() => {
    const ce = t.members.findIndex((De) => De.g === e(r).g), me = t.members.filter((De) => De.g === e(r).g).length, Je = me > a ? t.index : ce + Math.floor((me - 1) / 2), et = Math.max(0, Math.min(Je - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(et, et + a).map((De, Oe) => ({ item: De, at: et + Oe }));
  }), l = /* @__PURE__ */ U(() => t.members.map((ce, me) => ({ item: ce, at: me })).filter(({ item: ce, at: me }) => Math.abs(me - t.index) < 2 || ce.g === e(r).g && Math.abs(me - t.index) < 12));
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
  var h = Sp(), w = f(h), k = f(w), b = f(k), m = v(k, 2), y = f(m), S = v(m, 2);
  {
    var E = (ce) => {
      var me = pp(), Je = f(me);
      I((et) => N(Je, et), [() => el(e(r))]), _(ce, me);
    }, A = /* @__PURE__ */ U(() => el(e(r)));
    W(S, (ce) => {
      e(A) && ce(E);
    });
  }
  var C = v(S, 4), T = f(C), P = v(C, 2);
  Pn(P, (ce) => zn?.(ce));
  var j = v(w, 2), D = f(j);
  Pn(D, (ce) => zn?.(ce));
  var O = v(D, 2);
  let B;
  var L = f(O);
  _t(L, 21, () => e(l), ({ item: ce, at: me }) => ce.s, (ce, me) => {
    let Je = () => e(me).item, et = () => e(me).at;
    const De = /* @__PURE__ */ U(() => u(Je()));
    var Oe = mp();
    let Ze, Te;
    I(
      (We, st) => {
        ve(Oe, "src", We), Ze = Ge(Oe, 1, "svelte-nogjv9", null, Ze, { now: et() === t.index }), Te = Xt(Oe, "", Te, st);
      },
      [
        () => Dg(Je()),
        () => ({
          width: `${e(De).w ?? ""}px`,
          height: `${e(De).h ?? ""}px`,
          "background-image": `url(${oi(Je()) ?? ""})`
        })
      ]
    ), _(ce, Oe);
  });
  var q = v(L, 2);
  {
    var F = (ce) => {
      var me = wp();
      _(ce, me);
    };
    W(q, (ce) => {
      e(s) && ce(F);
    });
  }
  var te = v(O, 2);
  {
    var le = (ce) => {
      const me = /* @__PURE__ */ U(() => u(e(s)));
      var Je = _p(), et = f(Je), De = f(et);
      let Oe;
      var Ze = v(et, 2), Te = f(Ze);
      I(
        (We) => {
          ve(De, "src", `/d/${e(s).s ?? ""}.webp?now`), Oe = Xt(De, "", Oe, {
            width: `${e(me).w ?? ""}px`,
            height: `${e(me).h ?? ""}px`
          }), N(Te, `Already in your library${We ?? ""}`);
        },
        [
          () => e(s).t ? `, ${li(e(s).t.slice(0, 10))}` : ""
        ]
      ), _(ce, Je);
    };
    W(te, (ce) => {
      e(s) && ce(le);
    });
  }
  var $ = v(te, 2);
  Pn($, (ce) => zn?.(ce));
  var se = v(j, 2), ge = f(se);
  _t(ge, 21, () => e(o), ({ item: ce, at: me }) => ce.s, (ce, me) => {
    let Je = () => e(me).item, et = () => e(me).at;
    var De = bp();
    let Oe;
    var Ze = f(De);
    I(
      (Te) => {
        Oe = Ge(De, 1, "small svelte-nogjv9", null, Oe, {
          now: et() === t.index,
          out: !t.kept[Je().s],
          linked: et() > 0 && t.members[et() - 1].g === Je().g
        }), ve(De, "aria-label", Je().files[0]), ve(Ze, "src", Te);
      },
      [() => oi(Je())]
    ), V("click", De, () => t.ongo(et() - t.index)), _(ce, De);
  }), Yn(ge, (ce) => p(g, ce), () => e(g));
  var G = v(ge, 2), K = f(G);
  {
    var ee = (ce) => {
      var me = xp(), Je = f(me);
      {
        var et = (Oe) => {
          var Ze = yp(), Te = v(Ke(Ze));
          I(() => N(Te, ` of ${t.group.length ?? ""}`)), _(Oe, Ze);
        }, De = (Oe) => {
          var Ze = fn();
          I((Te) => N(Ze, `${Te ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), _(Oe, Ze);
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
  var ye = f(X), ue = v(X, 2), fe = f(ue), pe = v(fe), He = f(pe), Z = v(ue, 2);
  {
    var we = (ce) => {
      var me = kp();
      V("click", me, function(...Je) {
        t.onbest?.apply(this, Je);
      }), _(ce, me);
    };
    W(Z, (ce) => {
      t.group.length > 1 && ce(we);
    });
  }
  Pn(G, (ce) => zn?.(ce)), Yn(h, (ce) => p(d, ce), () => e(d)), I(
    (ce, me, Je, et) => {
      ve(h, "aria-label", e(r).files[0]), N(b, ce), N(y, `${me ?? ""}${Je ?? ""} · ${et ?? ""}`), N(T, `${t.index + 1} of ${t.members.length ?? ""}`), D.disabled = t.index === 0, B = Ge(O, 1, "svelte-nogjv9", null, B, { out: !t.kept[e(r).s] }), $.disabled = t.index === t.members.length - 1, be = Ge(X, 1, "state svelte-nogjv9", null, be, { gone: !t.kept[e(r).s] }), N(ye, t.kept[e(r).s] ? "Keeping" : "Discarded"), N(fe, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), N(He, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => li(Cd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => aa(e(r).bytes)
    ]
  ), Nt("cancel", h, (ce) => {
    ce.preventDefault(), t.onclose();
  }), Nt("wheel", h, (ce) => ce.preventDefault()), V("click", P, function(...ce) {
    t.onclose?.apply(this, ce);
  }), V("click", D, () => t.ongo(-1)), Dr(L, "clientWidth", (ce) => p(i, ce)), Dr(L, "clientHeight", (ce) => p(c, ce)), V("click", $, () => t.ongo(1)), V("click", ue, function(...ce) {
    t.onflip?.apply(this, ce);
  }), _(n, h), Ft();
}
Ht(["click"]);
var Ep = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Tp = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Ap = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Rp = /* @__PURE__ */ M("<div><!></div>"), Pp = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), zp = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), Op = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Cp = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), Lp = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Np = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Oc = /* @__PURE__ */ M("<li> </li>"), Ip = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Dp = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), jp = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), Fp = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Bp = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Hp = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function qp(n, t) {
  jt(t, !0);
  let a = ae(t, "error", 3, "");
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
  ), b = /* @__PURE__ */ J([]), m = /* @__PURE__ */ J(
    null
    // `{x, y, shot}` under a right click
  ), y = /* @__PURE__ */ J(0), S = /* @__PURE__ */ J(0), E = /* @__PURE__ */ J(800), A = /* @__PURE__ */ J(56);
  const C = /* @__PURE__ */ U(() => Dd(e(s))), T = /* @__PURE__ */ U(() => new Set([...e(C).values()].filter((ie) => ie.length > 1).map((ie) => Pl(ie).s))), P = /* @__PURE__ */ U(() => lp(e(u), e(y))), j = /* @__PURE__ */ U(() => e(P).rows.filter((ie) => ie.top + ie.height > e(S) - r && ie.top < e(S) + e(E) + r)), D = /* @__PURE__ */ U(() => {
    const ie = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ne of e(s))
      e(o)[ne.s] ? (ie.keeping += 1, ie.bytes += ne.bytes, ne.k === "video" && (ie.videos += 1)) : ne.old || (ie.discarding += 1);
    return ie;
  }), O = /* @__PURE__ */ U(() => ci(e(D).keeping - e(D).videos, e(D).videos)), B = /* @__PURE__ */ U(() => Object.keys(Uo).map((ie) => [
    ie,
    e(s).reduce((ne, Ae) => ne + (Uo[ie].has(Ae, e(C), e(o)) ? 1 : 0), 0)
  ]));
  async function L() {
    try {
      p(s, up((await Pa.shots()).shots)), p(o, Object.fromEntries(e(s).map((ie) => [ie.s, ie.keep])), !0), e(l) ? p(u, zc(e(c), e(s), e(o))) : await le(F.view ?? e(c)), p(l, !0);
    } catch (ie) {
      p(i, ie.message, !0);
    }
  }
  const q = "photos.import.places";
  let F = {};
  const te = () => {
    e(l) && (F = {
      ...F,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(q, JSON.stringify(F)));
  };
  _n(() => {
    const ie = JSON.parse(sessionStorage.getItem(q) ?? "{}");
    ie.of === t.batch.created_at && (F = ie), L();
  });
  async function le(ie) {
    te();
    const ne = ie === e(c) && e(l) ? 0 : F[ie] ?? 0;
    p(c, ie, !0), p(u, zc(ie, e(s), e(o), e(C))), p(d, 0), p(g, h = !1, !0), await Ir(), scrollTo(0, ne);
  }
  let $ = Promise.resolve();
  function se(ie) {
    for (const [ne, Ae] of ie) e(o)[ne] = Ae;
    $ = $.then(async () => {
      try {
        for (const ne of [!0, !1]) {
          const Ae = ie.filter((je) => je[1] === ne).map((je) => je[0]);
          Ae.length && await Pa.choose(ne ? "keep" : "discard", Ae);
        }
        p(i, "");
      } catch (ne) {
        await L(), p(i, `That was not saved. ${ne.message}`);
      }
    });
  }
  function ge(ie) {
    const ne = ie.filter(([Ae, je]) => e(o)[Ae.s] !== je).map(([Ae, je]) => [Ae.s, je]);
    return ne.length ? (p(b, [
      ...e(b),
      ne.map(([Ae, je]) => [Ae, !je])
    ]), se(ne), !0) : !1;
  }
  function G() {
    const ie = e(b).at(-1);
    if (!ie) return;
    p(b, e(b).slice(0, -1)), se(ie);
    const ne = e(u).findIndex((Ae) => Ae.s === ie[0][0]);
    ne >= 0 && ye(ne);
  }
  const K = (ie, ne) => ge(e(C).get(ie).map((Ae) => [Ae, ne]));
  function ee(ie) {
    const ne = Pl(e(C).get(ie));
    ge(e(C).get(ie).map((Ae) => [Ae, Ae === ne])), e(w) && e(u).includes(ne) && ye(e(u).indexOf(ne));
  }
  function X(ie) {
    p(d, ie, !0), h = p(w, !0);
  }
  function be(ie) {
    const ne = [
      { label: "Open", run: () => X(e(u).indexOf(ie)) },
      {
        label: e(o)[ie.s] ? "Discard" : "Keep",
        run: () => ge([[ie, !e(o)[ie.s]]])
      }
    ];
    return e(C).get(ie.g).length < 2 ? ne : [
      ...ne,
      {
        label: "Keep only the best alike",
        run: () => ee(ie.g)
      },
      { label: "Keep all alike", run: () => K(ie.g, !0) },
      { label: "Discard all alike", run: () => K(ie.g, !1) }
    ];
  }
  async function ye(ie) {
    p(d, Math.min(Math.max(ie, 0), e(u).length - 1), !0), p(g, h = !0, !0), e(
      w
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Ir();
    const ne = ue(e(d));
    if (!ne) return;
    const Ae = e(A) + 30;
    ne.top < scrollY ? scrollTo({ top: ne.top - 12 }) : ne.top + ne.height + Ae > scrollY + innerHeight - 90 && scrollTo({ top: ne.top + ne.height + Ae - innerHeight + 90 });
  }
  const ue = (ie) => e(P).rows.find((ne) => ne.tiles?.some((Ae) => Ae.index === ie));
  function fe() {
    const ie = ue(e(d)), ne = ie && ie.top + e(A) + 30 - scrollY;
    return h && ie && ne + ie.height > e(A) && ne < innerHeight;
  }
  function pe(ie) {
    if (!ie.movementX && !ie.movementY) return;
    const ne = ie.target.closest("[data-shot]");
    ne && (p(d, Number(ne.dataset.at), !0), h = !0, p(g, !1));
  }
  function He(ie) {
    if (e(k) || e(m) || !e(u).length || ie.altKey || ie.metaKey) return;
    const ne = ie.key.length === 1 ? ie.key.toLowerCase() : ie.key, Ae = e(u)[e(d)];
    if (ie.ctrlKey) {
      if (ne !== "z") return;
      G();
    } else if (ne === "Escape") p(w, !1);
    else if (ne === "?") p(k, "keys");
    else if (ne === "u") G();
    else {
      if ((ne === "Enter" || ne === " ") && ie.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Z.has(ne)) {
        if (!e(w) && !fe()) ye(ce());
        else if (e(w) && (ne === "ArrowUp" || ne === "ArrowDown"))
          ye(cp(e(u), e(d), ne === "ArrowDown" ? 1 : -1));
        else if (ne.startsWith("Arrow")) ye(ip(e(P).rows, e(d), ne));
        else if (ne === "Enter" || ne === " ")
          p(w, !e(w)), p(g, !0);
        else if (ne === "a") K(Ae.g, !0);
        else if (ne === "b") ee(Ae.g);
        else if (ne === "k") ge([[Ae, !0]]);
        else if ((ne === "x" || ne === "Delete") && ie.shiftKey) K(Ae.g, !1);
        else if (ne === "x" || ne === "Delete") {
          const je = e(o)[Ae.s];
          ge([[Ae, !je]]), je && e(w) && ye(e(d) + 1);
        }
      } else return;
    }
    !e(w) && !ie.ctrlKey && ne.length === 1 && p(g, h, !0), ie.preventDefault();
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
  function we(ie) {
    const ne = ie.filter((Ae) => e(u)[Ae].k === "video").length;
    return ci(ie.length - ne, ne);
  }
  function ce() {
    return e(P).rows.find((ne) => ne.tiles?.some((Ae) => Ae.index !== void 0) && ne.top >= scrollY)?.tiles.find((ne) => ne.index !== void 0).index ?? 0;
  }
  function me(ie) {
    const ne = e(C).get(ie.g), Ae = ne.filter((ct) => e(o)[ct.s]), je = ie.size < ne.length ? `${ie.size} of ${ne.length} alike` : `${ne.length} alike`;
    return {
      several: ne.length > 1,
      says: ne.length > 1 ? je : "Like one you have",
      twin: ne.length > 1 && ne.some((ct) => ct.twin) ? "and like one you have" : "",
      keeping: Ae.length < ne.length ? `keeping ${Ae.length ? ft(Ae.length) : "none"}` : "",
      best: Ae.length === 1 && Ae[0] === Pl(ne),
      all: Ae.length === ne.length,
      none: !Ae.length
    };
  }
  var Je = Hp();
  Nt("keydown", wn, He), Nt("pagehide", wn, te);
  var et = Ke(Je);
  Mo(et, {
    wide: !0,
    get height() {
      return e(A);
    },
    set height(ie) {
      p(A, ie, !0);
    },
    children: (ie, ne) => {
      var Ae = na(), je = Ke(Ae);
      _t(je, 17, () => e(B), ([ct, yt]) => ct, (ct, yt) => {
        var Fe = /* @__PURE__ */ U(() => ss(e(yt), 2));
        let Ce = () => e(Fe)[0], ut = () => e(Fe)[1];
        var ht = na(), kt = Ke(ht);
        {
          var gt = (Q) => {
            var ke = Ep();
            let Be;
            var tt = f(ke), pt = v(tt), mt = f(pt);
            I(
              (dt) => {
                Be = Ge(ke, 1, "menu", null, Be, { on: e(c) === Ce() }), ve(ke, "aria-pressed", e(c) === Ce()), N(tt, `${Uo[Ce()].label ?? ""} `), N(mt, dt);
              },
              [() => ft(ut())]
            ), V("click", ke, () => le(Ce())), _(Q, ke);
          };
          W(kt, (Q) => {
            (ut() || Ce() === "all" || Ce() === e(c)) && Q(gt);
          });
        }
        _(ct, ht);
      }), _(ie, Ae);
    },
    $$slots: { default: !0 }
  });
  var De = v(et, 2);
  let Oe;
  var Ze = f(De);
  let Te;
  _t(Ze, 21, () => e(j), (ie) => ie.top, (ie, ne) => {
    var Ae = na(), je = Ke(Ae);
    {
      var ct = (Fe) => {
        var Ce = zp();
        let ut;
        var ht = f(Ce);
        _t(ht, 17, () => e(ne).panels, (gt) => gt.x, (gt, Q) => {
          var ke = Rp();
          let Be, tt;
          var pt = f(ke);
          {
            var mt = (dt) => {
              const Rt = /* @__PURE__ */ U(() => me(e(Q)));
              var Le = Ap(), vt = Ke(Le), Bt = f(vt), Ot = f(Bt), xt = v(Bt, 2);
              {
                var Gt = (Ne) => {
                  var Ve = fn();
                  I(($e) => N(Ve, $e), [
                    () => [e(Rt).twin, e(Rt).keeping].filter(Boolean).join(", ")
                  ]), _(Ne, Ve);
                };
                W(xt, (Ne) => {
                  e(Q).w > 480 && Ne(Gt);
                });
              }
              var Se = v(vt, 2);
              {
                var Ee = (Ne) => {
                  var Ve = Tp(), $e = Ke(Ve), lt = v($e, 2), ot = v(lt, 2);
                  I(() => {
                    $e.disabled = e(Rt).best, lt.disabled = e(Rt).all, ot.disabled = e(Rt).none;
                  }), V("click", $e, () => ee(e(Q).g)), V("click", lt, () => K(e(Q).g, !0)), V("click", ot, () => K(e(Q).g, !1)), _(Ne, Ve);
                };
                W(Se, (Ne) => {
                  e(Rt).several && Ne(Ee);
                });
              }
              I(() => N(Ot, e(Rt).says)), _(dt, Le);
            };
            W(pt, (dt) => {
              e(Q).label && dt(mt);
            });
          }
          I(() => {
            Be = Ge(ke, 1, "panel svelte-1bn1j5r", null, Be, { first: e(Q).label, last: e(Q).last }), tt = Xt(ke, "", tt, {
              left: `${e(Q).x ?? ""}px`,
              width: `${e(Q).w ?? ""}px`,
              height: `${e(Q).h ?? ""}px`
            });
          }), _(gt, ke);
        });
        var kt = v(ht, 2);
        _t(kt, 17, () => e(ne).tiles, (gt) => gt.twin ? `twin ${gt.x}` : e(u)[gt.index].s, (gt, Q) => {
          var ke = na(), Be = Ke(ke);
          {
            var tt = (mt) => {
              var dt = Pp();
              let Rt;
              var Le = f(dt);
              I(() => {
                Rt = Xt(dt, "", Rt, {
                  left: `${e(Q).x ?? ""}px`,
                  top: `${e(Q).y ?? ""}px`,
                  width: `${e(Q).w ?? ""}px`,
                  height: `${e(Q).h ?? ""}px`
                }), ve(Le, "src", `/t/${e(Q).twin.s ?? ""}.webp?now`);
              }), _(mt, dt);
            }, pt = (mt) => {
              const dt = /* @__PURE__ */ U(() => e(u)[e(Q).index]);
              {
                let Rt = /* @__PURE__ */ U(() => e(T).has(e(dt).s)), Le = /* @__PURE__ */ U(() => e(g) && e(d) === e(Q).index);
                gp(mt, {
                  get shot() {
                    return e(dt);
                  },
                  get box() {
                    return e(Q);
                  },
                  get kept() {
                    return e(o)[e(dt).s];
                  },
                  get best() {
                    return e(Rt);
                  },
                  get focused() {
                    return e(Le);
                  },
                  onopen: () => X(e(Q).index),
                  onflip: () => ge([[e(dt), !e(o)[e(dt).s]]]),
                  onmenu: (vt) => {
                    vt.preventDefault(), p(d, e(Q).index, !0), p(m, { x: vt.clientX, y: vt.clientY, shot: e(dt) });
                  }
                });
              }
            };
            W(Be, (mt) => {
              e(Q).twin ? mt(tt) : mt(pt, -1);
            });
          }
          _(gt, ke);
        }), I(() => ut = Xt(Ce, "", ut, {
          top: `${e(ne).top ?? ""}px`,
          height: `${e(ne).height ?? ""}px`
        })), _(Fe, Ce);
      }, yt = (Fe) => {
        var Ce = Op();
        let ut;
        var ht = f(Ce), kt = v(ht), gt = f(kt);
        I(
          (Q, ke) => {
            ut = Xt(Ce, "", ut, { top: `${e(ne).top ?? ""}px` }), N(ht, `${Q ?? ""} `), N(gt, ke);
          },
          [
            () => li(e(ne).day),
            () => we(e(ne).indices)
          ]
        ), _(Fe, Ce);
      };
      W(je, (Fe) => {
        e(ne).tiles ? Fe(ct) : Fe(yt, -1);
      });
    }
    _(ie, Ae);
  });
  var We = v(Ze, 2);
  {
    var st = (ie) => {
      var ne = Cp(), Ae = f(ne);
      I(() => N(Ae, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), _(ie, ne);
    };
    W(We, (ie) => {
      e(l) && !e(u).length && ie(st);
    });
  }
  var bt = v(De, 2);
  {
    var Ie = (ie) => {
      var ne = Np(), Ae = f(ne);
      {
        var je = (mt) => {
          var dt = Lp(), Rt = f(dt);
          I(() => N(Rt, e(i) || a())), _(mt, dt);
        };
        W(Ae, (mt) => {
          (e(i) || a()) && mt(je);
        });
      }
      var ct = v(Ae, 2), yt = f(ct);
      let Fe;
      var Ce = v(f(yt)), ut = f(Ce), ht = v(Ce, 4);
      let kt;
      var gt = f(ht), Q = v(yt, 2), ke = v(Q, 2), Be = v(ke, 2), tt = v(Be, 2), pt = f(tt);
      Pn(ct, (mt) => zn?.(mt)), I(
        (mt, dt, Rt) => {
          Fe = Xt(yt, "", Fe, mt), N(ut, dt), kt = Ge(ht, 1, "svelte-1bn1j5r", null, kt, { some: e(D).discarding }), N(gt, Rt), Be.disabled = !e(b).length, tt.disabled = !e(l), N(pt, e(O) ? `Add ${e(O)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ft(e(s).length).length ?? ""}ch` }),
          () => ft(e(D).keeping),
          () => ft(e(D).discarding)
        ]
      ), V("click", Q, () => p(k, "cancel")), V("click", ke, () => p(k, "keys")), V("click", Be, G), V("click", tt, () => p(k, "add")), _(ie, ne);
    };
    W(bt, (ie) => {
      (e(l) || e(i)) && ie(Ie);
    });
  }
  var Qe = v(bt, 2);
  {
    var he = (ie) => {
      {
        let ne = /* @__PURE__ */ U(() => be(e(m).shot));
        Fi(ie, {
          get x() {
            return e(m).x;
          },
          get y() {
            return e(m).y;
          },
          get items() {
            return e(ne);
          },
          onclose: () => p(m, null)
        });
      }
    };
    W(Qe, (ie) => {
      e(m) && ie(he);
    });
  }
  var xe = v(Qe, 2);
  {
    var Re = (ie) => {
      const ne = /* @__PURE__ */ U(() => e(C).get(e(u)[e(d)].g));
      {
        let Ae = /* @__PURE__ */ U(() => e(T).has(e(u)[e(d)].s));
        Mp(ie, {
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
          onclose: () => p(w, !1)
        });
      }
    };
    W(xe, (ie) => {
      e(w) && e(u)[e(d)] && ie(Re);
    });
  }
  var qe = v(xe, 2);
  {
    var nt = (ie) => {
      {
        let ne = /* @__PURE__ */ U(() => e(O) ? `Add ${e(O)}?` : "Finish without adding any?"), Ae = /* @__PURE__ */ U(() => e(O) ? `Add ${e(O)}` : "Finish");
        Ho(ie, {
          get title() {
            return e(ne);
          },
          get yes() {
            return e(Ae);
          },
          onno: () => p(k, ""),
          onyes: async () => {
            p(k, ""), await $, t.onadd();
          },
          children: (je, ct) => {
            var yt = Ip(), Fe = f(yt);
            {
              var Ce = (ke) => {
                var Be = Oc(), tt = f(Be);
                I((pt) => N(tt, `${pt ?? ""} will be copied into the library.`), [() => aa(e(D).bytes)]), _(ke, Be);
              };
              W(Fe, (ke) => {
                e(O) && ke(Ce);
              });
            }
            var ut = v(Fe, 2);
            {
              var ht = (ke) => {
                var Be = Oc(), tt = f(Be);
                I((pt) => N(tt, `The ${pt ?? ""} discarded will be remembered as turned down.`), [() => ft(e(D).discarding)]), _(ke, Be);
              };
              W(ut, (ke) => {
                e(D).discarding && ke(ht);
              });
            }
            var kt = v(ut, 2), gt = v(f(kt)), Q = f(gt);
            I(
              (ke) => {
                ve(gt, "title", t.batch.source), N(Q, ke);
              },
              [() => ml(t.batch.source)]
            ), _(je, yt);
          },
          $$slots: { default: !0 }
        });
      }
    }, wt = (ie) => {
      Ho(ie, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => p(k, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (ne, Ae) => {
          var je = Dp();
          _(ne, je);
        },
        $$slots: { default: !0 }
      });
    }, Et = (ie) => {
      Ho(ie, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => p(k, ""),
        onyes: () => p(k, ""),
        children: (ne, Ae) => {
          var je = Bp(), ct = Ke(je);
          _t(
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
            ([yt, Fe]) => yt,
            (yt, Fe) => {
              var Ce = /* @__PURE__ */ U(() => ss(Fe, 2));
              let ut = () => e(Ce)[0], ht = () => e(Ce)[1];
              var kt = Fp(), gt = Ke(kt);
              _t(gt, 20, () => ut().split(" "), (Be) => Be, (Be, tt) => {
                var pt = jp(), mt = f(pt);
                I(() => N(mt, tt)), _(Be, pt);
              });
              var Q = v(gt, 2), ke = f(Q);
              I(() => N(ke, ht())), _(yt, kt);
            }
          ), _(ne, je);
        },
        $$slots: { default: !0 }
      });
    };
    W(qe, (ie) => {
      e(k) === "add" ? ie(nt) : e(k) === "cancel" ? ie(wt, 1) : e(k) === "keys" && ie(Et, 2);
    });
  }
  I(() => {
    Oe = Xt(De, "", Oe, { "padding-top": `${e(A) + 30}px` }), Te = Xt(Ze, "", Te, { height: `${e(P).height ?? ""}px` });
  }), fh("y", () => e(S), (ie) => p(S, ie, !0)), kd("innerHeight", (ie) => p(E, ie, !0)), V("pointermove", Ze, pe), Dr(Ze, "clientWidth", (ie) => p(y, ie)), _(n, Je), Ft();
}
Ht(["click", "pointermove"]);
var Up = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Wp = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), Yp = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), Kp = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Gp(n, t) {
  jt(t, !0);
  let a = ae(t, "error", 3, ""), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // until the first answer
  ), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J(void 0);
  async function u() {
    p(s, (await Pa.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  _n(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    p(o, !0), p(i, "");
    try {
      const h = (await Pa.pick()).path;
      h && (p(r, h, !0), await Ir(), e(
        c
        // Enter is all that is left to press
      ).focus());
    } catch (h) {
      p(i, h.message, !0);
    } finally {
      p(o, !1);
    }
  }
  async function g(h) {
    p(l, h, !0), p(i, ""), await t.onscan(h), p(l, "");
  }
  ji(n, {
    title: "Where are the new photos?",
    children: (h, w) => {
      var k = Kp(), b = v(Ke(k), 2);
      _t(
        b,
        17,
        () => e(s) ?? [],
        (O) => O.path,
        (O, B) => {
          var L = Up(), q = v(f(L), 2), F = f(q), te = f(F), le = v(F, 2), $ = f(le), se = v(q, 2), ge = f(se);
          I(
            (G, K) => {
              L.disabled = !!e(l), ve(L, "title", e(B).path), N(te, e(B).label || "Card"), N($, `${G ?? ""} · ${K ?? ""} on it`), N(ge, e(l) === e(B).path ? "Starting…" : "Find new photos");
            },
            [
              () => ml(e(B).path, 40),
              () => aa(e(B).used)
            ]
          ), V("click", L, () => g(e(B).path)), _(O, L);
        },
        (O) => {
          var B = Wp(), L = f(B);
          I(() => N(L, e(s) ? "Put a card in and it will show up here." : "")), _(O, B);
        }
      );
      var m = v(b, 2), y = v(f(m), 2), S = f(y);
      fl(S, !0);
      var E = v(S, 2), A = f(E), C = v(E, 2);
      let T;
      var P = f(C);
      Yn(C, (O) => p(c, O), () => e(c));
      var j = v(m, 2);
      {
        var D = (O) => {
          var B = Yp(), L = f(B);
          I(() => N(L, e(i) || a())), _(O, B);
        };
        W(j, (O) => {
          (e(i) || a()) && O(D);
        });
      }
      I(
        (O, B) => {
          ve(S, "title", e(r)), E.disabled = e(o), N(A, e(o) ? "Choosing…" : "Choose…"), T = Ge(C, 1, "menu", null, T, O), C.disabled = B, N(P, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Nt("submit", m, (O) => {
        O.preventDefault(), g(e(r));
      }), ds(S, () => e(r), (O) => p(r, O)), V("click", E, d), _(h, k);
    },
    $$slots: { default: !0 }
  }), Ft();
}
Ht(["click"]);
var Xp = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Vp = /* @__PURE__ */ Qn('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Jp = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Zp = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Qp = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), $p = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), e1 = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), t1 = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), n1 = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), a1 = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function r1(n, t) {
  jt(t, !0);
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
  ], s = /* @__PURE__ */ U(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ U(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ U(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ U(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ U(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (k) => e(c) ? aa(k) : ft(k), d = /* @__PURE__ */ U(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), g = /* @__PURE__ */ U(() => e(d) > 0.05 ? Fg(e(l).left) : ""), h = /* @__PURE__ */ U(() => r.filter(([k]) => k === "new" || t.batch?.counts[k])), w = /* @__PURE__ */ U(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ U(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    ji(n, {
      get title() {
        return e(k);
      },
      children: (b, m) => {
        var y = a1(), S = Ke(y), E = f(S), A = v(S, 2);
        {
          var C = (T) => {
            var P = n1(), j = Ke(P);
            po(j, () => e(i), (G) => {
              var K = Xp();
              let ee;
              var X = f(K);
              let be;
              I(
                (ye) => {
                  ee = Ge(K, 1, "track svelte-1p70u5a", null, ee, { unknown: t.running && !e(d) }), ve(K, "aria-label", a[e(o)[e(i)]]), ve(K, "aria-valuenow", ye), be = Xt(X, "", be, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), _(G, K);
            });
            var D = v(j, 2), O = f(D), B = f(O), L = v(O, 2), q = f(L), F = v(D, 2);
            _t(F, 22, () => e(o), (G) => G, (G, K, ee) => {
              var X = Jp();
              let be;
              var ye = f(X), ue = f(ye);
              {
                var fe = (He) => {
                  var Z = Vp();
                  _(He, Z);
                };
                W(ue, (He) => {
                  e(ee) < e(i) && He(fe);
                });
              }
              var pe = v(ye);
              I(() => {
                ve(X, "aria-current", e(ee) === e(i) ? "step" : void 0), be = Ge(X, 1, "svelte-1p70u5a", null, be, {
                  done: e(ee) < e(i),
                  now: e(ee) === e(i),
                  still: !t.running
                }), N(pe, ` ${a[K] ?? ""}`);
              }), _(G, X);
            });
            var te = v(F, 2);
            {
              var le = (G) => {
                var K = Qp(), ee = f(K), X = f(ee), be = f(X), ye = v(X), ue = f(ye), fe = v(ee, 2);
                _t(fe, 17, () => e(h), ([pe, He]) => pe, (pe, He) => {
                  var Z = /* @__PURE__ */ U(() => ss(e(He), 2));
                  let we = () => e(Z)[0], ce = () => e(Z)[1];
                  var me = Zp(), Je = f(me), et = f(Je), De = v(Je), Oe = f(De);
                  I(
                    (Ze) => {
                      Ge(me, 1, hl(we()), "svelte-1p70u5a"), N(et, Ze), N(Oe, ce());
                    },
                    [
                      () => t.batch?.files ? ft(t.batch.counts[we()] ?? 0) : "–"
                    ]
                  ), _(pe, me);
                }), I(
                  (pe, He) => {
                    N(be, pe), N(ue, `found${He ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? ft(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${aa(t.batch.bytes)}` : ""
                  ]
                ), _(G, K);
              };
              W(te, (G) => {
                e(s) || G(le);
              });
            }
            var $ = v(te, 2);
            {
              var se = (G) => {
                var K = $p(), ee = v(f(K), 2);
                V("click", ee, function(...X) {
                  t.onstop?.apply(this, X);
                }), _(G, K);
              }, ge = (G) => {
                var K = t1(), ee = f(K);
                let X;
                var be = f(ee), ye = v(ee, 2);
                {
                  var ue = (pe) => {
                    var He = e1();
                    V("click", He, function(...Z) {
                      t.oncancel?.apply(this, Z);
                    }), _(pe, He);
                  };
                  W(ye, (pe) => {
                    e(s) || pe(ue);
                  });
                }
                var fe = v(ye, 2);
                I(
                  (pe) => {
                    X = Ge(ee, 1, "svelte-1p70u5a", null, X, pe), N(be, e(w));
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
                N(B, `${G ?? ""} `), N(q, t.running ? e(g) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), _(T, P);
          };
          W(A, (T) => {
            t.running !== "drop" && T(C);
          });
        }
        I(
          (T) => {
            ve(S, "title", t.batch?.source), N(E, `${T ?? ""} `);
          },
          [
            () => t.batch ? ml(t.batch.source, 72) : ""
          ]
        ), _(b, y);
      },
      $$slots: { default: !0 }
    });
  }
  Ft();
}
Ht(["click"]);
var s1 = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), o1 = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), l1 = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function i1(n, t) {
  jt(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ J(qt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ U(() => e(a)?.batch ?? null), i = /* @__PURE__ */ U(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      p(a, await Pa.status(), !0), p(r, "");
    } catch (b) {
      p(r, b.message, !0);
    }
  }
  async function u(b) {
    try {
      await b(), await c();
    } catch (m) {
      await c(), p(r, m.message, !0);
    }
  }
  zt(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], m = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = b ? `${b}…` : m ?? "Add photos";
  }), _n(() => {
    let b = 0;
    const m = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), b = setTimeout(m, e(a)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(b);
  });
  function d() {
    p(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var g = na(), h = Ke(g);
  {
    var w = (b) => {
      {
        let m = /* @__PURE__ */ U(() => e(a).error || e(r));
        qp(b, {
          get batch() {
            return e(l);
          },
          onadd: () => u(Pa.add),
          oncancel: () => u(Pa.drop),
          get error() {
            return e(m);
          }
        });
      }
    }, k = (b) => {
      var m = l1(), y = Ke(m);
      Mo(y, {});
      var S = v(y, 2), E = f(S);
      {
        var A = (D) => {
          var O = s1(), B = f(O);
          I(() => N(B, e(r) || "Loading…")), _(D, O);
        }, C = (D) => {
          var O = o1();
          _(D, O);
        }, T = (D) => {
          {
            let O = /* @__PURE__ */ U(() => e(r) || e(a).error);
            Gp(D, {
              onscan: (B) => u(() => Pa.scan(B)),
              get error() {
                return e(O);
              }
            });
          }
        }, P = (D) => {
          Qg(D, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, j = (D) => {
          {
            let O = /* @__PURE__ */ U(() => e(i) === "start" ? null : e(l)), B = /* @__PURE__ */ U(() => e(r) || e(a).error);
            r1(D, {
              get batch() {
                return e(O);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(B);
              },
              onstop: () => u(Pa.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Pa.add() : Pa.scan()),
              oncancel: () => u(Pa.drop)
            });
          }
        };
        W(E, (D) => {
          e(a) === null ? D(A) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? D(T, 2) : e(i) === "done" && !e(a).running ? D(P, 3) : D(j, -1) : D(C, 1);
        });
      }
      _(b, m);
    };
    W(h, (b) => {
      e(i) === "review" && !e(a).running ? b(w) : b(k, -1);
    });
  }
  _(n, g), Ft();
}
class c1 {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Ku(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const u1 = /\(.+\)/, d1 = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class f1 extends c1 {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = u1.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => d1.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Fv(s, "change", o)
    );
  }
}
const qs = "G:\\photos", Cc = [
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
      value: t ? `${qs}\\${t}\\${n.key}` : `${qs}\\${n.key}`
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
function jd(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = qs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Hi(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function v1(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const Lc = { width: "wide", height: "tall", long_edge: "on the long side" };
function nl(n) {
  const { column: t, op: a, value: r } = n;
  if (t in Lc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${Lc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function h1(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function Fd(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && h1(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Oo = (n, t = Zt, a = Zt, r = Zt, s = Zt) => {
  var o = g1(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  I(
    (w, k) => {
      Ge(l, 1, hl(t()), "svelte-1vgp6n7"), N(i, a()), N(d, w), N(h, k);
    },
    [
      () => r() === void 0 ? "…" : ft(r()),
      () => r() === void 0 ? "" : aa(s())
    ]
  ), _(n, o);
};
var g1 = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), p1 = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function m1(n, t) {
  jt(t, !0);
  let a = ae(t, "counts", 3, null), r = ae(t, "files", 3, null), s = ae(t, "filesAt", 3, null), o = ae(t, "stale", 3, !1), l = ae(t, "busy", 3, !1);
  const i = /* @__PURE__ */ U(() => r() === "loading");
  var c = p1(), u = f(c);
  let d;
  var g = v(f(u), 2), h = f(g);
  Oo(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var w = v(h, 2);
  Oo(w, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = v(u, 2), b = v(f(k), 2), m = f(b);
  let y;
  var S = f(m);
  Oo(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var E = v(S, 2);
  Oo(E, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var A = v(m, 2), C = f(A), T = v(b, 2);
  let P;
  var j = f(T);
  {
    var D = (q) => {
      var F = fn("This can take half a minute.");
      _(q, F);
    }, O = (q) => {
      var F = fn("Rules changed since this count. Recounting can take half a minute.");
      _(q, F);
    }, B = (q) => {
      var F = fn();
      I(() => N(F, `Saved rules only, counted at ${s() ?? ""}.`)), _(q, F);
    }, L = (q) => {
      var F = fn("Not counted yet.");
      _(q, F);
    };
    W(j, (q) => {
      e(i) ? q(D) : o() ? q(O, 1) : r() ? q(B, 2) : q(L, -1);
    });
  }
  I(() => {
    d = Ge(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), y = Ge(m, 1, "svelte-1vgp6n7", null, y, { outdated: o() || e(i) }), A.disabled = e(i), N(C, e(i) ? "Counting…" : "Recount"), P = Ge(T, 1, "svelte-1vgp6n7", null, P, { stale: o() });
  }), V("click", A, function(...q) {
    t.onfiles?.apply(this, q);
  }), _(n, c), Ft();
}
Ht(["click"]);
function Bd(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function w1(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function _1(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Hd(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Nc = "";
var b1 = /* @__PURE__ */ M('<span class="badge"> </span>'), y1 = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), x1 = /* @__PURE__ */ M('<button class="link">Name people</button>'), k1 = /* @__PURE__ */ M('<button class="link">Share</button>'), S1 = /* @__PURE__ */ M('<button class="link">Clear</button>'), M1 = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), E1 = /* @__PURE__ */ M('<span class="n"> </span>'), T1 = /* @__PURE__ */ M('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), A1 = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), R1 = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), P1 = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function qd(n, t) {
  jt(t, !0);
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
  }, i = (A) => {
    const [C, T] = [
      l[a()[A - 1]?.name],
      l[a()[A].name]
    ];
    return C !== void 0 && T !== void 0 && C !== T;
  };
  let c = /* @__PURE__ */ J(qt(Nc)), u = /* @__PURE__ */ J("");
  const d = (A) => r()[A] ?? [], g = /* @__PURE__ */ U(() => a().find((A) => A.name === e(c)) ?? a().find((A) => d(A.name).length > 0) ?? a().find(({ one: A, options: C }) => !A && C.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ U(() => e(u).trim().toLowerCase().split(/\s+/)), w = /* @__PURE__ */ U(() => (e(g)?.options ?? []).filter((A) => e(h).every((C) => A.label.toLowerCase().includes(C))));
  function k(A) {
    p(c, Nc = A, !0), p(u, "");
  }
  function b(A) {
    A.key !== "Escape" || !e(u) || (A.preventDefault(), A.stopPropagation(), p(u, ""));
  }
  var m = P1(), y = f(m);
  _t(y, 23, a, (A) => A.name, (A, C, T, P) => {
    const j = /* @__PURE__ */ U(() => d(e(C).name).length);
    var D = y1();
    let O;
    var B = f(D), L = f(B), q = v(B, 2);
    {
      var F = (te) => {
        var le = b1(), $ = f(le);
        I(() => N($, e(j))), _(te, le);
      };
      W(q, (te) => {
        e(j) && te(F);
      });
    }
    I(
      (te) => {
        O = Ge(D, 1, "item kind svelte-19tg5h7", null, O, te), ve(D, "aria-selected", e(C) === e(g)), ve(D, "data-current", e(C) === e(g)), N(L, e(C).title);
      },
      [
        () => ({
          here: e(C) === e(g),
          starts: i(e(T))
        })
      ]
    ), V("click", D, () => k(e(C).name)), _(A, D);
  });
  var S = v(y, 2);
  {
    var E = (A) => {
      var C = R1(), T = f(C), P = f(T), j = f(P), D = v(P, 2);
      {
        var O = (se) => {
          var ge = x1();
          V("click", ge, () => location.assign("/people")), _(se, ge);
        }, B = (se) => {
          var ge = k1();
          V("click", ge, () => location.assign("/accounts")), _(se, ge);
        };
        W(D, (se) => {
          e(g).name === "person" && !pn ? se(O) : e(g).name === "person" && as && se(B, 1);
        });
      }
      var L = v(D, 2);
      {
        var q = (se) => {
          var ge = S1();
          V("click", ge, () => s()(e(g).name, [])), _(se, ge);
        }, F = /* @__PURE__ */ U(() => d(e(g).name).length);
        W(L, (se) => {
          e(F) && se(q);
        });
      }
      var te = v(T, 2);
      {
        var le = (se) => {
          var ge = M1();
          I(() => ve(ge, "aria-label", `Search ${e(g).title ?? ""}`)), V("keydown", ge, b), ds(ge, () => e(u), (G) => p(u, G)), _(se, ge);
        };
        W(te, (se) => {
          e(g).options.length > o && se(le);
        });
      }
      var $ = v(te, 2);
      _t(
        $,
        21,
        () => e(w),
        (se) => se.value,
        (se, ge) => {
          const G = /* @__PURE__ */ U(() => w1(e(g), r(), e(ge).value));
          var K = T1();
          let ee;
          var X = f(K), be = v(X, 2), ye = f(be), ue = v(be, 2);
          {
            var fe = (pe) => {
              var He = E1(), Z = f(He);
              I((we) => N(Z, we), [() => ft(e(ge).count)]), _(pe, He);
            };
            W(ue, (pe) => {
              e(ge).count !== null && pe(fe);
            });
          }
          I(() => {
            ee = Ge(K, 1, "item", null, ee, { on: e(G) }), ve(K, "role", e(g).one ? "radio" : "checkbox"), ve(K, "aria-checked", e(G)), ve(K, "title", e(ge).label), Ge(X, 1, hl(e(g).one ? "tickmark" : "box")), N(ye, e(ge).label);
          }), V("click", K, () => s()(e(g).name, _1(e(g), r(), e(ge).value))), _(se, K);
        },
        (se) => {
          var ge = A1(), G = f(ge);
          I((K) => N(G, K), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), _(se, ge);
        }
      ), I(() => {
        ve(C, "aria-label", e(g).title), N(j, e(g).title), ve($, "role", e(g).one ? "radiogroup" : null), ve($, "aria-label", e(g).one ? e(g).title : null);
      }), _(A, C);
    };
    W(S, (A) => {
      e(g) && A(E);
    });
  }
  _(n, m), Ft();
}
Ht(["click", "keydown"]);
const Ud = "photolib.mix";
function z1(n, t) {
  return n[t.name] ?? t.start;
}
function O1(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function Wd(n) {
  return Object.keys(n).length > 0;
}
function Ic(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function Dc(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function C1(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function L1() {
  try {
    const n = JSON.parse(localStorage.getItem(Ud) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function N1(n) {
  try {
    localStorage.setItem(Ud, JSON.stringify(n));
  } catch {
  }
  return n;
}
var I1 = /* @__PURE__ */ M('<button class="link">Reset</button>'), D1 = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), j1 = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), F1 = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Yd(n, t) {
  jt(t, !0);
  let a = ae(t, "groups", 19, () => []), r = ae(t, "mix", 19, () => ({})), s = ae(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ J(qt({ ...r() }));
  const l = Pd((y) => s()(y), 220);
  gh(() => l.now(tc(e(o))));
  const i = /* @__PURE__ */ U(() => a().flatMap((y) => y.sliders));
  function c(y, S) {
    p(o, O1(e(o), y, S), !0), l(tc(e(o)));
  }
  function u(y) {
    p(o, y, !0), l.now(y);
  }
  var d = F1(), g = f(d), h = v(f(g), 2), w = v(h, 2);
  {
    var k = (y) => {
      var S = I1();
      V("click", S, () => u({})), _(y, S);
    }, b = /* @__PURE__ */ U(() => Wd(e(o)));
    W(w, (y) => {
      e(b) && y(k);
    });
  }
  var m = v(g, 2);
  _t(m, 21, a, (y) => y.title, (y, S) => {
    var E = j1(), A = f(E), C = f(A), T = v(A, 2);
    _t(T, 17, () => e(S).sliders, (P) => P.name, (P, j) => {
      const D = /* @__PURE__ */ U(() => z1(e(o), e(j)));
      var O = D1();
      let B;
      var L = f(O), q = f(L), F = v(L, 2);
      let te;
      var le = f(F);
      I(
        ($) => {
          ve(O, "title", e(j).about), B = Ge(O, 1, "svelte-1t49skv", null, B, { moved: e(j).name in e(o) }), N(q, e(j).label), te = Xt(F, "", te, { "--at": (e(D) + 100) / 200 }), gr(le, e(D)), ve(le, "aria-label", e(j).label), ve(le, "aria-valuetext", $);
        },
        [
          () => e(D) === 0 ? "Not counted" : `${Math.abs(e(D))}% ${e(D) < 0 ? "less" : "more"}`
        ]
      ), V("input", le, ($) => c(e(j), $.currentTarget.valueAsNumber)), V("dblclick", le, () => c(e(j), e(j).start)), _(P, O);
    }), I(() => N(C, e(S).title)), _(y, E);
  }), V("click", h, () => u(C1(e(i)))), _(n, d), Ft();
}
Ht(["click", "input", "dblclick"]);
var B1 = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function to(n, t) {
  jt(t, !0);
  let a = ae(t, "left", 3, 0), r = /* @__PURE__ */ J(null);
  _n(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = B1();
  let o;
  var l = f(s);
  So(l, () => t.children), Yn(s, (i) => p(r, i), () => e(r)), Pn(s, (i) => zn?.(i)), I(() => {
    ve(s, "aria-label", t.label), o = Xt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), V("keydown", s, function(...i) {
    wl?.apply(this, i);
  }), ya(1, s, () => tl, () => ({ duration: 180 })), ya(2, s, () => tl, () => ({ duration: 110 })), _(n, s), Ft();
}
Ht(["keydown"]);
var H1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), q1 = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), U1 = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), W1 = /* @__PURE__ */ M("<!> <!>", 1), Y1 = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), K1 = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Kd(n, t) {
  jt(t, !0);
  let a = ae(t, "offered", 3, null), r = ae(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = ae(t, "none", 3, !1), o = ae(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ U(() => a()?.levels ?? []), i = /* @__PURE__ */ U(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ J(null);
  function u(E) {
    const A = { ...t.stacking, ...E };
    r().photos > 0 ? p(c, A, !0) : o()(A);
  }
  function d(E) {
    E !== e(i) && u({ level: E === a().default ? null : E });
  }
  var g = K1(), h = f(g), w = v(f(h), 2);
  let k;
  var b = v(h, 2);
  {
    var m = (E) => {
      var A = W1(), C = Ke(A);
      {
        var T = (D) => {
          var O = q1(), B = v(f(O), 2);
          _t(B, 21, () => e(l), (F) => F.value, (F, te) => {
            var le = H1();
            let $;
            var se = f(le);
            I(() => {
              $ = Ge(le, 1, "segment", null, $, { on: e(te).value === e(i) }), ve(le, "aria-checked", e(te).value === e(i)), N(se, e(te).label);
            }), V("click", le, () => d(e(te).value)), _(F, le);
          });
          var L = v(B, 2), q = f(L);
          I((F) => N(q, F), [
            () => e(l).find((F) => F.value === e(i))?.hint ?? ""
          ]), _(D, O);
        };
        W(C, (D) => {
          e(l).length && D(T);
        });
      }
      var P = v(C, 2);
      {
        var j = (D) => {
          var O = U1();
          _(D, O);
        };
        W(P, (D) => {
          s() && D(j);
        });
      }
      _(E, A);
    };
    W(b, (E) => {
      t.stacking.on && E(m);
    });
  }
  var y = v(b, 2);
  {
    var S = (E) => {
      var A = Y1(), C = f(A), T = f(C), P = v(C, 2), j = f(P), D = v(j, 2);
      I(
        (O) => N(T, `This clears your selection of ${O ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => ft(r().photos)]
      ), V("click", j, () => p(c, null)), V("click", D, () => {
        const O = e(c);
        p(c, null), o()(O);
      }), _(E, A);
    };
    W(y, (E) => {
      e(c) && E(S);
    });
  }
  I(() => {
    ve(h, "aria-checked", t.stacking.on), k = Ge(w, 1, "switch", null, k, { on: t.stacking.on });
  }), V("click", h, () => u({ on: !t.stacking.on })), _(n, g), Ft();
}
Ht(["click"]);
var G1 = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), X1 = /* @__PURE__ */ M('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), V1 = /* @__PURE__ */ M('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Gd(n, t) {
  jt(t, !0);
  let a = ae(t, "disabled", 3, !1);
  var r = V1(), s = v(f(r), 2);
  _t(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = X1(), c = f(i);
    {
      var u = (k) => {
        var b = G1();
        I(() => ve(b, "src", `/f/${e(l).face ?? ""}`)), _(k, b);
      };
      W(c, (k) => {
        e(l).face && k(u);
      });
    }
    var d = v(c, 2), g = f(d), h = v(d, 2), w = f(h);
    I(
      (k) => {
        i.disabled = a(), N(g, `Not ${e(l).name ?? ""}`), N(w, `${k ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => ft(e(l).photos)]
    ), V("click", i, () => t.onnot(e(l))), _(o, i);
  }), _(n, r), Ft();
}
Ht(["click"]);
var J1 = /* @__PURE__ */ M('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function Z1(n, t) {
  jt(t, !0);
  let a = ae(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ J(null);
  const o = /* @__PURE__ */ U(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  _n(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = J1();
  let i;
  var c = f(l);
  Gd(c, {
    get people() {
      return t.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return t.onnot;
    }
  }), Yn(l, (u) => p(s, u), () => e(s)), Pn(l, (u) => zn?.(u)), I(() => i = Xt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), V("keydown", l, function(...u) {
    wl?.apply(this, u);
  }), ya(1, l, () => Hs, () => ({ duration: 160 })), ya(2, l, () => Hs, () => ({ duration: 100 })), _(n, l), Ft();
}
Ht(["keydown"]);
const Ln = 4, Gs = 220, Xd = 380, al = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, jc = 384, Q1 = 0.9;
function $1(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= jc ? !1 : Math.max(t, a) * r >= jc * Q1;
}
const em = 3;
function Vd(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (al[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function _l(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const qi = 28, di = 34, tm = 24, rl = 28, Jd = 14, Fc = 6, nm = 2, am = 0.375, rm = 0.95, sm = 2e-3, om = 0.01, lm = 0.12, im = 960, cm = 0.02, um = 800, dm = 640, fm = 1.5, vm = 3, hm = [1, 0.9, 0.8, 0.7], Zd = 76, Bc = 48, Un = (n) => n.t ?? 0;
function fi(n, t, a) {
  return t === 0 || Un(n[t]) !== Un(n[t - 1]) ? !0 : jr(n, t, a) !== jr(n, t - 1, a);
}
const Ui = 8;
function jr(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Ui && s < n.length && Un(n[s]) === Un(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Hc = 2 ** 20;
function gm(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && Un(n[t]) !== Un(n[t - 1]);
  let d = s && t > 0 && !u ? jr(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const w = Math.round(_l(n[h]) * Hc) / Hc, k = s ? jr(n, h, s) : d;
    l[h - t + 1] = l[h - t] + w, i[h - t + 1] = i[h - t] + w * Vd(r, n[h]), c[h - t + 1] = c[h - t] + (k === d ? 0 : 1), d = k;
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
      const k = g(h + 1, w), b = o ? (rl + Ln) * g(h, w) + Jd * k : (qi - Ln) * k;
      return (a - Ln * (w - h - 1) - b + i[w - t] - i[h - t]) / (l[w - t] - l[h - t]);
    }
  };
}
function pm(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let b = n, m; b < t; b = m) {
    for (m = b + 1; m < t && !l(m); ) m++;
    (s || !l(b) || o(b, m) < a * rm) && u.fill(1, b - n, m - n);
  }
  const d = (b) => b === n || b === t || l(b) || u[b - n] === 1, g = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), w = new Uint8Array(c + 1);
  g[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const m = b === t ? r : l(b), y = u[b - 1 - n];
    for (let S = b - 1; S >= n && !(u[S - n] !== y || y && !s && i(S + 1, b)); S--) {
      if (!d(S)) continue;
      const E = o(S, b);
      let A = Math.log(E / a) ** 2;
      if (E < a && A >= g[b - n]) break;
      let C = 0;
      if (E > a) {
        const P = sm + (m ? om : lm) * (1 - a / E);
        b === t && !r ? A = 0 : !s && P < A && ([A, C] = [P, 1]);
      }
      s && !l(S) && i(S + 1, b) && (A += cm);
      const T = g[S - n] + A;
      T < g[b - n] && (g[b - n] = T, h[b - n] = S, w[b - n] = C);
    }
  }
  const k = [];
  for (let b = t; b > n; b = k[0].from) {
    const m = h[b - n];
    k.unshift({ from: m, to: b, height: o(m, b), short: w[b - n] === 1 });
  }
  return k;
}
function mm(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Ui, d = gm(n, t, a, o, l, i), g = a <= dm && c >= Xd, h = g ? a * fm : c / (1 + am * c / a), w = g ? a * vm : um, k = a <= im;
  let b = t, m = t;
  for (; b < u; ) {
    for (; m < u && d.wide(b, m) * h < a * Fc; ) m++;
    const y = d.wide(b, m) * h < a * Fc;
    if (y && !r) break;
    const S = pm(b, m, h, y, k, d);
    y || (S.length = Math.max(1, S.length - nm));
    for (const E of S) {
      const A = E.short || E.height > w;
      s(E.from, E.to, Math.round(A ? h : E.height), A), b = E.to;
    }
  }
  return b;
}
function Wo(n, t, a, r, s, o, l = null, i = !1, c = Gs) {
  for (; ; ) {
    const u = a < t.length ? Un(t[a]) : 0;
    let d = a;
    for (; d < t.length && Un(t[d]) === u; ) d++;
    const g = d < t.length, h = g ? t.slice(0, d) : t;
    if (a = wm(n, h, a, r, g || s, o, l, i, c * hm[u]), !g) return a;
  }
}
function wm(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + Ln : 0;
  return mm(t, a, r, s, (h, w, k, b = !1) => {
    const m = [];
    for (let A = h; l && A < w; A++) {
      if (!fi(t, A, l)) continue;
      const C = jr(t, A, l), P = A === 0 || Un(t[A]) !== Un(t[A - 1]) ? void 0 : jr(t, A - 1, l);
      m.push({ at: A, day: C, month: P === void 0 || C?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const y = Un(t[h]), S = y > 0 && (h === 0 || Un(t[h - 1]) !== y), E = (m.length && !i ? di + (h > 0 && !S ? tm : 0) : 0) + (S ? Zd : 0);
    n.push({ top: d + E, height: k, from: h, to: w, lead: E, loose: b, days: m, beside: i, part: S ? y : 0 }), d += E + k + Ln;
  }, o, l, i, c);
}
function _r(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += rl + Ln + (l > n.from ? Jd : 0) : l > n.from && (o += qi - Ln));
    const i = Vd(r, t[l]), c = Math.round(_l(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Ln;
  }
  return s;
}
function zl(n, t, a, r) {
  const s = _m(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + Zd - Bc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: Bc }, ...s];
}
function _m(n, t, a, r) {
  if (!n.days.length) return [];
  const s = _r(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - Ln - rl;
    return { ...o, beside: !0, leads: l === 0, x: i, w: rl, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - qi / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - di, height: di };
  });
}
function bm(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function lo(n, t) {
  return al[n] ? bm(t, al[n].steps.length) : [];
}
function Wi(n, t, a, r) {
  const { steps: s, lean: o } = al[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, g = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: g(i), open: g(i + em * (u + 1) / t) };
  });
}
function Ol(n, t, a, r, s) {
  const o = Jn(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of _r(c, t, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function Jn(n, t, a) {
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
const Us = [95, 125, 165, Gs, 290, Xd], Yi = Us.flatMap((n, t) => t ? [Math.round(Math.sqrt(Us[t - 1] * n)), n] : [n]);
function Cs(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Yi.reduce((a, r) => t(r) < t(a) ? r : a);
}
const mo = Us[0], Ki = Us[Us.length - 1], Qd = "photos.zoom";
function fo(n, t, a = Us) {
  const r = Cs(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function $d(n) {
  return 100 * Math.log(n / mo) / Math.log(Ki / mo);
}
function ef(n) {
  return Math.round(mo * (Ki / mo) ** (n / 100));
}
function ym() {
  const n = Number(localStorage.getItem(Qd));
  return n >= mo && n <= Ki ? n : Gs;
}
function xm(n) {
  return localStorage.setItem(Qd, String(n)), n;
}
var km = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Sm = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function qc(n, t) {
  jt(t, !0);
  const a = (g, h = Zt, w = Zt, k = Zt, b = Zt, m = Zt, y = Zt, S = Zt, E = Zt) => {
    const A = /* @__PURE__ */ U(() => fo(t.size, h()));
    var C = km(), T = f(C), P = f(T);
    I(() => {
      ve(C, "title", k()), ve(C, "aria-label", w()), ve(C, "aria-disabled", e(A) === null), ve(P, "x", b()), ve(P, "y", m()), ve(P, "width", y()), ve(P, "height", S()), ve(P, "rx", E());
    }), V("click", C, () => e(A) !== null && t.onzoom(e(A))), _(g, C);
  }, r = /* @__PURE__ */ U(() => $d(t.size));
  function s(g) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!h) return;
    g.preventDefault();
    const w = fo(t.size, h, Yi);
    w !== null && t.onzoom(w);
  }
  var o = Sm(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), I(
    (g) => {
      c = Xt(i, "", c, { "--at": e(r) / 100 }), ve(u, "aria-valuetext", `${g ?? ""} pixels tall`), gr(u, e(r));
    },
    [() => Cs(t.size)]
  ), V("keydown", u, s), V("input", u, (g) => t.onzoom(ef(g.currentTarget.valueAsNumber))), _(n, o), Ft();
}
Ht(["click", "keydown", "input"]);
var Mm = /* @__PURE__ */ M('<span class="badge"> </span>'), Em = /* @__PURE__ */ M("Filters<!>", 1), Tm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Am = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Rm = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Pm = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), zm = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), Om = /* @__PURE__ */ M("<div><!> <!></div>"), Cm = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Lm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Nm = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Im = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Dm = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), jm = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Accounts</span></button>', 1), Fm = /* @__PURE__ */ M('<!> <button class="item" data-item=""><span class="name">Sign out</span></button>', 1), Bm = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), Hm = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), qm = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Um = /* @__PURE__ */ M("<button>Stack these</button>"), Wm = /* @__PURE__ */ M('<button class="menu go"> </button>'), Ym = /* @__PURE__ */ M('<span class="in svelte-zne36e"> </span>'), Km = /* @__PURE__ */ M('<button><span class="name svelte-zne36e"> </span> <!></button>'), Gm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), Xm = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Vm = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Jm = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), Zm = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Qm(n, t) {
  jt(t, !0);
  const a = (Le, vt = Zt, Bt) => {
    let Ot = /* @__PURE__ */ _o(() => bi(Bt?.(), !1));
    var xt = Tm();
    let Gt;
    var Se = f(xt);
    {
      var Ee = (lt) => {
        var ot = fn();
        I(() => N(ot, e(He))), _(lt, ot);
      }, Ne = (lt) => {
        var ot = fn("Style");
        _(lt, ot);
      }, Ve = (lt) => {
        var ot = Em(), Vt = v(Ke(ot));
        {
          var Tt = (At) => {
            var It = Mm(), Mt = f(It);
            I(() => N(Mt, e(Z))), _(At, It);
          };
          W(Vt, (At) => {
            e(Z) && At(Tt);
          });
        }
        _(lt, ot);
      }, $e = (lt) => {
        var ot = fn();
        I(() => N(ot, i().on ? "Stacks" : "Stacks off")), _(lt, ot);
      };
      W(Se, (lt) => {
        vt() === "sort" ? lt(Ee) : vt() === "mix" ? lt(Ne, 1) : vt() === "filters" ? lt(Ve, 2) : lt($e, -1);
      });
    }
    I(() => {
      Gt = Ge(xt, 1, "menu svelte-zne36e", null, Gt, { open: e(K) === vt(), on: e(Ot) }), ve(xt, "aria-expanded", e(K) === vt());
    }), V("click", xt, (lt) => Ze(vt(), lt)), _(Le, xt);
  };
  let r = ae(t, "facets", 3, null), s = ae(t, "filters", 19, () => ({})), o = ae(t, "sort", 3, "newest"), l = ae(t, "dates", 3, null), i = ae(t, "stacking", 19, () => ({ on: !1, level: null })), c = ae(t, "total", 3, null), u = ae(t, "tiles", 3, null), d = ae(t, "stacked", 3, null), g = ae(t, "loading", 3, !1), h = ae(t, "day", 3, null), w = ae(t, "selecting", 3, !1), k = ae(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = ae(t, "onfilter", 3, () => {
  }), m = ae(t, "onsort", 3, () => {
  }), y = ae(t, "mixes", 3, null), S = ae(t, "mix", 19, () => ({})), E = ae(t, "onmix", 3, () => {
  }), A = ae(t, "ondates", 3, () => {
  }), C = ae(t, "onstack", 3, () => {
  }), T = ae(t, "onzoom", 3, () => {
  }), P = ae(t, "onclear", 3, () => {
  }), j = ae(t, "onday", 3, () => {
  }), D = ae(t, "onleaveday", 3, () => {
  }), O = ae(t, "onselecting", 3, () => {
  }), B = ae(t, "oncopy", 3, () => {
  }), L = ae(t, "ondeselect", 3, () => {
  }), q = ae(t, "onstackthese", 3, null), F = ae(t, "ontakeout", 3, null), te = ae(t, "seeingOut", 3, !1), le = ae(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = ae(t, "onnot", 3, () => {
  }), se = ae(t, "fixing", 3, !1), ge = ae(t, "ontriage", 3, () => {
  }), G = ae(t, "onsignout", 3, null), K = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), ee = /* @__PURE__ */ J(null), X = /* @__PURE__ */ J(0), be = /* @__PURE__ */ J(null);
  const ye = /* @__PURE__ */ U(() => u() ?? c()), ue = /* @__PURE__ */ U(() => i().on ? d() ?? 0 : 0), fe = /* @__PURE__ */ U(() => Bd(r(), s())), pe = /* @__PURE__ */ U(() => r()?.sorts ?? []), He = /* @__PURE__ */ U(() => e(pe).find((Le) => Le.value === o())?.label ?? o()), Z = /* @__PURE__ */ U(() => Object.values(s()).reduce((Le, vt) => Le + vt.length, 0)), we = /* @__PURE__ */ U(() => Hd(e(fe), s()));
  function ce(Le) {
    b()(Le.dimension, s()[Le.dimension].filter((vt) => vt !== Le.value));
  }
  let me = /* @__PURE__ */ J(!1);
  const Je = /* @__PURE__ */ U(() => e(K) === "filters" ? e(me) : e(we).length > 0), et = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, De = /* @__PURE__ */ U(() => Math.min(et[e(K)] ?? 0, e(X))), Oe = /* @__PURE__ */ U(() => Math.max(0, Math.min((e(be)?.offsetLeft ?? 0) - 13, e(X) - e(De))));
  function Ze(Le, vt) {
    p(be, vt.currentTarget, !0), p(me, e(we).length > 0), p(K, e(K) === Le ? "" : Le, !0);
  }
  function Te() {
    p(K, ""), e(be)?.focus({ preventScroll: !0 });
  }
  function We(Le) {
    Le.key === "Escape" && e(K) && Te();
  }
  let st = /* @__PURE__ */ J(
    0
    // of the button the list of who is selected stands over
  );
  function bt(Le) {
    const { left: vt, width: Bt } = Le.currentTarget.getBoundingClientRect();
    p(st, vt + Bt / 2), Ze("who", Le);
  }
  function Ie(Le) {
    p(K, ""), $()(Le);
  }
  function Qe(Le) {
    e(K) && !Le.target.closest(".popover, [aria-haspopup]") && p(K, "");
  }
  function he(Le) {
    e(K) && !Le.target.closest(".popover, [aria-haspopup]") && p(K, "");
  }
  zt(() => {
    h()?.day, p(K, "");
  }), _n(() => {
    const Le = new ResizeObserver(([vt]) => {
      const Bt = Math.round(vt.borderBoxSize?.[0]?.blockSize ?? vt.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Bt + "px");
    });
    return Le.observe(e(ee)), () => {
      Le.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var xe = Zm();
  Nt("keydown", wn, We), Nt("pointerdown", wn, Qe), Nt("focusin", wn, he);
  var Re = Ke(xe), qe = f(Re), nt = f(qe);
  let wt;
  var Et = f(nt), ie = f(Et), ne = f(ie), Ae = v(ie, 2), je = f(Ae), ct = v(Ae, 2);
  {
    var yt = (Le) => {
      var vt = Am(), Bt = v(Ke(vt), 2), Ot = f(Bt), xt = v(Bt, 2), Gt = f(xt);
      I(
        (Se) => {
          N(Ot, Se), N(Gt, e(ue) === 1 ? "stack" : "stacks");
        },
        [() => ft(e(ue))]
      ), _(Le, vt);
    };
    W(ct, (Le) => {
      e(ue) && Le(yt);
    });
  }
  Pn(nt, (Le) => zn?.(Le));
  var Fe = v(qe, 2), Ce = f(Fe);
  let ut;
  var ht = f(Ce);
  {
    var kt = (Le) => {
      var vt = Rm(), Bt = Ke(vt), Ot = f(Bt), xt = v(Bt, 2), Gt = f(xt), Se = v(Gt, 2), Ee = f(Se), Ne = v(Se, 2), Ve = v(xt, 2), $e = f(Ve);
      a($e, () => "stacks", () => !i().on);
      var lt = v($e, 2);
      qc(lt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var ot = v(lt, 2);
      ai(ot, {}), I(
        (Vt, Tt, At) => {
          ve(Gt, "title", Vt), Gt.disabled = !h().previous, N(Ee, Tt), ve(Ne, "title", At), Ne.disabled = !h().next;
        },
        [
          () => h().previous ? wr(h().previous) : "No earlier photos",
          () => wr(h().day),
          () => h().next ? wr(h().next) : "No later photos"
        ]
      ), V("click", Ot, () => D()()), V("click", Gt, () => j()(h().previous)), V("click", Ne, () => j()(h().next)), _(Le, vt);
    }, gt = (Le) => {
      var vt = Cm(), Bt = Ke(vt), Ot = f(Bt);
      a(Ot, () => "sort");
      var xt = v(Ot, 2);
      {
        var Gt = (Mt) => {
          {
            let Pt = /* @__PURE__ */ U(() => Wd(S()));
            a(Mt, () => "mix", () => e(Pt));
          }
        };
        W(xt, (Mt) => {
          y() && Mt(Gt);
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
        var lt = (Mt) => {
          var Pt = Om();
          let vn;
          var Mn = f(Pt);
          _t(Mn, 17, () => e(we), (bn) => bn.dimension + " " + bn.value, (bn, Ut) => {
            var an = Pm(), xa = f(an), un = f(xa);
            I(() => {
              ve(an, "title", `${e(Ut).title ?? ""}: ${e(Ut).label ?? ""}`), ve(an, "aria-label", `Remove ${e(Ut).title ?? ""}: ${e(Ut).label ?? ""}`), N(un, e(Ut).label);
            }), V("click", an, () => ce(e(Ut))), _(bn, an);
          });
          var kn = v(Mn, 2);
          {
            var Fn = (bn) => {
              var Ut = zm();
              V("click", Ut, () => P()()), _(bn, Ut);
            };
            W(kn, (bn) => {
              e(we).length > 1 && bn(Fn);
            });
          }
          I(() => vn = Ge(Pt, 1, "chips svelte-zne36e", null, vn, { waiting: !e(Je) })), _(Mt, Pt);
        };
        W($e, (Mt) => {
          (e(we).length || e(Je)) && Mt(lt);
        });
      }
      var ot = v(Bt, 2), Vt = f(ot);
      qc(Vt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return T();
        }
      });
      var Tt = v(Vt, 2);
      ai(Tt, {});
      var At = v(Tt, 2);
      let It;
      I(() => {
        Ve = Ge(Ne, 1, "menu svelte-zne36e", null, Ve, { on: w() }), ve(Ne, "aria-checked", w()), It = Ge(At, 1, "menu round svelte-zne36e", null, It, { open: e(K) === "more" }), ve(At, "aria-expanded", e(K) === "more");
      }), V("click", Ne, () => O()(!w())), V("click", At, (Mt) => Ze("more", Mt)), _(Le, vt);
    };
    W(ht, (Le) => {
      h() ? Le(kt) : Le(gt, -1);
    });
  }
  Pn(Ce, (Le) => zn?.(Le));
  var Q = v(Ce, 2);
  {
    var ke = (Le) => {
      to(Le, {
        label: "Sort",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(De);
        },
        children: (vt, Bt) => {
          var Ot = Dm(), xt = Ke(Ot);
          _t(xt, 23, () => e(pe), (Ee) => Ee.value, (Ee, Ne, Ve) => {
            var $e = Lm();
            let lt;
            var ot = f($e), Vt = f(ot);
            I(() => {
              lt = Ge($e, 1, "item svelte-zne36e", null, lt, {
                pair: e(Ve) > 0 && e(Ve) % 2 === 0,
                on: e(Ne).value === o()
              }), ve($e, "aria-checked", e(Ne).value === o()), ve($e, "data-current", e(Ne).value === o()), N(Vt, e(Ne).label);
            }), V("click", $e, () => {
              m()(e(Ne).value), Te();
            }), _(Ee, $e);
          });
          var Gt = v(xt, 2);
          {
            var Se = (Ee) => {
              var Ne = Im(), Ve = v(f(Ne), 2);
              _t(Ve, 21, () => Di, ($e) => $e.value, ($e, lt) => {
                var ot = Nm();
                let Vt;
                var Tt = f(ot);
                I(() => {
                  Vt = Ge(ot, 1, "segment", null, Vt, { on: e(lt).value === l() }), ve(ot, "aria-checked", e(lt).value === l()), N(Tt, e(lt).label);
                }), V("click", ot, () => A()(e(lt).value)), _($e, ot);
              }), _(Ee, Ne);
            };
            W(Gt, (Ee) => {
              l() !== null && Ee(Se);
            });
          }
          _(vt, Ot);
        },
        $$slots: { default: !0 }
      });
    }, Be = (Le) => {
      to(Le, {
        label: "Style",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(De);
        },
        children: (vt, Bt) => {
          Yd(vt, {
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
    }, tt = (Le) => {
      to(Le, {
        label: "Filters",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(De);
        },
        children: (vt, Bt) => {
          qd(vt, {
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
    }, pt = (Le) => {
      to(Le, {
        label: "Stacks",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(De);
        },
        children: (vt, Bt) => {
          {
            let Ot = /* @__PURE__ */ U(() => r()?.stacking), xt = /* @__PURE__ */ U(() => !g() && c() !== null && c() === u());
            Kd(vt, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Ot);
              },
              get selected() {
                return k();
              },
              get none() {
                return e(xt);
              },
              get onstack() {
                return C();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, mt = (Le) => {
      to(Le, {
        label: "More",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(De);
        },
        children: (vt, Bt) => {
          var Ot = Hm(), xt = f(Ot);
          {
            var Gt = (Ee) => {
              var Ne = Fm(), Ve = Ke(Ne);
              {
                var $e = (ot) => {
                  var Vt = jm(), Tt = Ke(Vt), At = v(Tt, 2);
                  V("click", Tt, () => location.assign("/people")), V("click", At, () => location.assign("/accounts")), _(ot, Vt);
                };
                W(Ve, (ot) => {
                  as && ot($e);
                });
              }
              var lt = v(Ve, 2);
              V("click", lt, () => G()()), _(Ee, Ne);
            }, Se = (Ee) => {
              var Ne = Bm(), Ve = Ke(Ne), $e = v(Ve, 2), lt = v($e, 2), ot = v(lt, 2);
              V("click", Ve, () => location.assign("/add")), V("click", $e, () => location.assign("/people")), V("click", lt, () => ge()()), V("click", ot, () => location.assign("/out")), _(Ee, Ne);
            };
            W(xt, (Ee) => {
              G() ? Ee(Gt) : Ee(Se, -1);
            });
          }
          _(vt, Ot);
        },
        $$slots: { default: !0 }
      });
    };
    W(Q, (Le) => {
      e(K) === "sort" ? Le(ke) : e(K) === "mix" && y() ? Le(Be, 1) : e(K) === "filters" ? Le(tt, 2) : e(K) === "stacks" ? Le(pt, 3) : e(K) === "more" && Le(mt, 4);
    });
  }
  Yn(Re, (Le) => p(ee, Le), () => e(ee));
  var dt = v(Re, 2);
  {
    var Rt = (Le) => {
      var vt = Jm(), Bt = Ke(vt), Ot = f(Bt);
      {
        var xt = (Ne) => {
          var Ve = Xm(), $e = Ke(Ve), lt = f($e), ot = f(lt), Vt = v(lt, 2), Tt = f(Vt), At = v(Vt, 2);
          {
            var It = (un) => {
              var sn = qm(), $t = v(Ke(sn), 2), Kn = f($t), ca = v($t, 2), hn = f(ca);
              I(
                (ua) => {
                  N(Kn, ua), N(hn, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => ft(k().stacks)]
              ), _(un, sn);
            };
            W(At, (un) => {
              k().stacks && un(It);
            });
          }
          var Mt = v($e, 2);
          {
            var Pt = (un) => {
              var sn = Um();
              let $t;
              I(() => {
                $t = Ge(sn, 1, "menu", null, $t, { go: !le().theirs }), sn.disabled = se();
              }), V("click", sn, () => q()()), _(un, sn);
            };
            W(Mt, (un) => {
              q() && un(Pt);
            });
          }
          var vn = v(Mt, 2);
          {
            var Mn = (un) => {
              var sn = Wm(), $t = f(sn);
              I(() => {
                sn.disabled = se(), N($t, te() ? "Put back" : "Take out");
              }), V("click", sn, () => F()()), _(un, sn);
            };
            W(vn, (un) => {
              F() && un(Mn);
            });
          }
          var kn = v(vn, 2);
          {
            var Fn = (un) => {
              const sn = /* @__PURE__ */ U(() => {
                const { name: Gn, photos: Ue } = le().one;
                return { name: Gn, photos: Ue };
              });
              var $t = Km();
              let Kn;
              var ca = f($t), hn = f(ca), ua = v(ca, 2);
              {
                var sr = (Gn) => {
                  var Ue = Ym(), da = f(Ue);
                  I((Sr) => N(da, `in ${Sr ?? ""}`), [() => ft(e(sn).photos)]), _(Gn, Ue);
                };
                W(ua, (Gn) => {
                  e(sn).photos < k().photos && Gn(sr);
                });
              }
              I(() => {
                Kn = Ge($t, 1, "menu not svelte-zne36e", null, Kn, { go: le().theirs }), $t.disabled = se(), ve($t, "title", `${e(sn).name ?? ""} is in none of the selected photos`), N(hn, `Not ${e(sn).name ?? ""}`);
              }), V("click", $t, () => Ie(le().one)), _(un, $t);
            };
            W(kn, (un) => {
              le().one && un(Fn);
            });
          }
          var bn = v(kn, 2);
          {
            var Ut = (un) => {
              var sn = Gm();
              let $t;
              var Kn = f(sn);
              {
                var ca = (hn) => {
                  var ua = fn("Wrong person");
                  _(hn, ua);
                };
                W(Kn, (hn) => {
                  le().one || hn(ca);
                });
              }
              I(() => {
                $t = Ge(sn, 1, "menu svelte-zne36e", null, $t, { round: le().one, open: e(K) === "who" }), sn.disabled = se(), ve(sn, "aria-label", le().one ? "Somebody else who is not in these" : null), ve(sn, "aria-expanded", e(K) === "who");
              }), V("click", sn, bt), _(un, sn);
            };
            W(bn, (un) => {
              le().all.length > 1 && un(Ut);
            });
          }
          var an = v(bn, 2), xa = v(an, 2);
          I(
            (un) => {
              N(ot, un), N(Tt, k().photos === 1 ? "photo" : "photos");
            },
            [() => ft(k().photos)]
          ), V("click", an, () => B()()), V("click", xa, () => L()()), _(Ne, Ve);
        }, Gt = (Ne) => {
          var Ve = Vm(), $e = v(Ke(Ve), 2);
          V("click", $e, () => O()(!1)), _(Ne, Ve);
        };
        W(Ot, (Ne) => {
          k().photos ? Ne(xt) : Ne(Gt, -1);
        });
      }
      Pn(Bt, (Ne) => zn?.(Ne));
      var Se = v(Bt, 2);
      {
        var Ee = (Ne) => {
          Z1(Ne, {
            get x() {
              return e(st);
            },
            get people() {
              return le().all;
            },
            get disabled() {
              return se();
            },
            onnot: Ie
          });
        };
        W(Se, (Ne) => {
          e(K) === "who" && le().all.length && Ne(Ee);
        });
      }
      ya(1, Bt, () => Hs, () => ({ duration: 180 })), ya(2, Bt, () => Hs, () => ({ duration: 120 })), _(Le, vt);
    };
    W(dt, (Le) => {
      w() && !h() && Le(Rt);
    });
  }
  I(
    (Le) => {
      wt = Ge(nt, 1, "glass lifts tally svelte-zne36e", null, wt, { paired: i().on, loading: g() }), ve(nt, "aria-busy", g()), N(ne, Le), N(je, e(ye) === 1 ? "photo" : "photos"), ut = Ge(Ce, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Je) });
    },
    [() => e(ye) === null ? "…" : ft(e(ye))]
  ), Dr(Fe, "clientWidth", (Le) => p(X, Le)), _(n, xe), Ft();
}
Ht(["click"]);
function $m(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function e0(n, { delay: t = 0, duration: a = 400, easing: r = $m, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (y) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${y[0].toUpperCase()}${y.slice(1)}`
    )
  ), g = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), w = parseFloat(o[`margin${d[0]}`]), k = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), m = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (y) => `overflow: hidden;opacity: ${Math.min(y * 20, 1) * l};${i}: ${y * c}px;padding-${u[0]}: ${y * g}px;padding-${u[1]}: ${y * h}px;margin-${u[0]}: ${y * w}px;margin-${u[1]}: ${y * k}px;border-${u[0]}-width: ${y * b}px;border-${u[1]}-width: ${y * m}px;min-${i}: 0`
  };
}
var t0 = /* @__PURE__ */ Qn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function rs(n, t) {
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
  var r = t0(), s = f(r);
  I(() => ve(s, "d", a[t.name])), _(n, r);
}
var n0 = /* @__PURE__ */ M('<span class="n"> </span>'), a0 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), r0 = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), s0 = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), o0 = /* @__PURE__ */ M('<button class="item own svelte-1rx2grp" data-item=""><span class="name">Let this app update itself<small class="svelte-1rx2grp">Android asks you to allow it, once</small></span></button>'), l0 = /* @__PURE__ */ M('<p class="quiet svelte-1rx2grp">A newer version of this app installs itself a while after you close it.</p>'), i0 = /* @__PURE__ */ M('<p class="quiet svelte-1rx2grp">There is a newer version of this app. Open this site in Chrome to get it, and install it over this one.</p>'), c0 = /* @__PURE__ */ M('<a class="item own svelte-1rx2grp" href="/app" download="" data-item=""><span class="name">Get the Android app<small class="svelte-1rx2grp">It brings photos in with the app closed</small></span></a>'), u0 = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <!> <p class="quiet svelte-1rx2grp"> </p></div>');
function d0(n, t) {
  jt(t, !0), _n(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [gl]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ U(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((E) => {
      const [A, C] = a[E.edge] ?? [`Up to ${E.edge} pixels`, "To zoom in further"];
      return { ...E, name: A, hint: C };
    })
  ]), s = /* @__PURE__ */ U(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ U(() => `${aa(t.keeping.done)} of ${aa(t.keeping.total)}`), l = /* @__PURE__ */ U(() => t.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ U(() => ({
    working: t.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    sealing: `Encrypting the photos already here: ${e(o)}. ${e(l)}`,
    wifi: `${t.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: t.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? "");
  var c = u0(), u = f(c);
  _t(u, 21, () => e(r), (E) => E.edge, (E, A) => {
    var C = a0();
    let T;
    var P = f(C), j = f(P), D = v(j), O = f(D), B = v(P, 2);
    {
      var L = (q) => {
        var F = n0(), te = f(F);
        I((le) => N(te, le), [() => aa(e(A).bytes)]), _(q, F);
      };
      W(B, (q) => {
        e(A).bytes && q(L);
      });
    }
    I(() => {
      T = Ge(C, 1, "item svelte-1rx2grp", null, T, { on: e(A).edge === t.keeping.level }), ve(C, "aria-checked", e(A).edge === t.keeping.level), N(j, e(A).name), N(O, e(A).hint);
    }), V("click", C, () => e(A).edge !== t.keeping.level && t.onkeep(e(A).edge)), _(E, C);
  });
  var d = v(u, 2);
  {
    var g = (E) => {
      var A = s0(), C = f(A);
      {
        var T = (D) => {
          var O = r0(), B = f(O);
          let L;
          I(() => L = Xt(B, "", L, { width: `${e(s) * 100}%` })), _(D, O);
        };
        W(C, (D) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && D(T);
        });
      }
      var P = v(C, 2), j = f(P);
      I(() => N(j, e(i))), _(E, A);
    };
    W(d, (E) => {
      t.keeping.level && e(i) && E(g);
    });
  }
  var h = v(d, 2);
  {
    var w = (E) => {
      var A = o0();
      V("click", A, () => t.onallow()), _(E, A);
    }, k = (E) => {
      var A = l0();
      _(E, A);
    }, b = (E) => {
      var A = i0();
      _(E, A);
    }, m = (E) => {
      var A = c0();
      _(E, A);
    };
    W(h, (E) => {
      t.keeping.updates === !1 ? E(w) : t.keeping.app && t.keeping.updates ? E(k, 1) : t.keeping.app && t.keeping.closed ? E(b, 2) : t.keeping.app && E(m, 3);
    });
  }
  var y = v(h, 2), S = f(y);
  I(() => N(S, `${t.keeping.sealed ? "Kept photos are encrypted, and open" : "Kept photos open"} without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.`)), _(n, c), Ft();
}
Ht(["click"]);
var f0 = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function Kr(n, t) {
  jt(t, !0);
  let a = ae(t, "slim", 3, !1), r = /* @__PURE__ */ J(null);
  _n(() => e(r).focus({ preventScroll: !0 }));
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
  var o = f0();
  let l;
  var i = f(o);
  So(i, () => t.children), Yn(o, (c) => p(r, c), () => e(r)), Pn(o, (c) => zn?.(c)), I(() => {
    l = Ge(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ve(o, "aria-label", t.label);
  }), V("keydown", o, function(...c) {
    wl?.apply(this, c);
  }), ya(1, o, () => s, () => ({ duration: 240 })), ya(2, o, () => s, () => ({ duration: 120 })), _(n, o), Ft();
}
Ht(["keydown"]);
var v0 = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function h0(n, t) {
  jt(t, !0);
  let a = /* @__PURE__ */ J(!1);
  const r = /* @__PURE__ */ U(() => $d(t.size) / 100);
  function s(b) {
    const m = fo(t.size, b);
    m !== null && t.onzoom(m);
  }
  function o(b) {
    const m = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    m && (b.preventDefault(), b.stopPropagation(), s(m));
  }
  var l = v0();
  let i, c;
  var u = f(l), d = f(u);
  rs(d, { name: "smaller" });
  var g = v(u, 2), h = v(f(g), 4), w = v(g, 2), k = f(w);
  rs(k, { name: "larger" }), I(
    (b, m) => {
      i = Ge(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Xt(l, "", c, { "--at": e(r) }), u.disabled = b, ve(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), gr(h, e(r) * 100), w.disabled = m;
    },
    [
      () => fo(t.size, -1) === null,
      () => fo(t.size, 1) === null
    ]
  ), V("click", u, () => s(-1)), V("input", h, (b) => t.onzoom(ef(b.currentTarget.valueAsNumber))), V("keydown", h, o), V("pointerdown", h, () => p(a, !0)), V("pointerup", h, () => p(a, !1)), Nt("pointercancel", h, () => p(a, !1)), V("change", h, () => p(a, !1)), V("click", w, () => s(1)), _(n, l), Ft();
}
Ht([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const ys = (n, t = Zt, a = Zt, r = Zt, s) => {
  let o = /* @__PURE__ */ _o(() => bi(s?.(), !1));
  var l = m0(), i = f(l);
  rs(i, {
    get name() {
      return t();
    }
  }), I(() => {
    ve(l, "aria-label", a()), l.disabled = e(o);
  }), V("click", l, function(...c) {
    r()?.apply(this, c);
  }), _(n, l);
}, Uc = (n, t = Zt, a = Zt, r = Zt, s = Zt) => {
  var o = b0();
  _t(o, 21, a, (l) => l.value, (l, i) => {
    var c = _0();
    let u;
    var d = f(c);
    I(() => {
      u = Ge(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ve(c, "aria-checked", e(i).value === r()), N(d, e(i).label);
    }), V("click", c, () => s()(e(i).value)), _(l, c);
  }), I(() => ve(o, "aria-label", t())), _(n, o);
};
var g0 = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), p0 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), m0 = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), w0 = /* @__PURE__ */ M("<!> <!> <!>", 1), _0 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), b0 = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), y0 = /* @__PURE__ */ M('<button aria-label="People"><!></button>'), x0 = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), k0 = /* @__PURE__ */ M('<button aria-label="Sign out"><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd">Sign out</span></span></button>'), S0 = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), M0 = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), E0 = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), T0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), A0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), R0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), P0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), z0 = /* @__PURE__ */ M('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), O0 = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), C0 = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), L0 = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), N0 = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), I0 = /* @__PURE__ */ M('<button class="clear svelte-cmxzsd">Accounts</button>'), D0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), j0 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), F0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), B0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), H0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), q0 = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), U0 = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), W0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), Y0 = /* @__PURE__ */ M('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function K0(n, t) {
  jt(t, !0);
  const a = (Se, Ee = Zt, Ne = Zt, Ve = Zt, $e) => {
    let lt = /* @__PURE__ */ _o(() => bi($e?.(), 0));
    var ot = p0();
    let Vt;
    var Tt = f(ot);
    rs(Tt, {
      get name() {
        return Ne();
      }
    });
    var At = v(Tt, 2);
    {
      var It = (Mt) => {
        var Pt = g0(), vn = f(Pt);
        I(() => N(vn, e(lt))), _(Mt, Pt);
      };
      W(At, (Mt) => {
        e(lt) && Mt(It);
      });
    }
    I(() => {
      Vt = Ge(ot, 1, "tool svelte-cmxzsd", null, Vt, { on: e(ye) === Ee() }), ve(ot, "aria-label", Ve()), ve(ot, "aria-expanded", e(ye) === Ee());
    }), V("click", ot, (Mt) => Ie(Ee(), Mt)), _(Se, ot);
  }, r = (Se) => {
    var Ee = w0(), Ne = Ke(Ee);
    a(Ne, () => "stacks", () => "stacks", () => "Stacks");
    var Ve = v(Ne, 2);
    a(Ve, () => "zoom", () => "zoom", () => "Zoom");
    var $e = v(Ve, 2);
    ys($e, () => e(He) === "dark" ? "sun" : "moon", () => e(He) === "dark" ? "White background" : "Black background", () => () => p(He, Ci(e(He) === "dark" ? "light" : "dark"), !0)), _(Se, Ee);
  };
  let s = ae(t, "facets", 3, null), o = ae(t, "filters", 19, () => ({})), l = ae(t, "sort", 3, "newest"), i = ae(t, "dates", 3, null), c = ae(t, "stacking", 19, () => ({ on: !1, level: null })), u = ae(t, "total", 3, null), d = ae(t, "tiles", 3, null), g = ae(t, "stacked", 3, null), h = ae(t, "loading", 3, !1), w = ae(t, "day", 3, null), k = ae(t, "selecting", 3, !1), b = ae(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = ae(t, "onfilter", 3, () => {
  }), y = ae(t, "onsort", 3, () => {
  }), S = ae(t, "mixes", 3, null), E = ae(t, "mix", 19, () => ({})), A = ae(t, "onmix", 3, () => {
  }), C = ae(t, "ondates", 3, () => {
  }), T = ae(t, "onstack", 3, () => {
  }), P = ae(t, "onzoom", 3, () => {
  }), j = ae(t, "onclear", 3, () => {
  }), D = ae(t, "onday", 3, () => {
  }), O = ae(t, "onleaveday", 3, () => {
  }), B = ae(t, "onselecting", 3, () => {
  }), L = ae(t, "oncopy", 3, () => {
  }), q = ae(t, "onstackthese", 3, null), F = ae(t, "ontakeout", 3, null), te = ae(t, "seeingOut", 3, !1), le = ae(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), $ = ae(t, "onnot", 3, () => {
  }), se = ae(t, "fixing", 3, !1), ge = ae(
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
  }), be = ae(
    t,
    "onallow",
    3,
    () => {
    }
    // the app is to be let update itself
  ), ye = /* @__PURE__ */ J(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), ue = /* @__PURE__ */ J(0), fe = null, pe = /* @__PURE__ */ J(null), He = /* @__PURE__ */ J(qt(Oi())), Z = /* @__PURE__ */ J(
    !1
    // the corner's icon has opened into its words
  );
  const we = /* @__PURE__ */ U(() => d() ?? u()), ce = /* @__PURE__ */ U(() => c().on ? g() ?? 0 : 0), me = /* @__PURE__ */ U(() => Bd(s(), o())), Je = /* @__PURE__ */ U(() => Hd(e(me), o())), et = /* @__PURE__ */ U(() => k() && !w()), De = (Se, Ee) => `${ft(Se)} ${Se === 1 ? Ee : Ee + "s"}`, Oe = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ze = /* @__PURE__ */ U(() => s()?.sorts ?? []), Te = /* @__PURE__ */ U(() => e(Ze).flatMap((Se, Ee) => Ee % 2 ? [] : [
    {
      name: Oe[Se.value] ?? Se.label,
      ways: e(Ze).slice(Ee, Ee + 2)
    }
  ])), We = /* @__PURE__ */ U(() => e(Te).find(({ ways: Se }) => Se.some((Ee) => Ee.value === l()))), st = /* @__PURE__ */ U(() => e(Ze).find((Se) => Se.value === l())?.label ?? "");
  function bt(Se) {
    m()(Se.dimension, o()[Se.dimension].filter((Ee) => Ee !== Se.value));
  }
  function Ie(Se, Ee) {
    fe = Ee.currentTarget;
    const { left: Ne, width: Ve } = fe.getBoundingClientRect();
    p(ue, Ne + Ve / 2), p(ye, e(ye) === Se ? "" : Se, !0);
  }
  zt(() => e(ye) ? Bs(() => p(ye, "")) : void 0), zt(() => e(et) && !e(ye) ? Bs(() => B()(!1)) : void 0);
  function Qe(Se) {
    Se.key !== "Escape" || !e(ye) || (p(ye, ""), fe?.focus({ preventScroll: !0 }));
  }
  function he() {
    e(Z) && ge()(), p(Z, !e(Z));
  }
  zt(() => {
    if (!e(Z)) return;
    const Se = setTimeout(() => p(Z, !1), 5e3);
    return () => clearTimeout(Se);
  });
  function xe(Se) {
    Se.target.closest(".out") || p(Z, !1), !(!e(ye) || Se.target.closest(".popover, .pill, .corner")) && (Se.preventDefault(), Se.stopPropagation(), p(ye, ""));
  }
  zt(() => {
    w()?.day, e(et), p(ye, "");
  }), zt(() => document.documentElement.style.setProperty("--rail", e(ye) || e(Z) ? "hidden" : "visible"));
  const Re = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  _n(() => {
    const Se = document.documentElement.style, Ee = new ResizeObserver(() => Se.setProperty("--header-h", `calc(${e(pe).offsetHeight}px - var(--header-top))`));
    Ee.observe(e(pe));
    for (const [Ne, Ve] of Object.entries(Re)) Se.setProperty(Ne, Ve);
    return () => {
      Ee.disconnect();
      for (const Ne in Re) Se.removeProperty(Ne);
    };
  });
  var qe = Y0();
  Nt("keydown", wn, Qe), Nt("click", wn, xe, !0);
  var nt = Ke(qe);
  let wt;
  var Et = f(nt);
  let ie;
  var ne = f(Et), Ae = v(Et, 2), je = f(Ae), ct = v(Ae, 2);
  {
    var yt = (Se) => {
      var Ee = y0();
      let Ne;
      var Ve = f(Ee);
      rs(Ve, { name: "person" }), I(() => Ne = Ge(Ee, 1, "corner svelte-cmxzsd", null, Ne, { away: e(Z), beside: K() })), V("click", Ee, () => G()()), _(Se, Ee);
    };
    W(ct, (Se) => {
      G() && !w() && Se(yt);
    });
  }
  var Fe = v(ct, 2);
  {
    var Ce = (Se) => {
      var Ee = x0();
      let Ne;
      var Ve = f(Ee);
      rs(Ve, { name: "keep" }), I(() => {
        Ne = Ge(Ee, 1, "corner svelte-cmxzsd", null, Ne, { away: e(Z) }), ve(Ee, "aria-expanded", e(ye) === "keep");
      }), V("click", Ee, ($e) => Ie("keep", $e)), _(Se, Ee);
    };
    W(Fe, (Se) => {
      K() && !w() && Se(Ce);
    });
  }
  var ut = v(Fe, 2);
  {
    var ht = (Se) => {
      var Ee = k0();
      let Ne;
      var Ve = f(Ee);
      rs(Ve, { name: "out" }), I(() => {
        Ne = Ge(Ee, 1, "out svelte-cmxzsd", null, Ne, { open: e(Z) }), ve(Ee, "aria-expanded", e(Z));
      }), V("click", Ee, he), _(Se, Ee);
    };
    W(ut, (Se) => {
      ge() && !w() && Se(ht);
    });
  }
  var kt = v(ut, 2);
  {
    var gt = (Se) => {
      var Ee = M0();
      _t(Ee, 21, () => e(Je), (Ne) => Ne.dimension + " " + Ne.value, (Ne, Ve) => {
        var $e = S0(), lt = f($e), ot = f(lt);
        I(() => {
          ve($e, "aria-label", `Remove ${e(Ve).title ?? ""}: ${e(Ve).label ?? ""}`), N(ot, e(Ve).label);
        }), V("click", $e, () => bt(e(Ve))), _(Ne, $e);
      }), _(Se, Ee);
    };
    W(kt, (Se) => {
      e(Je).length && !w() && Se(gt);
    });
  }
  Yn(nt, (Se) => p(pe, Se), () => e(pe));
  var Q = v(nt, 2);
  let ke;
  var Be = f(Q);
  {
    var tt = (Se) => {
      var Ee = O0(), Ne = Ke(Ee);
      ys(Ne, () => "close", () => "Stop selecting", () => () => B()(!1));
      var Ve = v(Ne, 2), $e = f(Ve);
      {
        var lt = (At) => {
          var It = T0(), Mt = Ke(It), Pt = f(Mt), vn = v(Mt, 2);
          {
            var Mn = (kn) => {
              var Fn = E0(), bn = f(Fn);
              I((Ut) => N(bn, Ut), [() => De(b().stacks, "stack")]), _(kn, Fn);
            };
            W(vn, (kn) => {
              b().stacks && kn(Mn);
            });
          }
          I((kn) => N(Pt, kn), [() => De(b().photos, "photo")]), _(At, It);
        }, ot = (At) => {
          var It = A0();
          _(At, It);
        };
        W($e, (At) => {
          b().photos ? At(lt) : At(ot, -1);
        });
      }
      var Vt = v(Ve, 2);
      {
        var Tt = (At) => {
          var It = z0(), Mt = Ke(It);
          {
            var Pt = (Ut) => {
              a(Ut, () => "who", () => "person", () => "Who is not in these photos");
            };
            W(Mt, (Ut) => {
              le().all.length && Ut(Pt);
            });
          }
          var vn = v(Mt, 2), Mn = v(vn, 2);
          {
            var kn = (Ut) => {
              var an = R0();
              I(() => an.disabled = se()), V("click", an, () => q()()), _(Ut, an);
            };
            W(Mn, (Ut) => {
              q() && Ut(kn);
            });
          }
          var Fn = v(Mn, 2);
          {
            var bn = (Ut) => {
              var an = P0(), xa = f(an);
              I(() => {
                an.disabled = se(), N(xa, te() ? "Put back" : "Take out");
              }), V("click", an, () => F()()), _(Ut, an);
            };
            W(Fn, (Ut) => {
              F() && Ut(bn);
            });
          }
          V("click", vn, () => L()()), _(At, It);
        };
        W(Vt, (At) => {
          b().photos && At(Tt);
        });
      }
      _(Se, Ee);
    }, pt = (Se) => {
      var Ee = C0(), Ne = Ke(Ee);
      ys(Ne, () => "close", () => "Back to all photos", () => () => O()());
      var Ve = v(Ne, 2);
      ys(Ve, () => "back", () => "Previous day", () => () => D()(w().previous), () => !w().previous);
      var $e = v(Ve, 2);
      ys($e, () => "next", () => "Next day", () => () => D()(w().next), () => !w().next);
      var lt = v($e, 2);
      r(lt), _(Se, Ee);
    }, mt = (Se) => {
      var Ee = L0(), Ne = Ke(Ee);
      a(Ne, () => "filters", () => "filter", () => "Filters", () => e(Je).length);
      var Ve = v(Ne, 2);
      a(Ve, () => "sort", () => "sort", () => "Sort");
      var $e = v(Ve, 2);
      {
        var lt = (Tt) => {
          a(Tt, () => "mix", () => "mix", () => "Style");
        };
        W($e, (Tt) => {
          S() && Tt(lt);
        });
      }
      var ot = v($e, 2);
      r(ot);
      var Vt = v(ot, 2);
      ys(Vt, () => "select", () => "Select", () => () => B()(!0)), _(Se, Ee);
    };
    W(Be, (Se) => {
      e(et) ? Se(tt) : w() ? Se(pt, 1) : Se(mt, -1);
    });
  }
  Pn(Q, (Se) => zn?.(Se));
  var dt = v(Q, 2);
  {
    var Rt = (Se) => {
      Kr(Se, {
        label: "Filters",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          var Ve = D0(), $e = Ke(Ve), lt = v(f($e), 2);
          {
            var ot = (It) => {
              var Mt = N0(), Pt = Ke(Mt), vn = f(Pt), Mn = v(Pt, 2);
              I((kn) => N(vn, kn), [
                () => e(we) === null ? "" : De(e(we), "photo")
              ]), V("click", Mn, () => j()()), _(It, Mt);
            }, Vt = (It) => {
              var Mt = I0();
              V("click", Mt, () => location.assign("/accounts")), _(It, Mt);
            };
            W(lt, (It) => {
              e(Je).length ? It(ot) : as && It(Vt, 1);
            });
          }
          var Tt = v($e, 2), At = f(Tt);
          qd(At, {
            get dimensions() {
              return e(me);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return m();
            }
          }), _(Ee, Ve);
        },
        $$slots: { default: !0 }
      });
    }, Le = (Se) => {
      Kr(Se, {
        label: "Sort",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          var Ve = H0(), $e = v(Ke(Ve), 2), lt = f($e);
          _t(lt, 21, () => e(Te), (It) => It.name, (It, Mt) => {
            var Pt = j0();
            let vn;
            var Mn = f(Pt), kn = f(Mn);
            I(() => {
              vn = Ge(Pt, 1, "item svelte-cmxzsd", null, vn, { on: e(Mt) === e(We) }), ve(Pt, "aria-checked", e(Mt) === e(We)), N(kn, e(Mt).name);
            }), V("click", Pt, () => e(Mt) !== e(We) && y()(e(Mt).ways[0].value)), _(It, Pt);
          });
          var ot = v(lt, 2);
          {
            var Vt = (It) => {
              var Mt = F0(), Pt = f(Mt);
              Uc(Pt, () => "Order", () => e(We).ways, l, y), _(It, Mt);
            };
            W(ot, (It) => {
              e(We) && It(Vt);
            });
          }
          var Tt = v(ot, 2);
          {
            var At = (It) => {
              var Mt = B0(), Pt = v(f(Mt), 2);
              Uc(Pt, () => "Dates", () => Di, i, C), ya(3, Mt, () => e0, () => ({ duration: 200 })), _(It, Mt);
            };
            W(Tt, (It) => {
              i() !== null && It(At);
            });
          }
          _(Ee, Ve);
        },
        $$slots: { default: !0 }
      });
    }, vt = (Se) => {
      Kr(Se, {
        label: "Style",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          var Ve = q0(), $e = f(Ve);
          Yd($e, {
            get groups() {
              return S();
            },
            get mix() {
              return E();
            },
            get onmix() {
              return A();
            }
          }), _(Ee, Ve);
        },
        $$slots: { default: !0 }
      });
    }, Bt = (Se) => {
      Kr(Se, {
        label: "Stacks",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          var Ve = U0(), $e = f(Ve);
          {
            let lt = /* @__PURE__ */ U(() => s()?.stacking), ot = /* @__PURE__ */ U(() => !h() && u() !== null && u() === d());
            Kd($e, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(lt);
              },
              get selected() {
                return b();
              },
              get none() {
                return e(ot);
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
    }, Ot = (Se) => {
      Kr(Se, {
        label: "Keep on this phone",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          var Ve = W0(), $e = v(Ke(Ve), 2);
          d0($e, {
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
      Kr(Se, {
        label: "Who is not in these photos",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          Gd(Ee, {
            get people() {
              return le().all;
            },
            get disabled() {
              return se();
            },
            onnot: (Ve) => {
              p(ye, ""), $()(Ve);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Gt = (Se) => {
      Kr(Se, {
        label: "Zoom",
        get from() {
          return e(ue);
        },
        slim: !0,
        children: (Ee, Ne) => {
          h0(Ee, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return P();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    W(dt, (Se) => {
      e(ye) === "filters" ? Se(Rt) : e(ye) === "sort" ? Se(Le, 1) : e(ye) === "mix" && S() ? Se(vt, 2) : e(ye) === "stacks" ? Se(Bt, 3) : e(ye) === "keep" && K() ? Se(Ot, 4) : e(ye) === "who" && le().all.length ? Se(xt, 5) : e(ye) === "zoom" && Se(Gt, 6);
    });
  }
  I(
    (Se, Ee) => {
      wt = Ge(nt, 1, "title svelte-cmxzsd", null, wt, { three: G() && K() && !w() }), ve(Et, "aria-busy", h()), ie = Ge(Et, 1, "svelte-cmxzsd", null, ie, { loading: h() }), N(ne, Se), N(je, Ee), ke = Ge(Q, 1, "glass pill svelte-cmxzsd", null, ke, { picking: e(et) });
    },
    [
      () => w() ? wr(w().day, "short") : e(we) === null ? "Photos" : De(e(we), "photo"),
      () => [
        w() ? e(we) !== null && De(e(we), "photo") : e(st),
        e(ce) > 0 && De(e(ce), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), _(n, qe), Ft();
}
Ht(["click"]);
const vo = 12, tf = (n, t, a) => ({ name: "AES-GCM", iv: n, additionalData: new TextEncoder().encode(`${t}/${a}`) });
async function G0(n, t, a, r) {
  const s = crypto.getRandomValues(new Uint8Array(vo)), o = new Uint8Array(await crypto.subtle.encrypt(tf(s, t, a), n, r)), l = new Uint8Array(vo + o.length);
  return l.set(s), l.set(o, vo), l;
}
async function X0(n, t, a, r) {
  return crypto.subtle.decrypt(tf(new Uint8Array(r, 0, vo), t, a), n, new Uint8Array(r, vo));
}
const Gi = "index.json", V0 = /^(sealed|pictures)-(\d+|full)$/, bl = () => navigator.storage.getDirectory(), Xi = (n, t) => `${t ? "pictures" : "sealed"}-${Eo(n)}`;
async function Vi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (
    const a of
    /** @type {any} */
    (await bl()).keys()
  ) {
    const [, r, s] = V0.exec(a) ?? [];
    n.includes(r) && t.add(Td(s));
  }
  return [...t];
}
const nf = () => Vi(["sealed", "pictures"]), af = () => Vi(["pictures"]);
async function vi(n, { create: t = !1, plain: a = !1 } = {}) {
  const r = await (await bl()).getDirectoryHandle(Xi(n, a), { create: t });
  let s = [];
  try {
    s = JSON.parse(await (await (await r.getFileHandle(Gi)).getFile()).text());
  } catch (o) {
    if (o.name !== "NotFoundError" && !(o instanceof SyntaxError)) throw o;
  }
  return { folder: r, packs: s };
}
async function rf(n) {
  (await af()).includes(n) && await (await bl()).removeEntry(Xi(n, !0), { recursive: !0 });
}
async function sf(n) {
  await rf(n), (await Vi(["sealed"])).includes(n) && await (await bl()).removeEntry(Xi(n, !1), { recursive: !0 });
}
class Rs extends Error {
}
async function of(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new Rs("could not be written", { cause: r });
  }
}
let J0 = 0;
async function lf(n, t, a, r) {
  const s = await Promise.all(r.map(({ s: l, bytes: i }) => G0(t, Eo(a), l, i))), o = `${Date.now().toString(36)}-${J0++}`;
  try {
    await of(n, o, new Blob(s));
  } catch (l) {
    throw await n.removeEntry(o).catch(() => {
    }), l;
  }
  return { name: o, ids: r.map(({ s: l }) => l), sizes: s.map((l) => l.length) };
}
async function Z0(n, { name: t, ids: a, sizes: r }) {
  const s = new Uint8Array(await (await (await n.getFileHandle(t)).getFile()).arrayBuffer());
  let o = 0;
  const l = a.map((i, c) => ({ s: i, bytes: s.subarray(o, o += r[c]) }));
  return o === s.length ? l : null;
}
async function Q0(n, t, a, r) {
  const s = r.length > 1 ? [r[0], r[r.length - 1]] : r;
  for (const { name: o, ids: l, sizes: i } of s) {
    const c = await (await (await n.getFileHandle(o)).getFile()).slice(0, i[0]).arrayBuffer();
    if (await X0(t, Eo(a), l[0], c).then(() => !0, () => !1)) return !0;
  }
  return !s.length;
}
const cf = (n, t) => of(n, Gi, JSON.stringify(t));
async function hi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Gi && t.add(a);
  return t;
}
async function Yo(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const $0 = {
  goesOn: !0,
  can: () => !0,
  app: () => ta.version?.() ?? 1,
  // which the first does not say
  updates: () => ta.updates?.() ?? null,
  allow: () => ta.allow?.(),
  level: () => Td(ta.level()),
  choose: (n) => ta.keep(Eo(n)),
  lock: () => ta.lock(),
  /** A later one sees to this itself. The first shows what it kept for the owner to whoever is signed in. */
  signedIn(n) {
    !ta.version && n && this.level() && ta.keep("0");
  },
  /** It says how far it is with `photosapp`, as `{state, done, total}`. */
  follow(n) {
    window.addEventListener("photosapp", (t) => n(
      /** @type {CustomEvent} */
      t.detail
    )), n(JSON.parse(ta.told()));
  },
  async settle() {
    ta.sync();
    for (const n of await nf()) await sf(n);
    return null;
  }
};
function ew(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const uf = "photos.keep", tw = 4, df = 3e3, ff = 3e7, Cl = () => Math.max(0, Number(localStorage.getItem(uf)) || 0), sl = () => navigator.serviceWorker.controller?.postMessage({ kept: !0 });
async function gi({ folder: n, packs: t }) {
  await cf(n, t), sl();
}
async function nw({ edge: n, size: t, list: a }, r, s) {
  const o = await fetch(`/many/${Eo(n)}/${a.join(",")}`, { signal: s });
  if (!o.ok) throw new Error(`/many ${o.status}`);
  const l = new Uint8Array(await o.arrayBuffer()), i = ew(l);
  if (i.length !== a.length) throw new Error("/many was cut short");
  const c = i.flatMap((u, d) => u ? [{ s: a[d], bytes: l.subarray(...u) }] : []);
  !c.length || s.aborted || t.packs.push(await lf(t.folder, r, n, c));
}
const Ll = (n) => n.reduce((t, a) => t + a, 0);
async function vf(n, t) {
  const a = new AbortController(), r = AbortSignal.any([n, a.signal]);
  let s = null;
  const o = (l) => {
    s ??= l, a.abort();
  };
  return await Promise.all(Array.from({ length: tw }, () => t(r).catch(o))), s;
}
async function aw(n, t, a) {
  const r = [];
  for (const i of await af()) {
    const { folder: c, packs: u } = await vi(i, { plain: !0 }), d = await hi(c);
    r.push({ edge: i, folder: c, packs: u.filter(({ name: g }) => d.has(g)) });
  }
  if (!r.length) return;
  const s = Ll(r.flatMap(({ packs: i }) => i.flatMap(({ sizes: c }) => c)));
  let o = 0;
  a({ state: "sealing", done: o, total: s });
  const l = s > ff ? await hf() : null;
  try {
    for (const { edge: i, folder: c, packs: u } of r) {
      const d = await vi(i, { create: !0 }), g = await hi(d.folder);
      d.packs = d.packs.filter(({ name: S }) => g.delete(S)), await Yo(d.folder, g);
      const h = new Set(d.packs.flatMap(({ ids: S }) => S)), w = [];
      let k = performance.now();
      const b = async () => {
        for (let S = !1; ; S = !0) {
          const E = w.splice(0);
          try {
            await gi(d), await Yo(c, E.map(({ pack: A }) => A.name));
          } catch (A) {
            const C = E.pop();
            if (!(A instanceof Rs) || !C) throw A;
            if (w.unshift(...E), u.push(C.pack), o -= Ll(C.pack.sizes), !C.sealed) continue;
            d.packs.splice(d.packs.indexOf(C.sealed), 1), await Yo(d.folder, [C.sealed.name]);
            continue;
          }
          if (S && !E.length) throw new Rs("no room for a pack and the index");
          return E.length;
        }
      };
      let m = Promise.resolve(0);
      const y = () => (k = performance.now(), m = m.catch(() => 0).then(b));
      for (; ; ) {
        const S = await vf(t, async (A) => {
          for (let C; !A.aborted && (C = u.shift()); ) {
            try {
              const T = C.ids.every((j) => h.has(j)) ? null : await Z0(c, C), P = T && await lf(d.folder, n, i, T);
              P && d.packs.push(P), w.push({ pack: C, sealed: P });
            } catch (T) {
              throw u.push(C), T;
            }
            o += Ll(C.sizes), a({ done: o }), performance.now() - k > df && await y();
          }
        }), E = await y();
        if (t.aborted) return;
        if (!S && !u.length) break;
        if (S && !(S instanceof Rs)) throw S;
        if (!E) throw S ?? new Rs("no room for the index");
      }
      await rf(i);
    }
  } finally {
    l?.release().catch(() => {
    });
  }
  sl();
}
async function hf() {
  try {
    return await navigator.wakeLock?.request("screen");
  } catch {
    return null;
  }
}
const rw = {
  goesOn: !1,
  needsKey: !0,
  can: () => "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}),
  level: Cl,
  app: () => /Android/.test(navigator.userAgent) ? 0 : 1 / 0,
  choose(n) {
    localStorage.setItem(uf, String(n)), n && navigator.storage?.persist?.();
  },
  async settle({ signal: n, key: t, read: a, show: r, again: s, wifi: o }) {
    const l = Cl();
    for (const g of await nf()) g > l && await sf(g);
    if (sl(), !l)
      return r({ state: "", done: 0, total: 0 }), null;
    if (!t) throw new Error("no key");
    if (await aw(t, n, r), n.aborted) return null;
    const i = await a(n), c = [];
    let u = 0, d = 0;
    for (const { edge: g, bytes: h, photos: w } of i) {
      if (g > l || !w.length) continue;
      const { folder: k, packs: b } = await vi(g, { create: !0 }), m = await hi(k);
      let y = b.filter(({ name: T }) => m.has(T));
      await Q0(k, t, g, y) || (y = []);
      const { good: S, missing: E } = Uh(w, y);
      for (const { name: T } of S) m.delete(T);
      await Yo(k, m), S.length < b.length && await cf(k, S);
      const A = { folder: k, packs: S }, C = h / w.length;
      d += h, u += C * (w.length - E.length);
      for (const T of qh(E, Hh(g))) c.push({ size: A, edge: g, list: T, each: C });
    }
    return sl(), n.aborted || (r({ done: u, total: d, state: c.length ? "working" : "kept" }), !c.length) ? null : async (g) => {
      const h = new Set(c.map(({ size: k }) => k)), w = d - u > ff ? await hf() : null;
      try {
        await g();
        let k = performance.now();
        const b = await vf(n, async (m) => {
          for (let y; !m.aborted && (y = c.shift()); ) {
            if (o(), Cl() !== l) return void s();
            await nw(y, t, m), u += y.each * y.list.length, m.aborted || r({ done: u }), !(performance.now() - k < df) && (k = performance.now(), await gi(y.size));
          }
        });
        for (const m of h) await gi(m).catch(() => {
        });
        if (b) throw b;
      } finally {
        w?.release().catch(() => {
        });
      }
      n.aborted || r({ state: "kept", done: d });
    };
  }
}, On = ta ? $0 : rw, Co = "photos.keep.views", Wc = "photos.app.asked", sw = 3e4, ow = 5 * 6e4, lw = () => "serviceWorker" in navigator && "caches" in window && On.can();
class Nl extends Error {
}
function iw({ onState: n, onSaid: t, views: a }) {
  const r = { level: On.level(), offers: null, app: 0, updates: null, asks: !1, state: "", done: 0, total: 0, closed: On.goesOn, sealed: !On.goesOn || On.app() > 2 };
  let s = new AbortController(), o = Promise.resolve(), l = null, i = 0, c = 0, u = !1, d = 0;
  const g = (B) => {
    Object.assign(r, B), n({ ...r });
  }, h = On.follow ? () => {
  } : g, w = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), k = () => {
    if (w()) throw new Nl();
  }, b = () => navigator.serviceWorker.controller;
  function m() {
    return new Promise((B) => {
      const { port1: L, port2: q } = new MessageChannel();
      L.onmessage = ({ data: F }) => B(F), b().postMessage({ ask: "check", key: !!(On.needsKey && On.level()) }, [q]);
    });
  }
  async function y() {
    if (!b()) return;
    i = Date.now();
    const B = await m();
    if (t(B), !B.signedOut) {
      if (On.signedIn?.(B.who), !B.offline)
        return B.who === "" && On.updates?.() === !1 && !localStorage.getItem(Wc) && g({ asks: !0 }), l = B.key ?? null, C(B.mark);
      i = 0, On.level() && r.state !== "kept" && h({ state: "offline" });
    }
  }
  async function S(B) {
    const L = await fetch("/api/pictures", { signal: B });
    if (!L.ok) throw new Error(`/api/pictures ${L.status}`);
    const q = await L.json(), F = Wh(q);
    return d = q.app?.version ?? 0, g({ offers: Yh(F) }), A(), F;
  }
  function E() {
    localStorage.setItem(Wc, "1"), g({ asks: !1 });
  }
  const A = () => d && g({ app: d > On.app() ? d : 0, updates: On.updates?.() ?? null });
  function C(B = null) {
    s.abort(), s = new AbortController(), clearTimeout(c);
    const { signal: L } = s;
    u = !1;
    const q = () => navigator.locks.request("keep", { signal: L }, () => T(L, B));
    return o = o.then(q).catch((F) => {
      if (L.aborted) return;
      const te = F instanceof Rs;
      u = F instanceof Nl, h({ state: te ? "full" : u ? "wifi" : "offline" }), !te && !u && (c = setTimeout(() => C(B), sw));
    }), o;
  }
  async function T(B, L) {
    if (B.aborted) return;
    const q = On.level();
    g({ level: q });
    const F = await On.settle({ signal: B, key: l, read: S, show: h, again: () => C(), wifi: k });
    if (!q || B.aborted) return;
    if (w()) {
      if (F) throw new Nl();
      u = await j(L);
      return;
    }
    const te = () => D(B, L);
    await (F ? F(te) : te());
  }
  const P = (B) => `${B} ${JSON.stringify(a().map((L) => L(null)))}`, j = async (B) => !!B && (localStorage.getItem(Co) !== P(B) || !await caches.has(jh(B)));
  async function D(B, L) {
    if (!await j(L)) return;
    localStorage.removeItem(Co);
    const q = P(L);
    for (const F of a())
      for (let te = null; ; ) {
        k();
        const le = await fetch(F(te), { signal: B, priority: "low", headers: { [Fh]: "1" } });
        if (!le.ok) throw new Error(`the lists ${le.status}`);
        if (te = (await le.json()).next, !te) break;
      }
    localStorage.setItem(Co, q);
  }
  const O = () => {
    document.hidden || (A(), navigator.onLine && (u || r.state === "offline" || r.state === "wifi" || Date.now() - i > ow) && y());
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(B) {
      On.follow ? On.follow(g) : g({}), navigator.serviceWorker.addEventListener("message", ({ data: L }) => L.news ? y() : t(L)), document.addEventListener("visibilitychange", O), window.addEventListener("online", O), navigator.connection?.addEventListener?.("change", O), navigator.serviceWorker.addEventListener("controllerchange", () => i && y()), B && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, b() || await new Promise((L) => navigator.serviceWorker.addEventListener("controllerchange", L, { once: !0 })), await y();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => r.offers ? A() : S().catch(() => {
    }),
    allow() {
      E(), On.allow?.();
    },
    notNow: E,
    /** It may not have been read, so it is asked again. */
    away: () => g({ asks: !1 }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(B) {
      return On.choose(B), localStorage.removeItem(Co), g({ level: B }), h({ state: B ? "working" : "" }), b() && B ? y() : C();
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
const cw = [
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
], Yc = "That photo is no longer in the library.", Kc = "The file for that photo is not where it should be.", uw = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Yc,
  "/api/reveal 404": Yc,
  "/api/reveal 403": Kc,
  "/api/reveal 409": Kc
};
function dw(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = cw.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: uw[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function fw(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function vw(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (T) => Math.sqrt(T) * 120, easing: l = fw } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var g = hw(n), h = n.clientWidth / a.width / g, w = n.clientHeight / a.height / g, k = t.left + t.width * u, b = t.top + t.height * d, m = a.left + a.width * u, y = a.top + a.height * d, S = (k - m) * h, E = (b - y) * w, A = t.width / a.width, C = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + E * E)) : o,
    easing: l,
    css: (T, P) => {
      var j = P * S, D = P * E, O = T + P * A, B = T + P * C;
      return `transform: ${c} translate(${j}px, ${D}px) scale(${O}, ${B});`;
    }
  };
}
function hw(n) {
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
const gw = 0.92;
async function pw(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * gw : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const mw = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, ww = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, _w = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var bw = /* @__PURE__ */ Qn('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), yw = /* @__PURE__ */ Qn('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), xw = /* @__PURE__ */ Qn('<path d="M9 5.6v4M9 12.1v.1"></path>'), kw = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), Sw = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), Mw = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function Ew(n, t) {
  jt(t, !0);
  let a = ae(t, "state", 3, null), r = ae(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = ae(t, "pixels", 3, 0), o = ae(t, "shown", 3, !1), l = ae(t, "corner", 19, () => ({ x: 0, y: 0 })), i = ae(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ U(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ U(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var g = Mw();
  let h;
  var w = f(g);
  let k;
  var b = f(w);
  {
    var m = (y) => {
      var S = Sw(), E = Ke(S);
      let A;
      var C = v(f(E));
      {
        var T = (te) => {
          var le = bw();
          ve(le, "stroke-dasharray", c);
          let $;
          I(() => $ = Xt(le, "", $, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), _(te, le);
        };
        W(C, (te) => {
          a() !== "failed" && te(T);
        });
      }
      var P = v(C);
      {
        var j = (te) => {
          var le = yw();
          _(te, le);
        };
        W(P, (te) => {
          e(u) && te(j);
        });
      }
      var D = v(P);
      {
        var O = (te) => {
          var le = xw();
          _(te, le);
        };
        W(D, (te) => {
          a() === "failed" && te(O);
        });
      }
      var B = v(E, 2), L = f(B), q = v(B, 2);
      {
        var F = (te) => {
          var le = kw(), $ = f(le);
          I((se) => N($, se), [() => ww(s())]), _(te, le);
        };
        W(q, (te) => {
          a() === "full" && te(F);
        });
      }
      I(() => {
        A = Ge(E, 0, "svelte-90l7ri", null, A, { spins: a() === "loading" && r() === null }), N(L, e(d));
      }), _(y, S);
    };
    W(b, (y) => {
      o() && y(m);
    });
  }
  Pn(w, (y) => zn?.(y)), I(() => {
    h = Xt(g, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), k = Ge(w, 1, "glass detail svelte-90l7ri", null, k, { shown: o(), here: e(u) });
  }), _(n, g), Ft();
}
function Tw(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function Aw(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function Rw(n) {
  return { action: "remove", photos: [n.s] };
}
function Pw(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function zw(n) {
  return n?.endsWith("-alone") ?? !1;
}
const Ow = 25;
function Gc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = _l(o) * a;
    s + Ln + l > t && (r.push([]), s = -Ln), r.at(-1).push(l), s += Ln + l;
  }
  return r;
}
function Xc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(_l)));
  const o = (d) => {
    const g = Gc(n, t, d).length;
    return g * d + Ln * (g - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < Ow && r < s; d++) {
    const g = (r + s) / 2;
    o(g) ? r = g : s = g;
  }
  const l = Gc(n, t, r), i = (d) => d.reduce((g, h) => g + h, 0) + Ln * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - Ln * (l.length - 1)) / 2;
  return l.flatMap((d, g) => {
    let h = c;
    return d.map((w) => {
      const k = {
        x: Math.round(h),
        y: Math.round(u + g * (r + Ln)),
        w: Math.round(w),
        h: Math.round(r)
      };
      return h += w + Ln, k;
    });
  });
}
function Vc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function Cw(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const Vr = { scale: 1, x: 0, y: 0 }, Lw = 8, Nw = 2, Iw = 2e-3, Dw = 0.01, jw = 33, Fw = (n, t, a) => Math.max(Lw, Nw * t / (Math.max(n.w, n.h, 1) * a)), Bw = 2.5, Hw = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? jw : 1) * (a && Math.abs(n) < 50 ? Dw : Iw));
function Jc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function io(n, t, a, r, s) {
  return n.scale <= 1 ? Vr : {
    scale: n.scale,
    x: Jc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Jc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function qw(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return io({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const Uw = 8, Ww = 300, Yw = 40, Kw = 60;
function Gw({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
  const s = /* @__PURE__ */ new Map();
  let o = null, l = null, i = !1, c = { x: 0, y: 0, at: 0 }, u = null;
  function d() {
    const [b, m] = [...s.values()];
    return m ? { x: (b.x + m.x) / 2, y: (b.y + m.y) / 2, gap: Math.max(1, Math.hypot(b.x - m.x, b.y - m.y)) } : b && { ...b, gap: 0 };
  }
  function g({ pointerId: b, clientX: m, clientY: y, timeStamp: S }) {
    s.set(b, { x: m, y }), i = s.size > 1, l = { x: m, y }, c = { x: 0, y: 0, at: S }, o = d();
  }
  function h({ pointerId: b, clientX: m, clientY: y, timeStamp: S }) {
    if (!s.has(b)) return;
    if (s.set(b, { x: m, y }), !i) {
      if (Math.hypot(m - l.x, y - l.y) < Uw) return;
      i = !0, o = d(), c.at = S;
      return;
    }
    const E = d(), [A, C] = [E.x - o.x, E.y - o.y];
    if (s.size > 1) n(E.gap / o.gap, o, A, C);
    else {
      const T = Math.max(1, S - c.at);
      c = { x: c.x * 0.3 + A / T * 0.7, y: c.y * 0.3 + C / T * 0.7, at: S }, t(A, C);
    }
    o = E;
  }
  function w({ pointerId: b, clientX: m, clientY: y, timeStamp: S }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: S };
      return;
    }
    if (i) {
      S - c.at < Kw && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const E = u !== null && S - u.at < Ww && Math.hypot(m - u.x, y - u.y) < Yw;
    u = E ? null : { x: m, y, at: S }, r({ x: m, y }, E);
  }
  function k({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: g, move: h, up: w, cancel: k, moved: () => i };
}
const Il = (n) => {
  var t = Xw();
  _(n, t);
};
var Xw = /* @__PURE__ */ Qn('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Vw = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), Jw = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), Zw = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Qw = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), $w = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), e_ = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), t_ = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), n_ = /* @__PURE__ */ M("<div><!> <!></div>"), a_ = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), r_ = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), s_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), o_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), l_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), i_ = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), c_ = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function u_(n, t) {
  jt(t, !0);
  const a = (re, ze = Zt, Ye = Zt, St = Zt) => {
    var Ct = Jw(), Jt = Ke(Ct), dn = v(Jt, 2);
    let Xn;
    var ja = v(dn, 2);
    {
      var Yr = (va) => {
        var yn = Vw();
        I(() => ve(yn, "src", e(Je))), Nt("load", yn, (Sn) => {
          const Nn = (
            /** @type {HTMLImageElement} */
            Sn.currentTarget
          );
          Nn.classList.add("loaded"), p(Z, Math.max(Nn.naturalWidth, Nn.naturalHeight), !0), p(me, mw(Nn.naturalWidth, Nn.naturalHeight, Rd));
        }), Nt("error", yn, Be), _(va, yn);
      };
      W(ja, (va) => {
        ze().id === e(ce) && e(Je) && e(et) === e(ce) && va(Yr);
      });
    }
    I(
      (va, yn, Sn) => {
        ve(Jt, "src", va), ve(Jt, "decoding", pn && !St() ? "async" : "sync"), ve(dn, "src", yn), ve(dn, "decoding", e(G) >= 0 ? "sync" : "async"), Xn = Ge(dn, 1, "svelte-5g1i2z", null, Xn, Sn);
      },
      [
        () => Ts(ze().s),
        () => $o(ze().s, Math.max(Ye().w, Ye().h) * devicePixelRatio),
        () => ({ loaded: e(te).has(ze().id) })
      ]
    ), Nt("load", dn, () => p(te, new Set(e(te)).add(ze().id), !0)), _(re, Ct);
  };
  let r = ae(t, "frames", 19, () => []), s = ae(t, "cover", 3, null), o = ae(t, "origin", 3, null), l = ae(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = ae(t, "caption", 3, async () => null), c = ae(t, "onsameday", 3, null), u = ae(t, "name", 3, null), d = ae(t, "onfix", 3, () => {
  }), g = ae(t, "fixing", 3, !1), h = ae(t, "still", 3, !1), w = ae(t, "back", 3, !1), k = ae(t, "forward", 3, !1), b = ae(t, "onstep", 3, () => {
  }), m = ae(t, "onreveal", 3, null), y = ae(t, "ontakeout", 3, null), S = ae(t, "seeingOut", 3, !1), E = ae(t, "onclose", 3, () => {
  }), A = /* @__PURE__ */ J(qt(document.documentElement.clientWidth)), C = /* @__PURE__ */ J(qt(document.documentElement.clientHeight));
  const T = 84, P = 44, j = /* @__PURE__ */ U(() => e(A) < 640), D = /* @__PURE__ */ U(() => e(j) ? 64 : 28), O = /* @__PURE__ */ U(() => e(j) ? 12 : 72), B = /* @__PURE__ */ U(() => r().length > 1), L = /* @__PURE__ */ U(() => e(B) ? `${r().length} photos in this stack` : "One photo"), q = /* @__PURE__ */ U(() => r().findIndex((re) => re.id === s()));
  let F = /* @__PURE__ */ J(null), te = /* @__PURE__ */ J(qt(/* @__PURE__ */ new Set()));
  const le = /* @__PURE__ */ U(() => Math.max(0, e(A) - e(O) * 2)), $ = /* @__PURE__ */ U(() => Math.max(0, e(C) - e(D) - T)), se = /* @__PURE__ */ U(() => Xc(r(), e(le), e($)));
  let ge = /* @__PURE__ */ J(null);
  const G = /* @__PURE__ */ U(() => Cw(r(), e(ge))), K = /* @__PURE__ */ U(() => e(se).map((re, ze) => ze === e(G) ? Xc([r()[ze]], e(le), e($))[0] : re)), ee = /* @__PURE__ */ U(() => e(G) >= 0 ? `${e(G) + 1} of ${r().length}` : `${r().length} photos`), X = /* @__PURE__ */ U(() => r()[e(G) >= 0 ? e(G) : Math.max(0, e(q))]), be = 200, ye = 500, ue = /* @__PURE__ */ U(() => e(B) ? e(G) : 0);
  let fe = /* @__PURE__ */ J(Vr), pe = /* @__PURE__ */ J(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), He = /* @__PURE__ */ J(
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
  const De = /* @__PURE__ */ U(() => ({ w: e(A), h: e(C) })), Oe = (re) => ({
    ...e(K)[re],
    x: e(K)[re].x + e(O),
    y: e(K)[re].y + e(D)
  });
  function Ze(re) {
    e(ue) < 0 || e(Pt) || (re.preventDefault(), !e(we) && (Ee(), It(), Te(Hw(re), { x: re.clientX, y: re.clientY })));
  }
  function Te(re, ze) {
    const Ye = Oe(e(ue)), St = Fw(Ye, e(Ce) === e(ce) ? e(Z) : 0, devicePixelRatio);
    p(fe, qw(e(fe), re, ze, Ye, e(De), St)), e(Ce) === e(ce) && e(me).state === "failed" && performance.now() - ke > gt && Mi(Q);
  }
  const We = 300, st = 300;
  let bt = 1, Ie = null, Qe = !1, he = 0, xe = 0, Re = 0, qe = !1, nt = !1, wt = /* @__PURE__ */ J(
    !1
    // a double tap's change of size is seen to happen
  );
  const Et = Gw({
    onpinch(re, ze, Ye, St) {
      if (e(Pt) || e(pe) > 1.01) return;
      if (e(ue) >= 0) {
        const dn = Oe(e(ue)), Xn = Ie && {
          x: dn.x + dn.w / 2 + e(fe).x + Ie.x * dn.w * e(fe).scale,
          y: dn.y + dn.h / 2 + e(fe).y + Ie.y * dn.h * e(fe).scale
        };
        Te(re, Xn ?? ze), p(fe, io(e(fe), Ye, St, dn, e(De)));
        return;
      }
      if (bt *= re, bt < 1.06) return;
      const Ct = ut(ze), Jt = Oe(Ct);
      Ie = {
        x: (ze.x - Jt.x) / Jt.w - 0.5,
        y: (ze.y - Jt.y) / Jt.h - 0.5
      }, $e(Ct, !1);
    },
    onpan(re, ze) {
      e(ue) >= 0 && e(pe) <= 1.01 && p(fe, io(e(fe), re, ze, Oe(e(ue)), e(De)));
    },
    onthrow(re, ze) {
      if (e(ue) < 0 || e(fe).scale <= 1 || Bt()) return;
      let Ye = performance.now();
      const St = (Ct) => {
        const Jt = Math.min(Math.max(Ct - Ye, 0), 32);
        if (Ye = Ct, Re = 0, e(ue) < 0 || e(Pt)) return;
        const dn = e(fe);
        if (p(fe, io(e(fe), re * Jt, ze * Jt, Oe(e(ue)), e(De))), Jt && e(
          fe
          // at its edge
        ).x === dn.x && e(fe).y === dn.y) return;
        const Xn = Math.exp(-Jt / st);
        [re, ze] = [re * Xn, ze * Xn], Math.hypot(re, ze) > 0.03 && (Re = requestAnimationFrame(St));
      };
      Re = requestAnimationFrame(St);
    },
    ontap(re, ze) {
      if (Qe) return Ut();
      !ze || e(ue) < 0 || e(Pt) || e(pe) > 1.01 || (he = performance.now() + We, Ee(), p(wt, !Bt()), e(fe).scale > 1 ? p(fe, Vr) : Te(Bw, re));
    }
  });
  function ie() {
    cancelAnimationFrame(Re), Re = 0, clearTimeout(xe);
  }
  function ne(re) {
    re.target.closest(".lane, .actions, .tools") || (qe = Re !== 0, ie(), p(wt, !1), bt = 1, Ie = null, Qe = !re.target.closest(".frame"), Et.down(re));
  }
  function Ae(re) {
    if (re.pointerType !== "touch") return Fe();
    Et.up(re), (Et.moved() || qe) && (he = performance.now() + We);
  }
  function je(re, ze) {
    performance.now() < he || (re !== e(G) ? $e(re, ze.detail === 0) : nt && ze.detail !== 0 ? (clearTimeout(xe), xe = setTimeout(() => e(G) >= 0 && !e(Pt) && lt(), We)) : lt());
  }
  function ct(re) {
    e(fe).scale <= 1 || p(we, { x: re.clientX, y: re.clientY, gone: !1 }, !0);
  }
  function yt(re) {
    if (!e(we)) return;
    const [ze, Ye] = [re.clientX - e(we).x, re.clientY - e(we).y];
    !e(we).gone && Math.hypot(ze, Ye) < 4 || (p(fe, io(e(fe), ze, Ye, Oe(e(ue)), e(De))), p(we, { x: re.clientX, y: re.clientY, gone: !0 }, !0));
  }
  function Fe() {
    if (e(we)?.gone) {
      const re = (ze) => ze.stopPropagation();
      window.addEventListener("click", re, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", re, { capture: !0 }));
    }
    p(we, null);
  }
  const Ce = /* @__PURE__ */ U(() => r()[e(ue)]?.id);
  zt(() => {
    e(Ce), p(fe, Vr), p(we, null), p(wt, !1), ie(), mn(() => e(me).state) === "loading" && p(ce, null);
  });
  function ut({ x: re, y: ze }) {
    const Ye = (St) => {
      const Ct = Oe(St);
      return Math.hypot(Ct.x + Ct.w / 2 - re, Ct.y + Ct.h / 2 - ze);
    };
    return r().reduce((St, Ct, Jt) => Ye(Jt) < Ye(St) ? Jt : St, 0);
  }
  const ht = () => !pn || _w(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), kt = /* @__PURE__ */ U(() => {
    const re = e(fe).scale * e(pe);
    if (e(Pt) || re <= 1.01 && (e(ue) < 0 || !ht())) return null;
    const { x: ze, y: Ye } = e(He), St = window.visualViewport, Ct = e(ue) < 0 ? ut({ x: ze + St.width / 2, y: Ye + St.height / 2 }) : e(ue);
    return e(K)[Ct] && Gh(Math.max(e(K)[Ct].w, e(K)[Ct].h) * devicePixelRatio * re) ? r()[Ct].id : null;
  });
  zt(() => {
    const re = e(kt) ?? (e(ue) >= 0 && !e(Pt) && ht() ? e(Ce) : null);
    if (!re) return;
    const ze = setTimeout(() => p(ce, re, !0), e(kt) ? be : ye);
    return () => clearTimeout(ze);
  }), zt(() => {
    e(kt) && p(et, e(kt), !0);
  });
  const gt = 1e3;
  let Q = /* @__PURE__ */ J(0), ke = 0;
  function Be() {
    ke = performance.now(), p(me, { state: "failed" });
  }
  zt(() => {
    e(Q);
    const re = e(ce), ze = mn(() => r().find((Ct) => Ct.id === re)?.s);
    if (p(Z, 0), p(me, { state: null }), !ze) return;
    const Ye = new AbortController();
    let St = null;
    return p(me, { state: "loading", share: null }), pw(Xh(ze), (Ct) => !Ye.signal.aborted && p(me, { state: "loading", share: Ct }), Ye.signal).then((Ct) => {
      Ye.signal.aborted || (Ct ? p(Je, St = URL.createObjectURL(Ct), !0) : p(me, { state: "most" }));
    }).catch(() => Ye.signal.aborted || Be()), () => {
      Ye.abort(), p(Je, null), St && URL.revokeObjectURL(St);
    };
  }), _n(() => {
    const re = window.visualViewport, ze = () => {
      e(pe) !== re.scale && It(), p(pe, re.scale, !0), p(He, { x: re.offsetLeft, y: re.offsetTop });
    };
    ze();
    for (const Ye of ["resize", "scroll"]) re.addEventListener(Ye, ze);
    return () => {
      for (const Ye of ["resize", "scroll"]) re.removeEventListener(Ye, ze);
    };
  });
  function tt(re, ze, Ye) {
    const St = re.id === s() || Ye === e(G) ? o() : l().get(re.id);
    return St ? Vc(
      {
        x: St.left - e(O),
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
  let dt = /* @__PURE__ */ J(null);
  const Rt = /* @__PURE__ */ U(() => e(X)?.id);
  zt(() => {
    const re = e(Rt);
    let ze = !0;
    const Ye = setTimeout(
      async () => {
        const St = await i()(re);
        ze && p(dt, St, !0);
      },
      90
    );
    return () => {
      ze = !1, clearTimeout(Ye);
    };
  });
  const Le = 220, vt = 110, Bt = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Ot = /* @__PURE__ */ J(null), xt = null, Gt = 0;
  const Se = (re) => e(F)?.querySelectorAll(".frame")[re];
  function Ee() {
    xt?.cancel(), xt = null, p(Ot, null);
  }
  async function Ne(re, ze) {
    const Ye = e(F).querySelector(".frames").getBoundingClientRect(), St = Se(re).getBoundingClientRect();
    if (Ee(), p(ge, ze, !0), Bt() || (p(Ot, r()[re].id, !0), await Ir(), !e(
      F
      // closed meanwhile
    ))) return;
    const Ct = {
      x: St.left - Ye.left,
      y: St.top - Ye.top,
      w: St.width,
      h: St.height
    }, Jt = Se(re)?.animate({ transform: [Vc(Ct, e(K)[re]) ?? "none", "none"] }, {
      duration: Le,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Jt) return Ee();
    xt = Jt, Jt.onfinish = () => xt === Jt && Ee();
  }
  let Ve = !1;
  function $e(re, ze) {
    e(Pt) || (Ve = ze, Ne(re, { id: r()[re].id, at: re }), e(F).focus({ preventScroll: !0 }));
  }
  async function lt() {
    const re = e(G);
    p(fe, Vr), await Ne(re, null), Ve && e(F) && Se(re)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function ot(re) {
    const ze = e(G) + re;
    ze < 0 || ze >= r().length || (Ee(), p(ge, { id: r()[ze].id, at: ze }, !0));
  }
  zt(() => {
    e(G), r().length < 2 && p(ge, null), Ir().then(() => {
      document.activeElement === document.body && e(F)?.focus({ preventScroll: !0 });
    });
  });
  const Vt = 1600;
  let Tt = /* @__PURE__ */ J(!1), At = 0;
  function It() {
    p(Tt, !1), clearTimeout(At), At = setTimeout(() => p(Tt, !0), Vt);
  }
  const Mt = 220;
  let Pt = /* @__PURE__ */ J(!1), vn = 0;
  const Mn = 2400, kn = /* @__PURE__ */ U(() => e(me).state !== null && e(me).state !== "loading");
  let Fn = /* @__PURE__ */ J(!1);
  zt(() => {
    if (!e(kn)) return;
    p(Fn, !0);
    const re = setTimeout(() => p(Fn, !1), Mn);
    return () => {
      clearTimeout(re), p(Fn, !1);
    };
  });
  const bn = /* @__PURE__ */ U(() => e(me).state !== null && e(fe).scale * e(pe) > 1.01 && !e(Pt) && (e(ue) < 0 || e(Ce) === e(ce)) && (!e(kn) || e(Fn) || !e(Tt)));
  function Ut() {
    e(Pt) || (Ee(), p(fe, Vr), p(mt, window.scrollY - pt), p(Pt, !0), vn = setTimeout(E(), Mt));
  }
  function an(re, ze = !1) {
    if (e(Pt)) return;
    if (e(G) < 0) {
      b()(re, ze);
      return;
    }
    const Ye = performance.now();
    ze && Ye - Gt < vt || (Gt = Ye, ot(re));
  }
  function xa(re) {
    const ze = [...e(F).querySelectorAll("button:not(:disabled)")].filter((Ct) => Ct.checkVisibility({ visibilityProperty: !0 })), Ye = ze.indexOf(document.activeElement), St = Ye >= 0 || document.activeElement === e(F);
    (re.shiftKey ? Ye > 0 : St && Ye < ze.length - 1) || (re.preventDefault(), ze.at(re.shiftKey ? -1 : 0)?.focus());
  }
  function un(re) {
    if (!(re.altKey || re.ctrlKey || re.metaKey)) {
      if (re.key === "Tab") {
        xa(re);
        return;
      }
      if (re.key === "Escape") {
        e(fe).scale > 1 ? p(fe, Vr) : e(G) >= 0 && !e(Pt) ? lt() : Ut();
        return;
      }
      if ((re.key === "Enter" || re.key === " ") && re.target === e(F)) {
        if (re.preventDefault(), re.repeat || !e(B)) return;
        e(G) >= 0 ? lt() : $e(Math.max(0, e(q)), !1);
        return;
      }
      re.key !== "ArrowLeft" && re.key !== "ArrowRight" || (re.preventDefault(), an(re.key === "ArrowLeft" ? -1 : 1, re.repeat));
    }
  }
  function sn(re) {
    if (!(re.button !== 0 || !e(F).contains(re.target))) {
      if (nt = re.pointerType === "touch", nt) return ne(re);
      re.target.closest(".frame.near") && ct(re), re.target.closest(".frame, .lane, .actions") || Ut();
    }
  }
  _n(() => Bs(Ut)), zt(() => e(G) >= 0 ? Bs(() => !e(Pt) && lt()) : void 0), _n(() => (e(F)?.focus(), It(), () => {
    xt?.cancel(), ie(), clearTimeout(At), clearTimeout(vn);
  }));
  var $t = c_();
  Nt("keydown", wn, un), Nt("pointerdown", wn, sn), Nt("pointermove", wn, (re) => (It(), re.pointerType === "touch" ? Et.move(re) : yt(re))), Nt("pointerup", wn, Ae), Nt("pointercancel", wn, (re) => (Et.cancel(re), Fe()));
  let Kn, ca;
  var hn = f($t);
  let ua, sr;
  _t(hn, 31, r, (re) => re.id, (re, ze, Ye) => {
    var St = n_();
    let Ct, Jt;
    var dn = f(St);
    {
      var Xn = (yn) => {
        var Sn = Zw(), Nn = f(Sn);
        a(Nn, () => e(ze), () => e(K)[e(Ye)], () => e(Ye) === e(q)), I(() => ve(Sn, "aria-label", e(Ye) === e(G) ? "Back to the whole stack" : `Enlarge photo ${e(Ye) + 1} of ${r().length}${e(Ye) === e(q) ? ", the cover" : ""}`)), V("click", Sn, (ir) => je(e(Ye), ir)), _(yn, Sn);
      }, ja = (yn) => {
        var Sn = Qw(), Nn = f(Sn);
        a(Nn, () => e(ze), () => e(K)[e(Ye)], () => !0), _(yn, Sn);
      };
      W(dn, (yn) => {
        e(B) ? yn(Xn) : yn(ja, -1);
      });
    }
    var Yr = v(dn, 2);
    {
      var va = (yn) => {
        var Sn = t_();
        let Nn;
        var ir = f(Sn);
        {
          var ps = (Ea) => {
            var x = $w(), R = f(x);
            Il(R), _(Ea, x);
          }, ms = (Ea) => {
            var x = e_(), R = f(x);
            Il(R), V("click", x, () => d()("cover", e(ze))), _(Ea, x);
          };
          W(ir, (Ea) => {
            e(Ye) === e(q) ? Ea(ps) : Ea(ms, -1);
          });
        }
        var ws = v(ir, 2);
        I(() => Nn = Ge(Sn, 1, "tools svelte-5g1i2z", null, Nn, {
          small: e(K)[e(Ye)].w < 264,
          tiny: e(K)[e(Ye)].w < 130
        })), V("click", ws, () => d()("remove", e(ze))), _(yn, Sn);
      };
      W(Yr, (yn) => {
        e(B) && u() && yn(va);
      });
    }
    I(
      (yn, Sn) => {
        Ct = Ge(St, 1, "frame svelte-5g1i2z", null, Ct, yn), Jt = Xt(St, "", Jt, Sn);
      },
      [
        () => ({
          cover: e(Ye) === e(q),
          large: e(Ye) === e(G),
          top: e(ze).id === e(Ot),
          near: e(Ye) === e(ue) && e(fe).scale > 1,
          eased: e(Ye) === e(ue) && e(wt),
          held: e(Ye) === e(ue) && e(we) !== null,
          flies: e(Ye) === e(q) || l().has(e(ze).id) || e(Pt) && e(Ye) === e(G)
        }),
        () => ({
          left: `${e(K)[e(Ye)].x ?? ""}px`,
          top: `${e(K)[e(Ye)].y ?? ""}px`,
          width: `${e(K)[e(Ye)].w ?? ""}px`,
          height: `${e(K)[e(Ye)].h ?? ""}px`,
          "--flight": tt(e(ze), e(K)[e(Ye)], e(Ye)),
          scale: e(Ye) === e(ue) && e(fe).scale > 1 ? e(fe).scale : null,
          translate: e(Ye) === e(ue) && e(fe).scale > 1 ? `${e(fe).x}px ${e(fe).y}px` : null
        })
      ]
    ), th(St, () => vw, () => ({ duration: e(G) >= 0 || Bt() ? 0 : 220 })), _(re, St);
  });
  var Gn = v(hn, 2);
  let Ue;
  var da = f(Gn);
  {
    var Sr = (re) => {
      var ze = a_(), Ye = f(ze);
      I(() => N(Ye, e(ee))), _(re, ze);
    };
    W(da, (re) => {
      e(B) && re(Sr);
    });
  }
  var Fr = v(da, 2), Br = f(Fr), Da = v(Fr, 2);
  {
    var Ka = (re) => {
      var ze = r_(), Ye = Ke(ze);
      let St;
      var Ct = f(Ye);
      Il(Ct);
      var Jt = v(Ct, 1, !0), dn = v(Ye, 2), Xn = f(dn);
      I(() => {
        St = Ge(Ye, 1, "crown svelte-5g1i2z", null, St, { on: e(G) === e(q) }), ve(Ye, "aria-disabled", e(G) === e(q)), N(Jt, e(G) === e(q) ? "Cover" : "Make cover"), N(Xn, e(j) ? "Take out" : "Take out of stack");
      }), V("click", Ye, () => e(G) !== e(q) && d()("cover", e(X))), V("click", dn, () => d()("remove", e(X))), _(re, ze);
    }, vs = (re) => {
      var ze = s_(), Ye = v(f(ze)), St = f(Ye);
      I(
        (Ct) => {
          ze.disabled = !e(dt)?.day, N(St, Ct);
        },
        [() => e(dt)?.day ? ft(e(dt).count) : ""]
      ), V("click", ze, () => c()(s())), _(re, ze);
    };
    W(Da, (re) => {
      e(G) >= 0 && u() ? re(Ka) : c() && re(vs, 1);
    });
  }
  var ka = v(Da, 2);
  {
    var Xs = (re) => {
      var ze = o_();
      I(() => ve(ze, "title", e(B) && e(G) < 0 ? "Show the cover in its folder" : null)), V("click", ze, () => m()(e(X))), _(re, ze);
    };
    W(ka, (re) => {
      m() && !(e(j) && e(G) >= 0) && re(Xs);
    });
  }
  var Mr = v(ka, 2);
  {
    var hs = (re) => {
      var ze = l_(), Ye = f(ze);
      I(() => N(Ye, S() ? "Put back" : "Take out")), V("click", ze, () => y()(e(X))), _(re, ze);
    };
    W(Mr, (re) => {
      y() && (!e(B) || e(G) >= 0) && re(hs);
    });
  }
  var gs = v(Mr, 2);
  {
    var or = (re) => {
      var ze = i_(), Ye = f(ze);
      I(() => N(Ye, e(B) ? "Reset stack" : "Put back in stack")), V("click", ze, () => d()("reset")), _(re, ze);
    }, Hr = /* @__PURE__ */ U(() => e(G) < 0 && u() && (e(B) || zw(u())));
    W(gs, (re) => {
      e(Hr) && re(or);
    });
  }
  Pn(Gn, (re) => zn?.(re));
  var qr = v(Gn, 2);
  Ew(qr, hh(() => e(me), {
    get shown() {
      return e(bn);
    },
    get corner() {
      return e(He);
    },
    get pinch() {
      return e(pe);
    }
  }));
  var Er = v(qr, 2);
  let Sa, lr;
  var fa = f(Er);
  Pn(fa, (re) => zn?.(re));
  var Tr = v(Er, 2);
  let Ur, Wr;
  var rn = f(Tr);
  Pn(rn, (re) => zn?.(re));
  var Ma = v(Tr, 2);
  let $n;
  var Ga = f(Ma);
  Pn(Ga, (re) => zn?.(re)), Yn($t, (re) => p(F, re), () => e(F)), I(
    (re) => {
      Kn = Ge($t, 1, "glass pane svelte-5g1i2z", null, Kn, {
        resting: e(Tt),
        leaving: e(Pt),
        still: h(),
        fixing: g()
      }), ve($t, "aria-label", e(L)), ca = Xt($t, "", ca, {
        "--leave": "220ms",
        "touch-action": e(pe) > 1.01 ? "auto" : "none"
      }), ua = Ge(hn, 1, "frames svelte-5g1i2z", null, ua, { one: e(G) >= 0, moving: e(Ot) !== null }), sr = Xt(hn, "", sr, { inset: `${e(D) ?? ""}px ${e(O) ?? ""}px 84px` }), Ue = Ge(Gn, 1, "glass actions svelte-5g1i2z", null, Ue, { narrow: e(j) }), N(Br, re), Sa = Ge(Er, 1, "lane svelte-5g1i2z", null, Sa, { narrow: e(j) }), lr = Xt(Er, "", lr, {
        width: "44px",
        left: `${(e(j) ? e(O) : (e(O) - P) / 2) ?? ""}px`
      }), ve(fa, "title", `${e(G) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ve(fa, "aria-label", e(G) >= 0 ? "Previous in this stack" : "Previous"), fa.disabled = e(G) >= 0 ? e(G) === 0 : !w(), Ur = Ge(Tr, 1, "lane svelte-5g1i2z", null, Ur, { narrow: e(j) }), Wr = Xt(Tr, "", Wr, {
        width: "44px",
        right: `${(e(j) ? e(O) : (e(O) - P) / 2) ?? ""}px`
      }), ve(rn, "title", `${e(G) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ve(rn, "aria-label", e(G) >= 0 ? "Next in this stack" : "Next"), rn.disabled = e(G) >= 0 ? e(G) === r().length - 1 : !k(), $n = Xt(Ma, "", $n, {
        width: "44px",
        right: `${(e(j) ? e(O) : (e(O) - P) / 2) ?? ""}px`
      }), ve(Ga, "title", e(G) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(dt)?.day ? wr(e(dt).day, e(j) ? "short" : "long") : ""
    ]
  ), Nt("wheel", $t, Ze), V("click", fa, () => an(-1)), V("click", rn, () => an(1)), V("click", Ga, Ut), Dr($t, "clientWidth", (re) => p(A, re)), Dr($t, "clientHeight", (re) => p(C, re)), _(n, $t), Ft();
}
Ht(["click"]);
var d_ = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), f_ = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), v_ = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), h_ = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function g_(n, t) {
  jt(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null);
  async function o() {
    p(r, !0), p(s, null);
    try {
      p(a, await Wt.probe(), !0);
    } catch (h) {
      p(s, String(h), !0);
    } finally {
      p(r, !1);
    }
  }
  var l = h_(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var w = d_(), k = f(w);
      I(() => N(k, e(s))), _(h, w);
    }, g = (h) => {
      var w = na(), k = Ke(w);
      {
        var b = (y) => {
          var S = f_(), E = f(S);
          I(
            (A) => N(E, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${A ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), _(y, S);
        }, m = (y) => {
          var S = v_(), E = f(S), A = f(E), C = v(E, 2), T = f(C);
          I(
            (P) => {
              N(A, P), N(T, e(a).command);
            },
            [() => ft(e(a).worklist)]
          ), _(y, S);
        };
        W(k, (y) => {
          e(a).worklist === 0 ? y(b) : y(m, -1);
        });
      }
      _(h, w);
    };
    W(u, (h) => {
      e(s) ? h(d) : e(a) && h(g, 1);
    });
  }
  I(() => {
    i.disabled = e(r), N(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), V("click", i, o), _(n, l), Ft();
}
Ht(["click"]);
var p_ = /* @__PURE__ */ M("<button> </button>"), m_ = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), w_ = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), __ = /* @__PURE__ */ Qn('<path d="m3 8.5 3.2 3L13 4.5"></path>'), b_ = /* @__PURE__ */ Qn('<path d="m4 4 8 8M12 4l-8 8"></path>'), y_ = /* @__PURE__ */ Qn('<circle cx="8" cy="8"></circle>'), x_ = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), k_ = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), S_ = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), M_ = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function E_(n, t) {
  jt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(!1), o = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null);
  const c = /* @__PURE__ */ U(() => e(r)?.state === "running"), u = /* @__PURE__ */ U(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ U(() => e(r)?.steps.find((X) => X.state === "failed"));
  zt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function g() {
    try {
      const X = await Wt.rebuildStatus();
      p(r, X, !0), p(o, null), X.state === "done" && X.started_at !== e(i) && (p(i, X.started_at, !0), t.oncomplete?.());
    } catch (X) {
      p(o, String(X), !0);
    }
  }
  _n(() => {
    g();
  }), zt(() => {
    if (!e(c)) return;
    const X = setInterval(g, 700);
    return () => clearInterval(X);
  });
  async function h() {
    p(s, !0), p(o, null);
    try {
      p(r, await Wt.rebuild(), !0);
    } catch (X) {
      p(o, String(X), !0);
    }
  }
  var w = M_(), k = Ke(w), b = f(k), m = f(b), y = v(b, 2);
  {
    var S = (X) => {
      var be = p_();
      let ye;
      var ue = f(be);
      I(() => {
        ye = Ge(be, 1, "link svelte-1xjbga", null, ye, { bad: e(r).state === "failed" }), N(ue, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", be, () => p(s, !0)), _(X, be);
    };
    W(y, (X) => {
      e(r) && e(r).state !== "idle" && X(S);
    });
  }
  var E = v(k, 2), A = f(E), C = f(A), T = f(C), P = v(C, 2);
  {
    var j = (X) => {
      var be = m_(), ye = f(be);
      I(() => N(ye, e(o))), _(X, be);
    };
    W(P, (X) => {
      e(o) && X(j);
    });
  }
  var D = v(P, 2), O = f(D);
  {
    var B = (X) => {
      var be = fn();
      I(() => N(be, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), _(X, be);
    }, L = (X) => {
      var be = fn("The grid now matches your rules.");
      _(X, be);
    }, q = (X) => {
      var be = fn("This can take a few minutes. You can close this and it carries on.");
      _(X, be);
    };
    W(O, (X) => {
      e(r)?.state === "failed" ? X(B) : e(r)?.state === "done" ? X(L, 1) : e(c) && X(q, 2);
    });
  }
  var F = v(D, 2);
  {
    var te = (X) => {
      var be = w_(), ye = f(be);
      I(() => N(ye, e(r).error)), _(X, be);
    };
    W(F, (X) => {
      e(r)?.state === "failed" && X(te);
    });
  }
  var le = v(F, 2);
  _t(le, 21, () => e(r)?.steps ?? [], Ha, (X, be) => {
    var ye = k_(), ue = f(ye), fe = f(ue), pe = f(fe);
    {
      var He = (We) => {
        var st = __();
        _(We, st);
      }, Z = (We) => {
        var st = b_();
        _(We, st);
      }, we = (We) => {
        var st = y_();
        I(() => ve(st, "r", e(be).state === "running" ? 4 : 2)), _(We, st);
      };
      W(pe, (We) => {
        e(be).state === "done" ? We(He) : e(be).state === "failed" ? We(Z, 1) : We(we, -1);
      });
    }
    var ce = v(ue, 2), me = f(ce), Je = v(me), et = f(Je), De = v(ce, 2), Oe = f(De), Ze = v(De, 2);
    {
      var Te = (We) => {
        var st = x_(), bt = v(f(st), 2), Ie = f(bt);
        I(
          (Qe) => {
            st.open = e(be).state === "failed", N(Ie, Qe);
          },
          [() => e(be).log.join(`
`)]
        ), _(We, st);
      };
      W(Ze, (We) => {
        e(be).log.length && We(Te);
      });
    }
    I(() => {
      Ge(ye, 1, hl(e(be).state), "svelte-1xjbga"), N(me, a[e(be).name] ?? e(be).name), N(et, `, ${e(be).state ?? ""}`), N(Oe, e(be).seconds === null ? "" : e(be).seconds + " s");
    }), _(X, ye);
  });
  var $ = v(le, 2);
  {
    var se = (X) => {
      var be = S_(), ye = v(f(be), 6), ue = f(ye);
      I(() => N(ue, `python -m photolib.restore_state ${e(u) ?? ""}`)), _(X, be);
    };
    W($, (X) => {
      e(u) && X(se);
    });
  }
  var ge = v($, 2), G = f(ge), K = f(G), ee = v(G, 2);
  fl(ee, !0), Yn(E, (X) => p(l, X), () => e(l)), I(() => {
    b.disabled = e(c), N(m, e(c) ? "Applying…" : "Apply to grid"), N(T, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), N(K, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), V("click", b, h), Nt("close", E, () => p(s, !1)), V("click", E, (X) => X.target === e(l) && p(s, !1)), V("click", ee, () => p(s, !1)), _(n, w), Ft();
}
Ht(["click"]);
var T_ = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Zc = /* @__PURE__ */ M("<option> </option>"), A_ = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), R_ = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function P_(n, t) {
  jt(t, !0);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), g = /* @__PURE__ */ U(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ U(() => !!a() && a().op !== "is null"), w = /* @__PURE__ */ U(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ U(() => {
    if (!s())
      return o() ? "Counting…" : e(w) ? "Excludes these files." : "Keeps these files.";
    const A = s().candidate_excluded_paths - s().excluded_paths, C = aa(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!A) return "Changes nothing with your current rules.";
    const T = `${ft(Math.abs(A))} ${Math.abs(A) === 1 ? "file" : "files"} (${C})`;
    return A > 0 ? `Excludes ${T} more.` : `Brings back ${T}.`;
  });
  function b(A, C) {
    const T = { ...a(), [A]: C };
    if (A === "column") {
      const P = i[C] ?? ["="];
      P.includes(T.op) || (T.op = P[0]), T.value = d.has(C) ? 0 : "";
    }
    A === "op" && C === "is null" && (T.value = null), A === "value" && d.has(T.column) && (T.value = Number(C) || 0), t.onedit(T);
  }
  var m = na(), y = Ke(m);
  {
    var S = (A) => {
      var C = T_(), T = f(C), P = f(T), j = v(T, 2);
      I((D) => N(P, `Showing ${D ?? ""}.`), [() => nl(a()).toLowerCase()]), V("click", j, function(...D) {
        t.onclear?.apply(this, D);
      }), _(A, C);
    }, E = (A) => {
      var C = R_(), T = f(C), P = f(T), j = f(P);
      j.value = j.__value = "exclude";
      var D = v(j);
      D.value = D.__value = "include";
      var O;
      zo(P);
      var B = v(P, 2);
      _t(B, 21, () => l, Ha, (Z, we) => {
        var ce = Zc(), me = f(ce), Je = {};
        I(() => {
          N(me, c[e(we)]), Je !== (Je = e(we)) && (ce.value = (ce.__value = e(we)) ?? "");
        }), _(Z, ce);
      });
      var L;
      zo(B);
      var q = v(B, 2);
      _t(q, 21, () => e(g), Ha, (Z, we) => {
        var ce = Zc(), me = f(ce), Je = {};
        I(() => {
          N(me, u[e(we)]), Je !== (Je = e(we)) && (ce.value = (ce.__value = e(we)) ?? "");
        }), _(Z, ce);
      });
      var F;
      zo(q);
      var te = v(q, 2);
      {
        var le = (Z) => {
          var we = A_();
          I(() => gr(we, a().value ?? "")), V("input", we, (ce) => b("value", ce.currentTarget.value)), _(Z, we);
        };
        W(te, (Z) => {
          e(h) && Z(le);
        });
      }
      var $ = v(te, 2), se = f($);
      se.value = se.__value = "end";
      var ge = v(se);
      ge.value = ge.__value = "0";
      var G;
      zo($);
      var K = v(T, 2), ee = f(K), X = f(ee), be = f(X), ye = v(X, 2), ue = f(ye), fe = v(ee, 2), pe = f(fe), He = v(fe, 2);
      I(
        (Z, we, ce) => {
          O !== (O = a().decision ?? "exclude") && (P.value = (P.__value = a().decision ?? "exclude") ?? "", so(P, a().decision ?? "exclude")), L !== (L = a().column) && (B.value = (B.__value = a().column) ?? "", so(B, a().column)), F !== (F = a().op) && (q.value = (q.__value = a().op) ?? "", so(q, a().op)), G !== (G = Z) && ($.value = ($.__value = Z) ?? "", so($, Z)), N(be, e(k)), ve(ye, "title", we), N(ue, ce), fe.disabled = r(), N(pe, r() ? "Saving…" : e(w) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => v1(a()),
          () => nl(a())
        ]
      ), V("change", P, (Z) => b("decision", Z.currentTarget.value)), V("change", B, (Z) => b("column", Z.currentTarget.value)), V("change", q, (Z) => b("op", Z.currentTarget.value)), V("change", $, (Z) => b("at", Z.currentTarget.value)), V("click", fe, function(...Z) {
        t.onconfirm?.apply(this, Z);
      }), V("click", He, function(...Z) {
        t.onclear?.apply(this, Z);
      }), _(A, C);
    };
    W(y, (A) => {
      a() && t.screen.rule === !1 ? A(S) : a() && A(E, 1);
    });
  }
  _(n, m), Ft();
}
Ht(["click", "change", "input"]);
var z_ = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), O_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), C_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), L_ = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function N_(n, t) {
  jt(t, !0);
  let a = ae(t, "rules", 19, () => []), r = ae(t, "unmatched", 3, null), s = ae(t, "busy", 3, !1);
  var o = L_(), l = f(o), i = v(f(l));
  {
    var c = (b) => {
      var m = z_(), y = f(m);
      I(() => N(y, a().length)), _(b, m);
    };
    W(i, (b) => {
      a().length && b(c);
    });
  }
  var u = v(l, 2), d = f(u), g = v(u, 2), h = f(g);
  _t(h, 19, a, (b) => b.id, (b, m, y) => {
    var S = O_(), E = f(S), A = f(E), C = v(E, 2), T = f(C), P = v(C, 2);
    let j;
    var D = f(P), O = v(P, 2), B = f(O), L = v(O, 2), q = f(L), F = v(q, 2), te = v(F, 2);
    I(
      (le, $, se) => {
        N(A, e(y) + 1), ve(C, "title", e(m).predicate), N(T, le), j = Ge(P, 1, "dec svelte-aof9c2", null, j, { exclude: e(m).decision === "exclude" }), N(D, e(m).decision === "exclude" ? "Exclude" : "Keep"), N(B, `${$ ?? ""} files · ${se ?? ""}`), q.disabled = s() || e(y) === 0, ve(q, "aria-label", `Move rule ${e(y) + 1} up`), F.disabled = s() || e(y) === a().length - 1, ve(F, "aria-label", `Move rule ${e(y) + 1} down`), te.disabled = s(), ve(te, "aria-label", `Delete rule ${e(y) + 1}`);
      },
      [
        () => nl(e(m).term),
        () => ft(e(m).paths),
        () => aa(e(m).bytes)
      ]
    ), V("click", q, () => t.onmove(e(m), e(y) - 1)), V("click", F, () => t.onmove(e(m), e(y) + 1)), V("click", te, () => t.ondelete(e(m))), _(b, S);
  });
  var w = v(h, 2);
  {
    var k = (b) => {
      var m = C_(), y = v(f(m), 6), S = f(y);
      I((E, A) => N(S, `${E ?? ""} files · ${A ?? ""}`), [
        () => ft(r().paths),
        () => aa(r().bytes)
      ]), _(b, m);
    };
    W(w, (b) => {
      r() && b(k);
    });
  }
  I(() => N(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), _(n, o), Ft();
}
Ht(["click"]);
function ol(n) {
  return n.k ?? n.s;
}
function xs(n) {
  const t = n.m ?? [n];
  return {
    key: ol(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function I_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || D_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function D_(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Qc(n, t) {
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
function j_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function F_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${gf(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function gf(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function B_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return F_(n) + `
` + a;
}
function H_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => Un(n[u.from]) !== Un(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, g, h, w = null, k = !1, b = Gs) {
      (!(d === r && g === s && w === o && k === l && b === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = g, o = w, l = k, i = b), n = u, !(r <= 0) && (a = Wo(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Jn(t, u, u);
      if (!d) return;
      const g = t[d[0]];
      return c(g) ? null : jr(n, g.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => t[pf(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Jn(t, u, u);
      if (!d) return -1;
      const g = t[d[0]];
      return (g.top < u ? t[d[0] + 1] ?? g : g).from;
    },
    step: (u, d, g, h) => q_({ rows: t, items: n, width: r, look: s }, u, d, g, h)
  };
}
function pf(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function q_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = pf(n, s);
  let g;
  if (o === "ArrowUp") g = d - 1;
  else if (o === "ArrowDown") g = d + 1;
  else if (o === "PageUp") g = Math.min(d - 1, m(n[d].top - l));
  else if (o === "PageDown") g = Math.max(d + 1, m(n[d].top + l));
  else return null;
  const h = _r(n[d], t, a, r)[s - n[d].from], w = i ?? h.x + h.w / 2;
  if (g < 0 || g >= n.length) return { at: s, goal: w };
  const k = (y) => Math.max(y.x - w, w - y.x - y.w, 0);
  return { at: _r(n[g], t, a, r).reduce(
    (y, S) => k(S) < k(y) ? S : y
  ).index, goal: w };
  function m(y) {
    return Jn(n, y, y)[0];
  }
}
function U_(n, t, a, r = null) {
  const s = [];
  if (n.forEach(({ day: b, top: m }, y) => {
    if (!b) return;
    const S = b.slice(0, 4);
    s.at(-1)?.year !== S && s.push({ year: S, held: [] }), s.at(-1).held.push({ day: b, top: m, end: Math.max(m, Math.min(t, n[y + 1]?.top ?? t)) });
  }), !s.length) return { rungs: [], pitch: 0, named: !1, newest: !0 };
  const o = s.flatMap((b) => b.held), l = o[0].day > o.at(-1).day, i = s.length;
  let c = Math.max(12, Math.min(16, Math.floor((a - i * 24) / 12))), u = Math.min(36, Math.floor((a - 12 * c) / i));
  const d = u >= 14;
  d || (c = 14, u = Math.min(36, a / i));
  const g = d ? s.find((b) => b.year === r) ?? s[0] : null, h = i * u + (d ? 12 * c : 0) - Math.max(0, u - c);
  let w = Math.max(0, Math.floor((a - h) / 2));
  return { rungs: s.map((b) => {
    const m = { year: b.year, y: w, tall: u + (b === g ? 12 * c : 0), slots: Array(12).fill(null) }, y = b === g ? c : Math.max(0, u - c) / 12;
    for (const S of b.held) {
      const E = Number(S.day.slice(5, 7)) - 1, A = l ? 11 - E : E;
      m.slots[A] = { ...S, y: w + c + A * y, tall: y };
    }
    return w += m.tall, m;
  }), pitch: c, named: d, newest: l };
}
function jl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var W_ = /* @__PURE__ */ M("<b> </b>"), Y_ = /* @__PURE__ */ M("<div><span> </span> <!></div>"), K_ = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function G_(n, t) {
  jt(t, !0);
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
  const g = /* @__PURE__ */ U(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ U(() => U_(a(), e(g), e(l), e(d))), w = /* @__PURE__ */ U(() => e(h).rungs), k = /* @__PURE__ */ U(() => e(i) === null || !e(w).length ? null : jl(e(h), e(i))), b = /* @__PURE__ */ U(() => {
    const B = Array.from({ length: 12 }, (L, q) => Og(`2001-${String(q + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? B.reverse() : B;
  });
  zt(() => {
    const B = e(o)?.slice(0, 4);
    if (e(c) || !B) return;
    const L = setTimeout(() => p(d, B, !0), s);
    return () => clearTimeout(L);
  });
  let m = null;
  zt(() => {
    r() || !a().length || (m = null, mn(S));
  });
  function y({ day: B, top: L }) {
    window.scrollTo(0, L), m = { day: B, y: window.scrollY }, S();
  }
  function S() {
    m?.y !== window.scrollY && (m = null);
    const B = m ? m.day : t.dayAt(window.scrollY);
    B !== void 0 && B?.slice(0, 7) !== e(o)?.slice(0, 7) && p(o, B, !0), e(o) && p(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), _n(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const E = (B) => Math.max(0, Math.min(e(l), B.clientY - B.currentTarget.getBoundingClientRect().top));
  function A(B) {
    B.button !== 0 || !e(w).length || (B.preventDefault(), B.currentTarget.setPointerCapture(B.pointerId), p(c, !0), p(i, E(B), !0), y(jl(e(h), e(i))));
  }
  function C(B) {
    const L = e(i);
    p(i, E(B), !0), e(c) && e(i) !== L && y(jl(e(h), e(i)));
  }
  function T(B) {
    p(c, !1), p(i, null), B.pointerType !== "mouse" && p(u, !1);
  }
  function P() {
    e(c) || (p(u, !1), p(i, null));
  }
  var j = K_();
  let D, O;
  _t(j, 21, () => a().length > 1 ? e(w) : [], (B) => B.year, (B, L) => {
    const q = /* @__PURE__ */ U(() => e(o)?.startsWith(e(L).year));
    var F = Y_();
    let te, le;
    var $ = f(F);
    let se;
    var ge = f($), G = v($, 2);
    _t(G, 17, () => e(L).slots, Ha, (K, ee, X) => {
      var be = W_();
      let ye;
      Xt(be, "", {}, { "--slot": X + 1 });
      var ue = f(be);
      I(
        (fe) => {
          ye = Ge(be, 1, "svelte-13u5rpl", null, ye, fe), N(ue, e(ee) ? e(b)[X] : "");
        },
        [
          () => ({
            none: !e(ee),
            here: e(q) && e(ee)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ee) && e(ee).day === e(k)?.day
          })
        ]
      ), _(K, be);
    }), I(
      (K, ee) => {
        te = Ge(F, 1, "rung svelte-13u5rpl", null, te, { open: e(h).named && e(L).year === e(d) }), le = Xt(F, "", le, { "--y": `${e(L).y ?? ""}px` }), se = Ge($, 1, "svelte-13u5rpl", null, se, K), N(ge, ee);
      },
      [
        () => ({
          here: e(q),
          aim: e(k)?.day.startsWith(e(L).year)
        }),
        () => e(L).year.slice(2)
      ]
    ), _(B, F);
  }), I(() => {
    D = Ge(j, 1, "edge svelte-13u5rpl", null, D, { using: e(u) }), ve(j, "hidden", r()), O = Xt(j, "", O, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Nt("pointerenter", j, () => p(u, !0)), V("pointerdown", j, A), V("pointermove", j, C), V("pointerup", j, T), Nt("pointercancel", j, T), Nt("pointerleave", j, P), Dr(j, "clientHeight", (B) => p(l, B)), _(n, j), Ft();
}
Ht(["pointerdown", "pointermove", "pointerup"]);
const es = 640, X_ = es * es / 2, dr = 32, $c = 24, eu = 8, V_ = 3, J_ = 15e3, Z_ = 2, Q_ = 4, $_ = 80;
function eb(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let g = [], h = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), b = 0, m = 0, y = 0, S = 0, E = !1, A = !1;
  function C(L) {
    if (!A) {
      g = L.slice(0, dr * (E ? s.length : $c)), h = new Set(g);
      for (let q = g.length - 1; q >= 0; q--) {
        const F = o.get(g[q]);
        F !== void 0 && (o.delete(g[q]), o.set(g[q], F));
      }
      T();
    }
  }
  function T() {
    const L = performance.now();
    for (; !A && y < V_ && u.length < eu * 2; ) {
      const q = [];
      for (const F of g)
        if (!(o.has(F) || i.has(F) || L - (c.get(F) ?? -1 / 0) < J_) && q.push(F) === eu)
          break;
      if (!q.length) return;
      for (const F of q) i.add(F);
      P(q);
    }
  }
  async function P(L) {
    y++;
    try {
      const q = await fetch("/g?l=" + L.join("."));
      if (!q.ok) throw new Error(String(q.status));
      const F = new Uint8Array(await q.arrayBuffer());
      let te = L.length;
      L.forEach((le, $) => {
        if (F[$] !== 1) {
          c.set(le, performance.now()), i.delete(le);
          return;
        }
        u.push({ hash: le, data: F.subarray(te, te += X_) });
      });
    } catch {
      for (const q of L)
        c.set(q, performance.now()), i.delete(q);
    }
    y--, !A && (u.length && !S && (S = requestAnimationFrame(O)), T());
  }
  function j() {
    for (; !E; ) D();
    if (l.length) return l.pop();
    for (const [L, q] of o)
      if (!(h.has(L) || w.has(L)))
        return o.delete(L), q;
    return null;
  }
  function D() {
    const L = n.createTexture();
    if (n.bindTexture(r, L), n.texStorage3D(r, 1, t, es, es, dr), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(L), E = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const q = s.push(L) * dr - dr;
    for (let F = dr - 1; F >= 0; F--) l.push(q + F);
    E = s.length === $c;
  }
  function O() {
    if (S = 0, A) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const L = performance.now() + 2;
    for (; u.length && d.length < Q_ && performance.now() < L; ) {
      for (let q = 0; q < Z_ && u.length; ) {
        const { hash: F, data: te } = u.shift();
        if (i.delete(F), !h.has(F)) continue;
        const le = j();
        if (le === null) {
          c.set(F, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(le / dr)]), n.compressedTexSubImage3D(r, 0, 0, 0, le % dr, es, es, 1, t, te), o.set(F, le), k.add(F), q++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (S = requestAnimationFrame(O)), k.size && !m && (m = setTimeout(B, Math.max(0, b + $_ - performance.now()))), T();
  }
  function B() {
    m = 0, b = performance.now();
    const L = k;
    k = /* @__PURE__ */ new Set(), a(L);
  }
  return {
    SIDE: es,
    want: C,
    /** Where a photograph's is, or null. */
    find(L) {
      const q = o.get(L);
      return q === void 0 ? null : { texture: s[Math.floor(q / dr)], layer: q % dr };
    },
    /** These stay where they are until something else is pinned. */
    pin(L) {
      w = L;
    },
    stop() {
      A = !0, cancelAnimationFrame(S), clearTimeout(m), u.length = 0, o.clear();
    }
  };
}
const Pr = 256, tu = Pr * Pr / 2, tb = 0.9, ks = 256, nb = 128, ab = 64, nu = 2, rb = 2, sb = 5e3, ob = 8, lb = 16, ib = 4, cb = 5, au = 1, ru = [4, 4, 4, 4, 3, 2], Fl = 21, Ji = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, ub = 12, db = `#version 300 es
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
}`, fb = `#version 300 es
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
function su(n, t, { x: a, y: r, w: s, h: o }) {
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
const mi = (n) => n > Pr * tb;
function vb(n, t, a, r, s) {
  const o = s ? a - t * (1 + au) : t * au;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function hb(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, db], [n.FRAGMENT_SHADER, fb]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function gb(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? hb(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), h = [];
  let w = 0, k = !1, b = !1;
  r.useProgram(o);
  const m = (Ie) => r.getUniformLocation(o, Ie), y = m("size"), S = m("from"), E = m("to"), A = m("turn"), C = m("spread"), T = m("side"), P = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, P);
  for (const Ie of ru.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const j = eb(r, l, (Ie) => {
    for (const Qe of Ie) pe.has(Qe) && (Z = !0);
    Z && t.arrived();
  }), D = [];
  let O = 0, B = !1, L = 0, q = 0;
  function F() {
    for (; !b && !k && !B && O < nu && O + D.length < nu + rb; ) {
      const Ie = t.next(ab);
      if (!Ie.length) break;
      for (const Qe of Ie) d.add(Qe);
      le(Ie);
    }
    b || O || D.length || (g.size && !k && !q && L < ob && (q = setTimeout(te, sb * 2 ** Math.min(L++, 4))), t.idle());
  }
  function te() {
    clearTimeout(q), q = 0, B = !1;
    for (const Ie of g) d.delete(Ie);
    g.clear(), F();
  }
  async function le(Ie) {
    O++;
    try {
      const Qe = await fetch("/g?s=" + Ie.join("."));
      if (!Qe.ok) throw new Error(String(Qe.status));
      const he = new Uint8Array(await Qe.arrayBuffer()), xe = Ie.filter((Re, qe) => he[qe] === 1);
      xe.length && (D.push({ hashes: xe, data: he.subarray(Ie.length) }), L = 0), Ie.forEach((Re, qe) => he[qe] === 1 || g.add(Re));
    } catch {
      for (const Qe of Ie) g.add(Qe);
      B = !0;
    }
    O--, !b && (D.length && ge(), F());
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
    for (; D.length && !k && $.length < ib && performance.now() < Ie; ) {
      const he = D[0], xe = w % ks;
      if (xe === 0 && !K()) break;
      const Re = Math.min(lb, he.hashes.length, ks - xe);
      r.bindTexture(i, h[Math.floor(w / ks)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        xe,
        Pr,
        Pr,
        Re,
        l,
        he.data.subarray(0, Re * tu)
      );
      for (const qe of he.hashes.splice(0, Re))
        u.set(qe, w++), fe.has(qe) && (Z = !0);
      he.data = he.data.subarray(Re * tu), he.hashes.length || D.shift(), $.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Qe = !0;
    }
    k && (D.length = 0), Qe && t.arrived(), D.length && ge(), F();
  }
  function K() {
    if (h.length >= nb)
      return k = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Pr, Pr, ks), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ie), !0);
  }
  let ee = 0, X = 0, be = 0, ye = 0, ue = !0;
  const fe = /* @__PURE__ */ new Set(), pe = /* @__PURE__ */ new Set();
  let He = /* @__PURE__ */ new Set(), Z = !1, we = "";
  function ce() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === we && !ue) return !1;
    we = Ie;
    const { rim: Qe, ink: he, drops: xe, shine: Re, dim: qe } = Ji[we];
    return r.uniform1f(m("px"), ye), r.uniform4fv(m("rim"), Qe), r.uniform3fv(m("shadow"), he), r.uniform3fv(m("drops"), xe), r.uniform1f(m("shine"), Re), r.uniform1f(m("dim"), qe), !0;
  }
  function me(Ie, Qe, he) {
    Qe === X && Ie === be && he === ye || (X = Qe, be = Ie, ye = he, a.width = Math.round(Ie * he), a.height = Math.round(Qe * he), a.style.width = Ie + "px", a.style.height = Qe + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(y, a.width, a.height), ue = !0);
  }
  function Je({ rows: Ie, items: Qe, width: he, look: xe, top: Re, upward: qe, vh: nt, whole: wt, between: Et }) {
    if (b || he <= 0) return;
    const ie = window.devicePixelRatio || 1, ne = Math.min(nt * cb, Math.ceil(wt), Math.floor(c / ie));
    if (a.hidden = ne <= 0, a.hidden) return;
    me(he, ne, ie), ce() && (ue = !0);
    const Ae = vb(Re, nt, X, wt, qe), je = Re - ee < nt * (qe ? 2 : 0.25) && ee > 0 || ee + X - Re - nt < nt * (qe ? 0.25 : 2) && ee + X < wt;
    if (!ue && (!je || Ae === ee)) return;
    ue = !1, ee = Ae, a.style.transform = "translateY(" + ee + "px)";
    const ct = [], yt = Et(ee, ee + X);
    for (let Ce = yt ? yt[0] : 0; yt && Ce <= yt[1]; Ce++) {
      const { top: ut, height: ht } = Ie[Ce];
      for (const { index: kt, x: gt, w: Q, dy: ke } of _r(Ie[Ce], Qe, he, xe)) {
        const Be = { x: gt, y: ut + ke, w: Q, h: ht - ke };
        ct.push({ index: kt, a: Be, b: Be, fade: 0 });
      }
    }
    const Fe = et(ct, Qe, xe, ee, ee);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, P), r.bufferData(r.ARRAY_BUFFER, Fe.data, r.STREAM_DRAW), De(Fe);
  }
  function et(Ie, Qe, he, xe, Re) {
    const qe = ye;
    fe.clear(), pe.clear(), He = /* @__PURE__ */ new Set(), Z = !1;
    const nt = [[], []];
    let wt = 0;
    const Et = (je, ct, yt, Fe, Ce, ut, ht) => {
      let kt = u.get(je.s);
      kt === void 0 && (fe.add(je.s), kt = u.get(ct.s), je = ct);
      let gt = kt === void 0 ? null : h[Math.floor(kt / ks)], Q = kt === void 0 ? -1 : kt % ks;
      const ke = mi(Math.max(Fe.w, Fe.h, Ce.w, Ce.h) * qe);
      if (ut <= 0 && (ke || kt === void 0)) {
        const Le = j.find(je.s);
        Le && ({ texture: gt, layer: Q } = Le), ke && (Le ? He : pe).add(je.s);
      }
      const [Be, tt] = pi(je, Fe.w, Fe.h), [pt, mt] = Fe === Ce ? [Be, tt] : pi(je, Ce.w, Ce.h), dt = nt[ht ? 0 : 1][Math.max(0, ut)] ??= /* @__PURE__ */ new Map();
      let Rt = dt.get(gt);
      Rt || dt.set(gt, Rt = []), Rt.push(
        Fe.x * qe,
        (Fe.y - xe) * qe,
        Fe.w * qe,
        Fe.h * qe,
        Ce.x * qe,
        (Ce.y - Re) * qe,
        Ce.w * qe,
        Ce.h * qe,
        Be,
        tt,
        pt,
        mt,
        Q,
        (ut < 0 ? 3 : 5) * qe,
        ut,
        ht,
        yt[0],
        yt[1],
        yt[2],
        Math.min(Fe.shown ?? Fe.h, Fe.h) * qe,
        Math.min(Ce.shown ?? Ce.h, Ce.h) * qe
      ), wt++;
    };
    for (const { index: je, a: ct, b: yt, fade: Fe } of Ie) {
      const Ce = Qe[je], ut = u.has(Ce.s) ? [0, 0, 0] : t.colour(Ce);
      if (!ut) {
        fe.add(Ce.s);
        continue;
      }
      const ht = lo(he, Ce);
      if (Et(Ce, Ce, ut, ct, yt, ht.length ? 0 : -1, Fe), !ht.length) continue;
      const kt = su(he, ht.length, ct), gt = ct === yt ? kt : su(he, ht.length, yt);
      ht.forEach((Q, ke) => Et(Q, Ce, ut, kt[ke], gt[ke], ke + 1, Fe));
    }
    for (const je of nt) je.reverse();
    const ie = new Float32Array(wt * Fl);
    let ne = 0;
    for (const je of nt.flat())
      for (const ct of je?.values() ?? [])
        ie.set(ct, ne), ne += ct.length;
    const Ae = nt.map(
      (je) => je.filter(Boolean).map(
        (ct) => [...ct].map(([yt, Fe]) => ({ texture: yt, floats: Fe.length }))
      )
    );
    return { data: ie, passes: Ae };
  }
  function De({ passes: Ie }) {
    let Qe = 0;
    for (const he of Ie)
      for (const xe of he) {
        he.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(C, ub * ye), Oe(Qe, xe.reduce((Re, { floats: qe }) => Re + qe, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(C, 0);
        for (const { texture: Re, floats: qe } of xe)
          r.bindTexture(i, Re), r.uniform1f(T, h.includes(Re) ? Pr : j.SIDE), Oe(Qe, qe), Qe += qe;
      }
  }
  function Oe(Ie, Qe) {
    let he = Ie * 4;
    ru.forEach((xe, Re) => {
      r.vertexAttribPointer(Re, xe, r.FLOAT, !1, Fl * 4, he), he += xe * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Qe / Fl);
  }
  const Ze = r.createBuffer();
  let Te = null;
  function We(Ie, Qe, he, { width: xe, top: Re, vh: qe }) {
    if (b) return;
    const nt = window.devicePixelRatio || 1;
    a.hidden = !1, me(xe, Math.max(X, qe), nt), (Re < ee || Re + qe > ee + X) && (ee = Re < ee ? Re : Re + qe - X, a.style.transform = "translateY(" + ee + "px)"), ce(), ue = !0, r.bindBuffer(r.ARRAY_BUFFER, Ze), (Te?.near !== Ie.near || Z) && (Te = { near: Ie.near, set: et(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Te.set.data, r.STATIC_DRAW), j.pin(He)), r.uniform1f(S, (Qe[0] + Re - ee) * nt), r.uniform1f(E, (Qe[1] + Re - ee) * nt), r.uniform1f(A, he), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ee + X - Re - qe) * nt), a.width, Math.ceil(qe * nt) + 1), De(Te.set), r.disable(r.SCISSOR_TEST);
  }
  function st() {
    Te = null, j.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(A, 0), ue = !0;
  }
  function bt() {
    b = !0, clearTimeout(q), cancelAnimationFrame(se), D.length = 0, u.clear(), j.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (bt(), t.lost());
  }), n.prepend(a), {
    paint: Je,
    glide: We,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: st,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => u.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: j.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => He.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      L = 0, B ? te() : F();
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
const Cn = 8, Jr = 18, Rr = 5, ll = 24, pb = 3, mb = 380, ou = 50, wb = 16, mf = (n, t, a) => n + (t - n) * a;
function Bl(n, t, a, r, s = () => 0) {
  return Wi(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = mf(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Ls = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, lu = /* @__PURE__ */ new Map();
function _b(n, t) {
  const a = `${n} ${t}`;
  let r = lu.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Ji[n];
  r = document.createElement("canvas"), r.width = Math.round((ll * 2 + 1) * t), r.height = Math.round((Cn * 2 + Jr + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(Cn - u, Cn - u, ll * 2 + 1 - (Cn - u) * 2, 200, Rr + u);
  };
  c(0), i.fillStyle = Ls(o);
  for (const [u, d, g] of [l.slice(3), l.slice(0, 3)])
    g && (i.shadowColor = Ls(o, g), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Ls(s, s[3]), i.fill(), lu.set(a, r), r;
}
function bb({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set();
  let h = 0;
  function w(T) {
    T && u.add(T), h ||= requestAnimationFrame((P) => {
      h = 0;
      for (const O of d) O.draw(P);
      const j = performance.now() + pb, D = [...u].map((O) => ({ one: O, near: a(O.el) }));
      D.sort((O, B) => Number(B.near) - Number(O.near));
      for (const { one: O, near: B } of D) {
        if (!B && performance.now() > j) break;
        u.delete(O), O.draw(P);
      }
      (u.size || d.size) && w();
    });
  }
  function k(T, P) {
    s.set(T, P), s.size > r && s.delete(s.keys().next().value);
  }
  function b(T) {
    const P = o.get(T);
    o.delete(T);
    for (const j of P ?? []) j.came(T);
  }
  function m() {
    if (i || c || !t) return i;
    try {
      i = new Worker("/cards.js");
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: T }) => {
      for (const [P, j] of T)
        j ? k(P, j) : o.has(P) && y(P), s.has(P) && b(P);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const T of [...o.keys()])
        y(T), s.has(T) && b(T);
    }, i;
  }
  function y(T) {
    if (l.has(T)) return;
    const P = new Image();
    if (P.fetchPriority = "low", P.src = n(T), P.complete && P.naturalWidth) {
      k(T, P);
      return;
    }
    l.set(T, P);
    const j = (D) => {
      l.get(T) === P && (l.delete(T), D && k(T, P), b(T));
    };
    P.decode().then(() => j(!0), () => j(!1));
  }
  function S(T) {
    const P = s.get(T);
    return P ? (s.delete(T), s.set(T, P), !0) : !1;
  }
  function E(T, P, j = null) {
    let D = T.filter((B) => !S(B));
    const O = D.length && j ? m() : null;
    O || D.forEach(y), D = D.filter((B) => !s.has(B));
    for (const B of D)
      o.has(B) || o.set(B, /* @__PURE__ */ new Set()), o.get(B).add(P);
    return O && O.postMessage({ need: D, list: j() }), D;
  }
  function A(T, P) {
    const j = o.get(T);
    j?.delete(P), !(!j || j.size) && (o.delete(T), l.get(T)?.removeAttribute("src"), l.delete(T));
  }
  function C() {
    const T = document.createElement("canvas");
    T.className = "deck", T.setAttribute("aria-hidden", "true"), T.hidden = !0;
    const P = T.getContext("2d", { willReadFrequently: !0 }), j = /* @__PURE__ */ new Set();
    let D = null, O = !1, B = 0, L = 0, q = [], F = [];
    const te = { el: T, came: le, draw: $ };
    function le(G) {
      j.delete(G), j.size || w(te);
    }
    function $(G, K = !1) {
      if (!D) return;
      const { frames: ee, w: X, h: be, look: ye, tint: ue } = D;
      let fe = !1;
      F = ee.map((Oe, Ze) => {
        const Te = Math.min(1, Math.max(0, (G - L - ou - (Ze + 1) * wb) / mb));
        return fe ||= Te < 1 && q[Ze] !== B, mf(q[Ze] ?? 0, B, 1 - (1 - Te) ** 3);
      }), fe ? d.add(te) : d.delete(te);
      const pe = window.devicePixelRatio || 1, He = Bl(ye, ee.length, X, be, () => 1), Z = Math.ceil(Cn - He[He.length - 1].y), we = Math.round((X + Cn * 2) * pe), ce = Math.round((Z + Jr) * pe);
      (T.width !== we || T.height !== ce) && (T.width = we, T.height = ce, T.style.width = X + Cn * 2 + "px", T.style.height = Z + Jr + "px", T.style.top = -Z + "px", T.style.left = -Cn + "px");
      const me = document.documentElement.dataset.theme === "light" ? "light" : "dark", Je = O ? getComputedStyle(T).getPropertyValue("--accent") : "";
      P.setTransform(1, 0, 0, 1, 0, 0), P.clearRect(0, 0, we, ce), P.setTransform(pe, 0, 0, pe, Cn * pe, Z * pe);
      const et = Bl(ye, ee.length, X, be, (Oe) => F[Oe]);
      for (let Oe = et.length - 1; Oe >= 0; Oe--)
        se(et[Oe], ee[Oe], ue, Oe + 1, me, pe, Je, K);
      if (K) return;
      const De = P.createLinearGradient(0, Rr - 1, 0, Jr);
      De.addColorStop(0, "rgb(0 0 0 / 0)"), De.addColorStop(1, "rgb(0 0 0 / 1)"), P.globalCompositeOperation = "destination-out", P.fillStyle = De, P.fillRect(-Cn, Rr - 1, X + Cn * 2, Jr), P.globalCompositeOperation = "source-over";
    }
    function se({ x: G, y: K, w: ee, h: X }, be, ye, ue, fe, pe, He, Z) {
      const { shine: we, dim: ce, rim: me } = Ji[fe];
      if (Z) {
        const We = (st, bt) => {
          P.beginPath(), P.roundRect(G - st, K - st, ee + st * 2, Jr - K + Rr * 2, Rr + st), P.fillStyle = bt, P.fill();
        };
        We(1, Ls(me, me[3])), We(0, Ls(ye.map((st) => st * (1 - ce * ue))));
        return;
      }
      const Je = _b(fe, pe), et = Math.min(ll, ee / 2 + Cn) * pe, De = Math.min(X, Jr - K), Oe = (We, st, bt, Ie, Qe) => P.drawImage(Je, We, 0, st, Qe * pe, bt, K - Cn, Ie, Qe);
      Oe(0, et, G - Cn, et / pe, Cn + De), Oe(ll * pe, pe, G - Cn + et / pe, ee + Cn * 2 - et * 2 / pe, Cn + 1), Oe(Je.width - et, et, G + ee + Cn - et / pe, et / pe, Cn + De);
      const Ze = (We = 0) => P.roundRect(G, K + We, ee, De + Rr, [Rr, Rr, 0, 0]);
      P.save(), P.beginPath(), Ze(), P.fillStyle = Ls(ye), P.fill(), P.clip();
      const Te = s.get(be.s);
      if (Te) {
        const [We, st] = pi({ w: Te.width, h: Te.height }, ee, X), [bt, Ie] = [Te.width * We, Te.height * st], [Qe, he] = [(Te.width - bt) / 2, (Te.height - Ie) / 2];
        P.drawImage(Te, Qe, he, bt, Ie * De / X, G, K, ee, De);
      }
      P.globalAlpha = He ? 0.5 : ce * ue, P.fillStyle = He || "#000", P.fillRect(G, K, ee, De), we && (P.beginPath(), Ze(), Ze(1), P.globalAlpha = we, P.fillStyle = "#fff", P.fill("evenodd")), P.restore();
    }
    function ge() {
      for (const G of j) A(G, te);
      j.clear();
    }
    return {
      el: T,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(G, K, ee, X, be, ye = null) {
        ge(), D = { frames: G, w: K, h: ee, look: X, tint: be ?? [0.12, 0.12, 0.14] }, T.hidden = !1, g.add(te), [B, L, q] = [0, 0, G.map(() => 0)];
        for (const ue of E(G.map(({ s: fe }) => fe), te, ye)) j.add(ue);
        $(performance.now(), j.size > 0);
      },
      /** The cover is another size. */
      resize(G, K) {
        D && (Object.assign(D, { w: G, h: K }), $(performance.now()));
      },
      hide() {
        D && (ge(), D = null, O = !1, T.hidden = !0, g.delete(te), u.delete(te), d.delete(te));
      },
      /** Pointed at, or not any more. */
      open(G) {
        !D || B === Number(G) || ([q, B, L] = [F, Number(G), performance.now()], G || (L -= ou), d.add(te), w(te));
      },
      /** Selected, or not any more. */
      wash(G) {
        O !== G && (O = G, D && w(te));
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
    create: C,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(T, P = !1) {
      if (!T.length && !i) return;
      const D = T.flatMap((O) => O.close ? O.list : []).slice(0, r / 2).reverse().filter((O) => !S(O)).reverse();
      m()?.postMessage({ lists: T.map(({ list: O }) => O), needs: D, waiting: [...o.keys()], first: P });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(T) {
      return new Promise((P) => {
        const j = /* @__PURE__ */ new Set(), D = {
          came(O) {
            j.delete(O), j.size || P();
          }
        };
        for (const O of E(T, D)) j.add(O);
        j.size || P();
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
const yb = 1.35, xb = 1.55, kb = 1.1, Sb = 25, Mb = 15;
function Eb({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? Sb : Mb, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, g = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: g };
}
function iu(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Yi.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? xb : yb));
  return a ? l.find((i) => s(a(i), a(n)) >= kb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const cu = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function Tb(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Ab({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function Rb(n, t, a, r) {
  const s = (b, m) => {
    const y = b.rows[m];
    return _r(y, b.items, b.width, b.look).map(({ index: S, x: E, w: A, dy: C }) => ({
      index: S,
      x: E,
      y: y.top + C,
      w: A,
      h: y.height - C,
      top: y.top
    }));
  }, o = Jn(n.rows, ...a), l = Jn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = zb(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), g = [], h = ({ x: b, w: m }) => b + m <= 0 || b >= n.width, w = (b, [m, y]) => b.top + b.height >= m && b.top <= y;
  for (const [b, m] of u) {
    if (!w(n.rows[b], a) && !w(t.rows[m], r)) continue;
    const y = s(n, b), S = s(t, m), E = Math.max(y[0].index, S[0].index), A = Math.min(y[y.length - 1].index, S[S.length - 1].index), C = (T, P) => T[P - T[0].index];
    for (const T of y) {
      const { index: P } = T, j = P >= E && P <= A, D = P < E ? E : A, O = j ? C(S, P) : uu(T, C(y, D), C(S, D));
      g.push({ index: P, a: T, b: O, only: j ? 0 : -1, fade: j || h(O) ? 0 : -1 });
    }
    for (const T of S) {
      const { index: P } = T;
      if (P >= E && P <= A) continue;
      const j = P < E ? E : A, D = uu(T, C(S, j), C(y, j));
      g.push({ index: P, a: D, b: T, only: 1, fade: h(D) ? 0 : 1 });
    }
  }
  const k = (b, m, y, S, E) => {
    const [A, C] = il(b.rows, i, c);
    for (let T = A; T <= C; T++) {
      if (S.has(T) || !w(b.rows[T], y)) continue;
      const P = Ob(b, m, S, T);
      for (const j of s(b, T)) {
        const D = P(j);
        g.push({ index: j.index, a: E < 0 ? j : D, b: E < 0 ? D : j, only: E, fade: E });
      }
    }
  };
  return k(n, t, a, u, -1), k(t, n, r, d, 1), g;
}
function il(n, t, a) {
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
function Pb(n, t, a) {
  let [r] = il(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function zb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = il(n, a, r), [c, u] = il(t, a, r), d = [];
  for (let w = l, k = c; w <= i && k <= u; ) {
    const b = Math.min(n[w].to, t[k].to) - Math.max(n[w].from, t[k].from), m = Math.abs(n[w].top + n[w].height / 2 - s);
    b > 0 && d.push({ i: w, j: k, worth: b / (1 + 2 * m / o) }), n[w].to < t[k].to ? w++ : k++;
  }
  d.sort((w, k) => k.worth - w.worth);
  const g = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: w, j: k } of d)
    g.has(w) || h.has(k) || (g.set(w, k), h.set(k, w));
  return { ofA: g, ofB: h };
}
function uu(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function Ob(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let w = r + h; n.rows[w] && Math.abs(w - r) < 12; w += h)
      if (a.has(w)) return { here: o(n.rows[w]), there: o(t.rows[a.get(w)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, g = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + g - i, top: h.top + g - i });
}
const du = 2500, Cb = 6e4, Lb = 1500, fu = 2, Nb = 200, vu = 0.5, Ib = 2, Db = 2, jb = 3e3, Fb = 4, hu = 1, Hl = 2, gu = 4, Bb = 3e7, Lo = 1.2, No = 110, Hb = 40, qb = 2200, pu = 120, Ub = 450, Wb = 4, Yb = 80, mu = 150, Kb = 900, Gb = 4, Xb = 400, Ss = 8, Vb = 12, Jb = 4, Zb = 48, wu = 4, _u = 1, Qb = 200, Tn = /* @__PURE__ */ new WeakMap();
function $b(n) {
  return Tn.get(n).photo.getBoundingClientRect();
}
function ey(n) {
  const { cards: t, photo: a, deck: r } = Tn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function ty(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const g = bb({
    address: mc,
    online: pn,
    seen: (x) => dt.has(Number(x.parentElement?.dataset.index)),
    most: pn ? 1200 : 400
  });
  let h = 0;
  const w = [];
  let k = 0, b = null, m = a.look ?? "plain", y = m, S = a.order ?? null, E = a.beside ?? !1, A = a.tall ?? Gs, C = Cs(A), T = 0, P = null, j = null, D = null, O = null, B = !1, L = !1, q = 0, F = 0, te = 0, le = a.onState || (() => {
  }), $ = !0, se = 0, ge = !1, G = !1, K = null, ee = !1;
  const X = () => B || w.length > 0;
  function be(x) {
    x.length && !r.length && (k = Math.max(k, Un(x[0])));
    for (const R of x) (Un(R) <= k ? r : w).push(R);
    a.folded?.(w.length ? Un(w[0]) : null, b);
  }
  function ye(x) {
    if (q <= 0) return;
    const R = s.length, H = Ue ? Ue.began : C;
    if (h = Wo(s, r, h, q, x, m, S, E, H), s.length > R) {
      const Y = s[s.length - 1];
      T = Y.top + Y.height + Ln;
      for (const oe of s.slice(R)) o.push(...zl(oe, r, q, m));
    }
    fe();
  }
  function ue() {
    const x = b ? b.reduce((oe, _e) => oe + (_e.t <= k ? _e.tiles : 0), 0) : j;
    if (x === null || X() || q <= 0 || h >= x) return 0;
    const R = s.length ? h / s.length : Math.max(1, q / C), H = s.length ? T / s.length : C + Ln, Y = Math.round((x - h) / R * H);
    return Math.max(0, Math.min(Y, Bb - T));
  }
  function fe() {
    n.style.height = T + ue() + "px", t.style.top = Math.max(0, T - 1) + "px";
  }
  function pe() {
    return window.scrollY - n.offsetTop;
  }
  function He(x) {
    for (const oe of [c, i])
      for (let _e = oe.length - 1; _e >= 0; _e--)
        if (oe[_e].classList.contains("stacked") === x) return oe.splice(_e, 1)[0];
    const R = document.createElement("div");
    R.className = x ? "tile stacked" : "tile", R.tabIndex = -1;
    const H = document.createElement("div");
    H.className = "tile-photo";
    const Y = document.createElement("img");
    return Y.decoding = "async", Y.draggable = !1, Y.addEventListener("load", () => {
      Tn.get(R).thumbed = !0, Qe(R);
    }), Y.addEventListener("error", () => R.classList.add("missing")), H.appendChild(Y), R.appendChild(H), Tn.set(R, { img: Y, photo: H, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(R), R;
  }
  function Z(x, R, H = !1) {
    const Y = Tn.get(R);
    for (const oe of [Y.img, ...Y.cards.map((_e) => _e.firstChild)])
      oe.complete || oe.removeAttribute("src");
    if (Ie(Y), Y.deck?.hide(), Y.asked = Y.thumbed = !1, R.classList.remove("loaded", "missing", "error", "found"), Y.photo.style.backgroundImage = "", l.delete(x), mt.delete(x), Y.kept = H && !R.contains(document.activeElement), Y.kept) {
      c.push(R);
      return;
    }
    R.remove(), i.push(R);
  }
  function we(x) {
    const R = Tn.get(x);
    if (!R.asked) return;
    R.cards.slice(0, R.frames.length).every((Y) => Y.firstChild.complete) && x.classList.add("dealt");
  }
  function ce(x, R) {
    const H = Tn.get(x);
    for (!d && !H.deck && (H.deck = g.create(), x.insertBefore(H.deck.el, H.photo)); d && H.cards.length < R; ) {
      const Y = document.createElement("div");
      Y.className = "print", Y.hidden = !0;
      const oe = document.createElement("img");
      oe.decoding = "async", oe.draggable = !1, oe.fetchPriority = "low", oe.addEventListener("load", () => {
        Y.classList.add("in"), we(x);
      }), oe.addEventListener("error", () => we(x)), Y.appendChild(oe), x.insertBefore(Y, x.firstChild), Y.style.setProperty("--deep", String(H.cards.length + 1)), H.cards.push(Y);
    }
    H.tally || (H.tally = document.createElement("span"), H.tally.className = "tally-chip", H.tally.textContent = "0", H.photo.appendChild(H.tally));
  }
  function me(x, R, H, Y, oe, _e) {
    const Me = Tn.get(x);
    H.length && ce(x, H.length), x.classList.remove("dealt"), Me.frames = d ? H : [], Me.w = Y, Me.h = oe, !d && H.length && Me.deck.show(H, Y, oe, m, Fe(R), _e && !ne ? null : () => Ee(Number(x.dataset.index)));
    for (const Xe of Me.cards)
      Xe.hidden || (Xe.hidden = !0, Xe.className = "print");
    Me.tally && (Me.tally.firstChild.data = String(R.n));
  }
  function Je(x, R) {
    const H = Wi(m, x.frames.length, x.w, x.h);
    x.frames.forEach((Y, oe) => {
      const _e = x.cards[oe];
      _e.dataset.id = String(Y.id), _e.className = R ? "print" : "print prompt", _e.style.setProperty("--rest", qe(H[oe].rest)), _e.style.setProperty("--open", qe(H[oe].open)), _e.hidden = !1, _e.firstChild.src = mc(Y.s);
    });
  }
  const et = /* @__PURE__ */ new Set(), De = /* @__PURE__ */ new Map();
  let Oe = 0;
  const Ze = (x, R) => a.sharp && !et.has(x.s) && $1(x, R.w, R.h, devicePixelRatio);
  function Te(x = pe(), R = window.innerHeight) {
    if (!a.sharp || !$ || Ue || d && ne >= Lo) return;
    const H = d ? 0 : Math.min(R, ne * mu) * (ge ? -1 : 1), Y = [];
    for (const [oe, _e] of l) {
      const Me = Tn.get(_e), Xe = r[oe];
      if (!Me.edge && !Ze(Xe, Me)) continue;
      const rt = Me.y + Me.h / 2 - x - R / 2, at = Math.abs(rt - H) - Me.h / 2, Lt = Math.max(Me.w, Me.h) * devicePixelRatio;
      Me.edge && at > R * 2 ? (Ie(Me), Qe(_e)) : Qr(Lt) > Me.edge && at < R && Y.push({ el: _e, item: Xe, away: at, long: Lt });
    }
    Y.sort((oe, _e) => oe.away - _e.away);
    for (const { el: oe, item: _e, long: Me } of Y.slice(0, Wb - Oe)) We(oe, _e.s, Me);
  }
  async function We(x, R, H) {
    const Y = Tn.get(x), oe = new Image();
    bt(Y), Y.coming = oe;
    const _e = new Promise((Me, Xe) => Y.halt = Xe);
    Y.edge = Qr(H), oe.alt = "", oe.draggable = !1, oe.src = $o(R, H), Oe++;
    try {
      const Me = oe.decode().catch((Xe) => {
        if (Y.coming !== oe || pn || Y.edge === Qr(1 / 0)) throw Xe;
        return Y.edge = Qr(1 / 0), oe.src = $o(R), oe.decode();
      });
      await Promise.race([Me, _e]), Y.coming === oe && st(Y, R, oe);
    } catch {
      Y.coming === oe && (Y.coming = null, Y.sharp || (Y.edge = 0, et.add(R)));
    }
    Qe(x), Oe--, Te(Ae.top, Ae.vh);
  }
  function st(x, R, H) {
    x.sharp?.remove(), x.sharp = H, x.coming = null, x.img.after(H), De.delete(R), De.set(R, { img: H, edge: x.edge }), De.size > Yb && De.delete(De.keys().next().value);
  }
  function bt(x) {
    x.coming?.removeAttribute("src"), x.coming = null, x.halt?.();
  }
  function Ie(x) {
    x.sharp?.remove(), bt(x), x.sharp = null, x.edge = 0;
  }
  function Qe(x) {
    const R = Tn.get(x), H = r[Number(x.dataset.index)];
    if (!H || !R.thumbed) return;
    const Y = !R.sharp && x.classList.contains("backed") && d?.clear(H.s) && Ze(H, R);
    x.classList.toggle("loaded", !Y);
  }
  let he = null, xe = 0;
  function Re(x, R) {
    if (!d) return;
    const H = ne === 0;
    if (clearTimeout(xe), H || (xe = setTimeout(() => {
      !$ || Ue || (ne = 0, Re(pe(), window.innerHeight));
    }, No)), he && he.tall === C && he.still === H && he.count === s.length && Math.abs(he.top - x) < R / 4) return;
    he = { top: x, tall: C, still: H, count: s.length };
    const oe = ge ? -1 : 1, _e = x + R / 2 + ne * mu * oe, [Me, Xe] = ge ? [wu, _u] : [_u, wu], rt = Jn(s, _e - R * (0.5 + Me), _e + R * (0.5 + Xe));
    if (!rt) return d.want([]);
    const at = [];
    for (let on = rt[0]; on <= rt[1]; on++) {
      const wa = s[on], Ta = (wa.top + wa.height / 2 - _e) * oe;
      at.push({ row: wa, away: Ta < 0 ? -Ta * 2 : Ta });
    }
    at.sort((on, wa) => on.away - wa.away);
    const Lt = [];
    for (const { row: on } of at)
      for (const { index: wa, w: Ta } of _r(on, r, q, m))
        (mi(Math.max(Ta, on.height) * devicePixelRatio) || H && Lt.length < Qb) && Lt.push(r[wa].s);
    d.want(Lt);
  }
  const qe = ({ y: x, s: R }) => `translateY(${x.toFixed(2)}px) scale(${R.toFixed(4)})`;
  let nt = 0;
  function wt(x = pe()) {
    if (clearTimeout(nt), nt = 0, m === "plain" || !$ || !d) return;
    const R = window.innerHeight, H = x - R / 2, Y = Jn(s, H, H + R * 2);
    if (Y)
      for (let oe = s[Y[0]].from; oe < s[Y[1]].to; oe++) {
        const _e = Tn.get(l.get(oe));
        if (!_e || _e.asked || (_e.asked = !0, !_e.frames.length)) continue;
        const Me = l.get(oe).classList.contains("backed");
        Je(_e, ne === 0 && !_e.kept && !Me && dt.has(oe));
      }
  }
  let Et = 0, ie = 0, ne = 0, Ae = { top: 0, vh: window.innerHeight };
  function je({ top: x, vh: R }) {
    ne < Lo ? (wt(x), Te(x, R)) : (d || Te(x, R), clearTimeout(nt), nt = setTimeout(() => {
      ne = 0, wt(), Te();
    }, No));
  }
  function ct(x, R, H, Y, oe, _e) {
    let Me = l.get(x);
    const Xe = r[x];
    if (mt.delete(x)) {
      const rt = Tn.get(Me);
      rt.w = Y, rt.h = oe, rt.deck?.resize(Y, oe), Me.classList.contains("loaded") || u.push(x);
    }
    if (!Me) {
      const rt = lo(m, Xe);
      Me = He(rt.length > 0), Me.dataset.index = String(x);
      const at = Tn.get(Me).img;
      me(Me, Xe, rt, Y, oe, _e), at.fetchPriority = _e ? "high" : "low", Me.classList.remove("loaded", "missing"), at.src = Ts(Xe.s), at.complete && at.naturalWidth && (Tn.get(Me).thumbed = !0, Me.classList.add("loaded"));
      const Lt = d?.has(Xe.s) ?? !1;
      Me.classList.toggle("backed", Lt);
      const on = Ze(Xe, Tn.get(Me)) ? De.get(Xe.s) : null;
      on && !on.img.isConnected && on.edge >= Qr(Math.max(Y, oe) * devicePixelRatio) && (Tn.get(Me).edge = on.edge, st(Tn.get(Me), Xe.s, on.img)), Lt || u.push(x), a.fill && a.fill(Me, Xe), yt(Me), Me.isConnected || n.appendChild(Me), l.set(x, Me);
    }
    Tn.get(Me).y = H, Me.style.width = Y + "px", Me.style.height = oe + "px", Me.style.transform = "translate(" + R + "px," + H + "px)";
  }
  function yt(x) {
    Tn.get(x).deck?.wash(x.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function Fe(x) {
    return x.tint === void 0 && (x.tint = x.th ? a.average(x.th) : null), x.tint;
  }
  function Ce(x, R) {
    R.th && (R.url === void 0 && (R.url = a.thumbHash(R.th)), R.url && (Tn.get(x).photo.style.backgroundImage = "url(" + R.url + ")"));
  }
  function ut() {
    te = 0;
    const x = performance.now() + Fb, R = [];
    for (const Y of u) {
      const oe = l.get(Y);
      oe && !oe.classList.contains("loaded") && R.push(Y);
    }
    R.sort((Y, oe) => Number(dt.has(oe)) - Number(dt.has(Y)));
    let H = 0;
    for (; H < R.length && performance.now() < x; ) {
      const Y = R[H++];
      Ce(l.get(Y), r[Y]);
    }
    u.length = 0;
    for (const Y of R.slice(H)) u.push(Y);
    u.length && (te = requestAnimationFrame(ut));
  }
  const ht = /* @__PURE__ */ new Map(), kt = [];
  let gt = "";
  function Q(x, R) {
    const H = o.length ? Jn(o, x - R, x + R * 2) : null, Y = H ? H.join() : "";
    if (Y !== gt) {
      gt = Y;
      for (const [oe, _e] of ht)
        H && oe >= H[0] && oe <= H[1] || (ht.delete(oe), _e.remove(), kt.push(_e));
      for (let oe = H?.[0] ?? 0; H && oe <= H[1]; oe++) {
        if (ht.has(oe)) continue;
        const _e = o[oe], Me = kt.pop() ?? a.makeHead();
        Me.dataset.head = String(oe), ke(Me, _e), n.appendChild(Me), ht.set(oe, Me);
      }
    }
  }
  function ke(x, R) {
    x.style.width = R.w + "px", x.style.height = R.height + "px", x.style.transform = "translate(" + R.x + "px," + R.top + "px)", a.fillHead(x, R, R.part ? [] : tt(R.at));
  }
  function Be() {
    for (const x of ht.values())
      x.remove(), kt.push(x);
    ht.clear(), o.length = 0, gt = "";
  }
  function tt(x) {
    let R = x + 1;
    for (; R < r.length && !fi(r, R, S); ) R++;
    return r.slice(x, R);
  }
  let pt = 0;
  const mt = /* @__PURE__ */ new Set(), dt = /* @__PURE__ */ new Set();
  let Rt = 0, Le = 0;
  function vt(x, R, H) {
    cancelAnimationFrame(Rt), Rt = 0;
    const Y = H ? 1 / 0 : performance.now() + Db, oe = s[x[0]].from, _e = s[x[1]].to, Me = [];
    for (const en of l.keys()) (en < oe || en >= _e) && Me.push(en);
    const Xe = [];
    for (let en = x[0]; en <= x[1]; en++) Xe.push(en);
    const rt = window.innerHeight, at = (en) => en.top < R + rt && en.top + en.height > R, Lt = (en) => at(en) ? 0 : en.top < R === ge ? 1 : 2;
    Xe.sort((en, Vn) => Lt(s[en]) - Lt(s[Vn]) || (ge ? Vn - en : en - Vn)), dt.clear();
    for (const en of Xe) {
      if (!at(s[en])) break;
      for (let Vn = s[en].from; Vn < s[en].to; Vn++) dt.add(Vn);
    }
    let on = !1, wa = 0;
    const Ta = !Ve(R, rt);
    for (const en of Xe) {
      const Vn = s[en];
      if (!(!mt.size && l.has(Vn.from) && l.has(Vn.to - 1))) {
        if (!(Ta && at(Vn)) && Y < 1 / 0 && (on = wa++ >= Ib || performance.now() > Y))
          break;
        for (let Vs = Vn.from; Vs < Vn.to && Me.length; Vs++) {
          const To = Me.pop();
          Z(To, l.get(To), !0);
        }
        Bt(Vn, at(Vn));
      }
    }
    for (const en of c) en.remove();
    for (i.push(...c.splice(0)); Me.length && !(on ||= performance.now() > Y); ) {
      const en = Me.pop();
      Z(en, l.get(en));
    }
    on && (Rt = requestAnimationFrame(() => Ot())), u.length && !te && (te = requestAnimationFrame(ut));
  }
  function Bt(x, R) {
    for (const H of _r(x, r, q, m))
      ct(H.index, H.x, x.top + H.dy, H.w, x.height - H.dy, R);
  }
  function Ot(x = !1) {
    if (!$ || Ue) return;
    const R = window.innerHeight, H = window.scrollY, Y = H - n.offsetTop, oe = performance.now();
    if (Ae = { top: Y, vh: R }, H !== Et) {
      ge = H > 0 && H < Et;
      const at = Math.max(1, oe - ie);
      ne += (Math.abs(H - Et) / at - ne) * (1 - Math.exp(-at / Hb)), Et = se = H, ie = oe;
    } else oe - ie >= No && (ne = 0);
    d?.paint({
      rows: s,
      items: r,
      width: q,
      look: m,
      top: Y,
      upward: ge,
      vh: R,
      whole: T,
      between: (at, Lt) => Jn(s, at, Lt)
    }), Re(Y, R), Q(Y, R);
    const _e = Ve(Y, R), Me = _e ? vu : ge ? Hl : hu, Xe = _e ? vu : ge ? hu : Hl, rt = Jn(s, Y - R * Me, Y + R * (1 + Xe));
    if (rt) {
      if (H !== pt && (pt = H, an = ge ? Math.max(0, s[rt[0]].from - Nb) : s[rt[0]].from), clearTimeout(Le), !x && ne >= Lo && _e) {
        clearTimeout(nt), Le = setTimeout(Ot, No);
        return;
      }
      ne && Ne(rt, R), vt(rt, Y, x), Gt(rt, R), ne || Ne(rt, R), je(Ae);
    }
  }
  const xt = /* @__PURE__ */ new Map();
  function Gt(x, R) {
    if (d || !a.readAhead || ne < Lo) return;
    const H = ge ? -1 : 1, Y = Math.min(ne * Kb, R * Gb), oe = s[ge ? x[0] : x[1]];
    for (let _e = (ge ? x[0] : x[1]) + H; s[_e] && !(Math.abs(s[_e].top - oe.top) > Y); _e += H)
      for (let Me = s[_e].from; Me < s[_e].to; Me++) {
        const { s: Xe } = r[Me];
        if (xt.has(Xe)) continue;
        const rt = new Image();
        rt.fetchPriority = "low", rt.src = Ts(Xe), xt.set(Xe, rt);
      }
    for (const [_e, Me] of xt) {
      if (xt.size <= Xb) break;
      Me.complete || Me.removeAttribute("src"), xt.delete(_e);
    }
  }
  let Se = -1;
  function Ee(x) {
    const R = x - x % Ss;
    return r.slice(R, R + Ss).flatMap((H) => lo(m, H).map(({ s: Y }) => Y));
  }
  function Ne(x, R) {
    if (d || !a.readAhead || m === "plain") return;
    const H = ge ? x[0] : x[1];
    if (H === Se) return;
    Se = H;
    const Y = (at) => {
      const [Lt, on] = Jn(s, Ae.top - R * at, Ae.top + R * (1 + at)) ?? x;
      return [Math.floor(s[Lt].from / Ss), Math.ceil(s[on].to / Ss)];
    }, [oe, _e] = Y(Vb), Me = Y(Jb), Xe = Math.floor(s[H].from / Ss), rt = [];
    for (let at = oe; at < _e; at++) {
      const Lt = (at - Xe) * (ge ? -1 : 1);
      rt.push({ k: at, away: Lt < 0 ? -Lt * 2 : Lt, close: at >= Me[0] && at < Me[1] });
    }
    rt.sort((at, Lt) => at.away - Lt.away), rt.length = Math.min(rt.length, Zb), g.ahead(rt.map(({ k: at, close: Lt }) => ({ list: Ee(at * Ss), close: Lt })), ne > 0);
  }
  function Ve(x, R) {
    const H = d && Jn(s, x, x + R);
    if (!H) return !1;
    const Y = s[H[0]].from, oe = s[H[1]].to;
    let _e = 0;
    for (let Me = Y; Me < oe; Me++) d.has(r[Me].s) || _e++;
    return _e <= (oe - Y) * 0.1;
  }
  function $e(x = pe()) {
    return q <= 0 || !$ ? !1 : T - (x + window.innerHeight) < du;
  }
  function lt() {
    return a.readAhead && $ && q > 0 && !X() && r.length < Cb;
  }
  function ot() {
    lt() ? At(!0) : d ? d.load() : Vt();
  }
  function Vt() {
    for (let x = 0; x < fu; x++) $t();
  }
  let Tt = Promise.resolve();
  function At(x = !1) {
    return L || X() || ee || (L = !0, Tt = kn(x)), Tt;
  }
  function It(x) {
    typeof x.stacks == "number" ? (j = x.stacks, D = typeof x.total == "number" ? x.total : null, O = x.stacked ?? null) : typeof x.total == "number" && (j = x.total);
  }
  function Mt(x, R) {
    P === null && (b = x.parts ?? null), be(x.photos), P = x.next, B = P === null, It(x), ye(X()), d?.spoil(), Ot(), d?.load(), le({ loading: !R, count: r.length, exhausted: X(), total: j, tiles: D, stacked: O });
  }
  async function Pt() {
    const x = F, R = K;
    let H = !1;
    le({ loading: !0, exhausted: !1 });
    try {
      const Y = await a.fetchPage(null);
      if (x !== F) return;
      const oe = [];
      Wo(oe, Y.photos, 0, q, Y.next === null, m, R.order, R.beside, C);
      const _e = oe.findIndex((Xe) => Xe.top > window.innerHeight - n.offsetTop), Me = Y.photos.slice(0, oe[_e < 0 ? oe.length - 1 : _e]?.to ?? 0);
      if (await vn(Me, R.pictures), x !== F) return;
      Mn(R.order, R.beside), Mt(Y, !1);
    } catch (Y) {
      if (H = !0, x !== F) return;
      Mn(R.order, R.beside), le({ error: String(Y) });
    } finally {
      x === F && (L = !1, le({ loading: !1, count: r.length, exhausted: X(), total: j, tiles: D, stacked: O }), !H && !X() && $e() ? At() : H || ot());
    }
  }
  function vn(x, R) {
    const H = x.filter(({ s: Y }) => !d?.has(Y)).map(({ s: Y }) => {
      const oe = new Image();
      return R.push(oe), oe.fetchPriority = "high", oe.src = Ts(Y), oe.decode().catch(() => {
      });
    });
    return d || H.push(g.ready(x.flatMap((Y) => lo(m, Y).map(({ s: oe }) => oe)))), Promise.race([Promise.all(H), new Promise((Y) => setTimeout(Y, Lb))]);
  }
  function Mn(x, R) {
    K = null, Sa(), S = x, E = R;
    for (const [H, Y] of Array.from(l)) Z(H, Y);
    g.ahead([]), Se = -1, r.length = 0, w.length = 0, k = 0, b = null, a.folded?.(null, null), s.length = 0, Be(), u.length = 0, h = 0, T = 0, hn = da = null, P = null, j = null, D = null, O = null, B = !1, n.style.height = "0px", d?.spoil(), se = 0, $ && window.scrollTo(0, 0);
  }
  async function kn(x) {
    const R = F;
    let H = !1;
    le({ loading: !x, count: r.length, exhausted: X(), total: j, tiles: D, stacked: O });
    try {
      do {
        const Y = await a.fetchPage(P);
        if (R !== F) return;
        Mt(Y, x);
      } while (!X() && $e());
    } catch (Y) {
      H = !0, R === F && le({ error: String(Y) });
    } finally {
      R === F && (L = !1, le({ loading: !1, count: r.length, exhausted: X(), total: j, tiles: D, stacked: O }), H || ot());
    }
  }
  function Fn() {
    w.length && (fa(), k = Un(w[0]), be(w.splice(0)), ye(X()), d?.spoil(), Ot(), le({ count: r.length, exhausted: X() }), $e() ? At() : ot());
  }
  const bn = /* @__PURE__ */ new Set();
  let Ut = 0, an = 0;
  function xa(x) {
    for (let R = 0; R < r.length; R++) {
      an >= r.length && (an = 0);
      const H = x(r[an]);
      if (H) return H;
      an++;
    }
    return null;
  }
  const un = () => xa(({ s: x }) => bn.has(x) || d?.has(x) ? null : x);
  function sn(x) {
    const R = /* @__PURE__ */ new Set(), H = ({ s: _e }) => !R.has(_e) && !d.asked(_e), Y = (_e) => H(_e) ? _e.s : null, oe = (_e) => lo(m, _e).find(H)?.s;
    for (const _e of [Y, oe])
      for (let Me; R.size < x && (Me = xa(_e)); ) R.add(Me);
    return [...R];
  }
  async function $t() {
    if (!a.readAhead || a.sparing || Ut >= fu) return;
    Ut++;
    let x = 0;
    for (let R; $ && !L && x < 3 && (R = un()) !== null; ) {
      bn.add(R);
      try {
        await (await fetch(Ts(R), { priority: "low" })).arrayBuffer(), x = 0;
      } catch {
        x++, bn.delete(R), await new Promise((H) => setTimeout(H, 1e3));
      }
    }
    Ut--;
  }
  let Kn = 0;
  function ca() {
    $ && (se = window.scrollY, !Kn && (Kn = requestAnimationFrame(() => {
      Kn = 0;
      const x = pe();
      Ot(), rn && Ye(), $e(x) && At();
    })));
  }
  let hn = null;
  function ua() {
    const x = Jn(s, pe(), pe() + window.innerHeight), R = [];
    if (x)
      for (const H of s.slice(x[0], x[1] + 1))
        for (let Y = H.from; Y < H.to; Y++)
          R.push({ id: r[Y].id, at: Y, offset: H.top - pe() });
    return R;
  }
  function sr() {
    if (hn?.y === window.scrollY) return [hn.anchor];
    const x = ua(), R = x.filter((H) => H.offset >= n.offsetTop);
    return R.length ? R : x;
  }
  function Gn(x, R = null) {
    Sa(), da = he = null;
    const H = R ?? ua(), Y = !d && !x && m === y;
    y = m;
    for (const [Xe, rt] of Array.from(l))
      Y && !rt.classList.contains("backed") ? mt.add(Xe) : Z(Xe, rt);
    s.length = 0, Be(), u.length = 0, h = 0, T = 0, d?.spoil();
    const oe = H.find((Xe) => Xe.offset >= n.offsetTop) ?? H[0];
    let _e = hn && hn.y === window.scrollY ? hn.anchor : oe;
    if (x) {
      x();
      const Xe = new Map(r.flatMap((at, Lt) => (at.m ?? [at]).map((on) => [on.id, Lt]))), rt = H.filter((at) => Xe.has(at.id)).map((at) => ({ ...at, at: Xe.get(at.id), by: Math.abs(Xe.get(at.id) - at.at) }));
      _e = rt.reduce((at, Lt) => Lt.by < at.by ? Lt : at, rt[0]);
    }
    ye(X());
    const Me = _e && s.find((Xe) => Xe.to > _e.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + n.offsetTop - _e.offset), hn = { anchor: _e, y: window.scrollY }) : hn = null, Ot(!0);
    for (const Xe of mt) Z(Xe, l.get(Xe));
    a.laid?.(), $e() && At();
  }
  let Ue = null, da = null;
  const Sr = () => $ && d !== null && Ve(pe(), window.innerHeight);
  function Fr(x, R) {
    const H = x.rows.find((Y) => Y.to > R.at) ?? x.rows[x.rows.length - 1];
    return x.middle = R.at < 0 ? 0 : H.top + H.height / 2, x;
  }
  function Br(x) {
    const R = -ka(x), H = Jn(x.rows, R, R + window.innerHeight) ?? [0, 0], { from: Y } = x.rows[H[0]], { to: oe } = x.rows[H[1]];
    return (_e) => Pb(Da(_e).rows, Y, oe);
  }
  function Da(x) {
    let R = Ue.views.get(x);
    if (R) return R;
    R = x === Ue.began ? { rows: s, packed: h } : { rows: [] }, R.packed ??= Wo(R.rows, r, 0, q, X(), m, S, E, x);
    const H = R.rows[R.rows.length - 1];
    return Object.assign(R, { size: x, items: r, width: q, look: m, whole: H.top + H.height + Ln }), Ue.views.set(x, Fr(R, Ue.anchor)), R;
  }
  function Ka() {
    const x = window.scrollY;
    if (!Ue && da?.y === x) return da.anchor;
    if (x <= 0) return { at: -1, y: n.offsetTop };
    const R = (n.offsetTop + window.innerHeight) / 2, [H] = Jn(s, pe() + R, pe() + R), Y = (_e) => Math.abs(_e.x + _e.w / 2 - q / 2), { index: oe } = _r(s[H], r, q, m).reduce((_e, Me) => Y(Me) < Y(_e) ? Me : _e);
    return { at: oe, y: s[H].top + s[H].height / 2 - pe() };
  }
  function vs(x) {
    const R = performance.now();
    if (!Ue) {
      const H = Ka(), Y = n.offsetTop;
      Ue = {
        began: C,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: H,
        size: C,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: R,
        head: Y,
        foot: document.documentElement.scrollHeight - Y - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Mr)
      }, Ue.a = Da(C), clearTimeout(Le), clearTimeout(nt), cancelAnimationFrame(Rt);
    }
    Ue.dragged = R - Ue.since < pu, Ue.since = R, A = x, C = Cs(x);
  }
  const ka = (x) => Ab({
    middle: x.middle,
    y: Ue.anchor.y,
    whole: x.whole,
    head: Ue.head,
    foot: X() ? Ue.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Xs(x) {
    const R = Ue.dragged && x - Ue.since < pu;
    let H = R ? A : C;
    if (Ue.b && !R) {
      const { a: { size: Y }, b: { size: oe } } = Ue;
      if (H > Math.min(Y, oe) && H < Math.max(Y, oe)) {
        const _e = Br(Ue.a);
        H = cu(_e(C), _e(Y), _e(oe)) < 0.5 ? Y : oe;
      }
    }
    for (Object.assign(Ue, Eb(Ue, H, Math.min(40, x - Ue.then), R), { then: x }); ; ) {
      if (!Ue.b) {
        const { size: oe, a: _e } = Ue;
        if (oe === _e.size) return 0;
        const Me = oe > _e.size ? Math.max(oe, H) : Math.min(oe, H), Xe = iu(_e.size, Me, R ? Br(_e) : null);
        if (Xe === null) return 0;
        Ue.b = Da(Xe);
      }
      const Y = cu(Ue.size, Ue.a.size, Ue.b.size);
      if (Y > 0 && Y < 1) return Y;
      Y >= 1 && (Ue.a = Ue.b), Ue.b = null;
    }
  }
  function Mr() {
    const x = performance.now(), R = window.innerHeight, H = window.scrollY;
    if (Math.abs(H - Ue.y) > R) {
      Ue.anchor = Ka();
      for (const Lt of Ue.views.values()) Fr(Lt, Ue.anchor);
      Ue.near = Ue.ahead = null;
    } else H !== Ue.y && (Ue.anchor = { ...Ue.anchor, y: Ue.anchor.y - (H - Ue.y) });
    Ue.y = H;
    const Y = Xs(x), { a: oe } = Ue, _e = Ue.b ?? oe, Me = [oe, _e].map(ka), Xe = (Lt) => Lt?.a === oe && Lt.b === _e && Lt.spans.every(([on, wa], Ta) => -Me[Ta] >= on && R - Me[Ta] <= wa);
    Xe(Ue.near) ? Ue.b && or(R) : (Ue.near = Xe(Ue.ahead) ? Ue.ahead : hs(oe, _e, R), Ue.ahead = null, gs(Ue.near, R), Hr());
    const { near: rt } = Ue, at = H - Ue.head;
    n.classList.add("zooming"), d.glide(rt, Me.map((Lt, on) => Lt + rt.down[on]), Y, { width: q, top: at, vh: R }), Er(Me, Y, at), !Ue.b && Ue.size === C && x - Ue.since > Ub ? lr() : Ue.frame = requestAnimationFrame(Mr);
  }
  function hs(x, R, H) {
    const Y = H * 0.4, oe = [x, R].map(ka).map((Xe) => [-Xe - Y, H - Xe + Y]), _e = Rb(x, R, oe[0], oe[1]), Me = qr(R, 1, _e);
    return x !== R && Me.push(...qr(x, 0, _e)), { a: x, b: R, near: _e, items: r, look: m, down: oe.map(([Xe]) => Xe), spans: oe, signs: Me };
  }
  function gs(x, R) {
    const [{ down: H }, Y] = [x, R / 2 + R * 0.4], oe = [];
    for (const { index: _e, a: Me, b: Xe } of x.near)
      mi(Math.max(Me.w, Me.h, Xe.w, Xe.h) * devicePixelRatio) && oe.push({ s: r[_e].s, away: Math.abs(Xe.y + Xe.h / 2 - H[1] - Y) });
    he = null, d.want(oe.sort((_e, Me) => _e.away - Me.away).map(({ s: _e }) => _e));
  }
  function or(x) {
    if (Ue.ahead) return;
    const { a: R, b: H } = Ue, Y = H.size > R.size ? 1 / 0 : 0;
    let oe = !1;
    const _e = Br(H), Me = iu(H.size, Y, (Xe) => Ue.views.has(Xe) ? _e(Xe) : oe ? Y : (oe = !0, _e(Xe)));
    Me !== null && !oe && (Ue.ahead = hs(H, Da(Me), x));
  }
  function Hr() {
    for (const { el: x } of Ue.signs) x.remove();
    Ue.signs = Ue.near.signs, n.append(...Ue.signs.map(({ el: x }) => x));
  }
  function qr(x, R, H) {
    const Y = /* @__PURE__ */ new Map();
    for (const rt of H)
      (R ? rt.only >= 0 : rt.only < 0) && Y.set(rt.index, rt);
    const oe = [];
    if (!Y.size) return oe;
    const _e = Math.max(...Y.keys()), Me = Math.min(...Y.keys()), Xe = x.rows.filter((rt) => rt.to > Me && rt.from <= _e);
    for (const rt of Xe.flatMap((at) => zl(at, r, q, m))) {
      const at = Y.get(rt.at);
      if (!at) continue;
      const Lt = a.makeHead();
      Lt.classList.add("adrift"), ke(Lt, rt);
      const on = R ? at.b : at.a;
      rt.part && (Lt.style.width = rt.w + "px"), oe.push({ el: Lt, box: at, right: rt.x - on.x, down: rt.top - on.top });
    }
    return oe;
  }
  function Er(x, R, H) {
    for (const { el: Y, box: oe, right: _e, down: Me } of Ue.signs) {
      const Xe = oe.a.top + x[0], rt = oe.a.x + (oe.b.x - oe.a.x) * R + _e, at = Xe + (oe.b.top + x[1] - Xe) * R + Me + H;
      Y.style.transform = "translate(" + rt.toFixed(2) + "px," + at.toFixed(2) + "px)", oe.only && (Y.style.opacity = Tb(oe.only, R).toFixed(3));
    }
  }
  function Sa() {
    if (Ue) {
      cancelAnimationFrame(Ue.frame);
      for (const { el: x } of Ue.signs) x.remove();
      Ue = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function lr() {
    const { a: x, anchor: R } = Ue, H = Math.round(Ue.head - ka(x));
    if (Sa(), x.rows !== s) {
      for (const [Y, oe] of Array.from(l)) Z(Y, oe);
      Be(), u.length = 0, s.length = 0;
      for (const Y of x.rows) {
        s.push(Y);
        for (const oe of zl(Y, r, q, m)) o.push(oe);
      }
      h = x.packed, T = x.whole, ye(X());
    }
    if (hn = null, !$) {
      se = H;
      return;
    }
    window.scrollY !== H && window.scrollTo(0, H), Et = se = window.scrollY, ie = performance.now(), ne = 0, da = { anchor: R, y: window.scrollY }, Ot(), a.laid?.(), $e() && At();
  }
  function fa() {
    Ue && (Ue.a = Da(C), lr());
  }
  async function Tr() {
    const x = ++F;
    L = !0, le({ loading: !0 });
    const R = () => {
      if (!a.readAhead) return r.length;
      const Xe = Jn(s, pe(), pe() + window.innerHeight * (1 + Hl));
      return Xe ? s[Xe[1]].to : 0;
    }, H = [], Y = /* @__PURE__ */ new Map(), oe = () => {
      if (!ee || window.scrollY <= 0) return H.length >= R();
      const Xe = sr(), rt = Xe.filter((at) => Y.has(at.id)).map((at) => Y.get(at.id));
      return rt.length * 2 > Xe.length && H.length >= Math.max(...rt) + 2 * ua().length;
    };
    let _e = null, Me = !1;
    try {
      do {
        const rt = await a.fetchPage(_e);
        if (x !== F) return;
        _e === null && (b = rt.parts ?? null);
        for (const at of rt.photos) {
          if (ee) for (const Lt of at.m ?? [at]) Y.set(Lt.id, H.length);
          H.push(at);
        }
        _e = rt.next, It(rt);
      } while (_e !== null && !oe());
      const Xe = ee ? sr() : null;
      ee = !1, L = !1, P = _e, B = _e === null, Gn(() => {
        r.length = 0, w.length = 0, be(H);
      }, Xe);
    } catch (Xe) {
      Me = !0, x === F && le({ error: String(Xe) });
    } finally {
      x === F && (Me && (L = !1), le({ loading: !1, count: r.length, exhausted: X(), total: j, tiles: D, stacked: O }), Me || ot());
    }
  }
  function Ur() {
    if (!$) return;
    const x = n.clientWidth;
    x === q || x <= 0 || (q = x, Gn());
  }
  let Wr = !1, rn = null, Ma = 0, $n = null, Ga = !1;
  function re(x, R) {
    const H = n.getBoundingClientRect();
    return { x: x - H.left, y: R - H.top };
  }
  function ze(x) {
    $n || ($n = document.createElement("div"), $n.className = "marquee", n.appendChild($n)), $n.hidden = !1, $n.style.width = x.right - x.left + "px", $n.style.height = x.bottom - x.top + "px", $n.style.transform = "translate(" + x.left + "px," + x.top + "px)";
  }
  function Ye() {
    if (!rn) return;
    const { x, y: R } = re(rn.cx, rn.cy);
    if (!rn.live) {
      if (Math.abs(x - rn.ax) < gu && Math.abs(R - rn.ay) < gu) return;
      rn.live = !0, a.sweepStart(rn.index === null ? null : r[rn.index], rn.index);
    }
    const H = {
      left: Math.min(rn.ax, x),
      right: Math.max(rn.ax, x),
      top: Math.min(rn.ay, R),
      bottom: Math.max(rn.ay, R)
    };
    ze(H), a.sweepMove(Ol(s, r, q, H, m).map((Y) => r[Y]));
  }
  function St(x) {
    if (fa(), Ga = !1, !Wr || x.button !== 0 || x.shiftKey) return;
    const { x: R, y: H } = re(x.clientX, x.clientY), oe = Ol(s, r, q, { left: R, top: H, right: R, bottom: H }, m);
    rn = {
      ax: R,
      ay: H,
      cx: x.clientX,
      cy: x.clientY,
      index: oe.length ? oe[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ct), window.addEventListener("pointerup", Jt), window.addEventListener("pointercancel", Jt);
  }
  function Ct(x) {
    rn && (rn.cx = x.clientX, rn.cy = x.clientY, !Ma && (Ma = requestAnimationFrame(() => {
      Ma = 0, Ye();
    })));
  }
  function Jt(x) {
    if (!rn) return;
    window.removeEventListener("pointermove", Ct), window.removeEventListener("pointerup", Jt), window.removeEventListener("pointercancel", Jt), cancelAnimationFrame(Ma), Ma = 0, rn.cx = x.clientX, rn.cy = x.clientY, Ye();
    const R = rn.live;
    rn = null, $n && ($n.hidden = !0), R && (Ga = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", St);
  function dn(x) {
    const R = x.target.closest(".tile");
    if (R || !d) return R;
    const { x: H, y: Y } = re(x.clientX, x.clientY), [oe] = Ol(s, r, q, { left: H, top: Y, right: H, bottom: Y }, m);
    return oe === void 0 ? null : (Ot(!0), l.get(oe) ?? null);
  }
  function Xn(x) {
    if (Ga) {
      Ga = !1;
      return;
    }
    const R = x.target.closest(".day");
    if (R) {
      a.head(o[Number(R.dataset.head)], x);
      return;
    }
    const H = dn(x);
    if (!H || !n.contains(H)) return;
    const Y = Number(H.dataset.index), oe = r[Y];
    oe && a.activate && a.activate(oe, x, H, Y);
  }
  n.addEventListener("click", Xn);
  let ja = null;
  const Yr = matchMedia("(prefers-reduced-motion: reduce)");
  function va(x) {
    const R = Tn.get(x.target.closest(".tile"));
    for (const Y of R?.cards ?? []) Y.classList.remove("prompt");
    const H = x.type === "pointerover" && x.pointerType === "mouse" && !Yr.matches ? R?.deck : null;
    H !== ja && (ja?.open(!1), H?.open(!0), ja = H);
  }
  n.addEventListener("pointerover", va), n.addEventListener("pointerleave", va);
  const yn = new MutationObserver(g.redraw);
  yn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Sn(x) {
    const R = a.menu && dn(x);
    if (!R) return;
    const H = Number(R.dataset.index);
    r[H] && a.menu(r[H], x, R, H);
  }
  n.addEventListener("contextmenu", Sn), window.addEventListener("scroll", ca, { passive: !0 });
  let Nn = 0;
  const ir = new ResizeObserver(() => {
    clearTimeout(Nn), Nn = setTimeout(Ur, 100);
  });
  ir.observe(n);
  const ps = new IntersectionObserver(
    (x) => {
      $ && x.some((R) => R.isIntersecting) && At();
    },
    { rootMargin: "0px 0px " + du + "px 0px" }
  );
  ps.observe(t);
  let ms = 3, ws = 0;
  function Ea() {
    !a.readAhead || a.sparing || ms-- <= 0 || (he = null, d = gb(n, {
      next: (x) => $ ? sn(x) : [],
      colour: Fe,
      arrived: () => {
        d.freshen() && Ot();
      },
      idle: Vt,
      lost: () => {
        d = null, Sa(), Gn(), ot(), ws = setTimeout(() => {
          Ea(), ot();
        }, jb);
      }
    }));
  }
  return q = n.clientWidth, At(), Ea(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(x = null, R = !1) {
      F++, ee = !1;
      for (const H of K?.pictures ?? []) H.complete || H.removeAttribute("src");
      if (a.readAhead && r.length) {
        K = { order: x, beside: R, pictures: [] }, L = !0, Tt = Pt();
        return;
      }
      L = !1, Mn(x, R), Ot(), At();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(x) {
      const R = typeof x == "number" ? x : null;
      R !== j && (j = R, fe(), le({ total: j }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [x, R] of ht) a.fillHead(R, o[x], tt(o[x].at));
      if (a.fill)
        for (const [x, R] of l)
          a.fill(R, r[x]), yt(R);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(x, R = A, H = S, Y = E) {
      K && (Object.assign(K, { order: H, beside: Y }), [H, Y] = [S, E]);
      const oe = x === m && H === S && Y === E;
      if (!(oe && R === A)) {
        if (oe && (Ue || Sr())) {
          vs(R);
          return;
        }
        m = x, A = R, C = Cs(R), S = H, E = Y, q = n.clientWidth, Gn(), ot();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(x) {
      x !== $ && ($ = x, fa(), clearTimeout(nt), x && (window.scrollTo(0, se), Ur(), Ot(!0), G ? this.refresh() : $e() ? At() : ot()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return G = !$, G ? Promise.resolve() : (K ? this.reset(K.order, K.beside) : Tt = Tr(), Tt);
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
      const R = (Y) => Y.id === x || Y.m?.some((oe) => oe.id === x);
      let H = 0;
      for (; ; ) {
        for (; H < r.length; H++) if (R(r[H])) return H;
        if (w.length) {
          Fn();
          continue;
        }
        if (B) return -1;
        const Y = r.length;
        if (await At(), r.length === Y) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(x) {
      Ue && (fa(), Ot(!0));
      const R = l.get(x);
      R && (R.classList.add("found"), setTimeout(() => R.classList.remove("found"), qb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(x) {
      for (fa(); x >= h && !X(); ) {
        const oe = h;
        if (await At(), h === oe) break;
      }
      const R = s.find((oe) => oe.to > x);
      if (!R) return null;
      const H = Math.max(0, (window.innerHeight - R.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + R.top - H)), Ot(!0);
      const Y = l.get(x);
      return Y ? { item: r[x], tile: Y } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: fa,
    unfold: Fn,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(x) {
      l.get(x)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(x) {
      Wr = x;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(x) {
      const R = F, H = jr(r, x, S);
      let Y = x;
      for (; !fi(r, Y, S); ) Y--;
      for (; ; ) {
        const oe = tt(Y), _e = r.length;
        if (X() || Y + oe.length < _e - Ui) return { from: Y, day: H, items: oe };
        if (await At(), R !== F || r.length === _e) return { from: x, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(x, R) {
      return r.slice(Math.min(x, R), Math.max(x, R) + 1);
    },
    destroy() {
      F++, $ = !1, n.removeEventListener("click", Xn), n.removeEventListener("pointerover", va), n.removeEventListener("pointerleave", va), yn.disconnect(), g.destroy(), n.removeEventListener("contextmenu", Sn), clearTimeout(nt), n.removeEventListener("pointerdown", St), window.removeEventListener("pointermove", Ct), window.removeEventListener("pointerup", Jt), window.removeEventListener("pointercancel", Jt), window.removeEventListener("scroll", ca), ir.disconnect(), ps.disconnect(), clearTimeout(Nn), clearTimeout(Le), clearTimeout(ws), cancelAnimationFrame(Rt), cancelAnimationFrame(te), Sa(), d?.destroy(), cancelAnimationFrame(Ma), $n?.remove();
    }
  };
}
var ny = /* @__PURE__ */ M("<small> </small>"), ay = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), ry = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function bu(n, t) {
  jt(t, !0);
  let a = ae(t, "key", 3, ""), r = ae(t, "grouped", 3, ""), s = ae(t, "total", 3, null), o = ae(t, "triage", 3, !1), l = ae(t, "look", 3, "plain"), i = ae(t, "tall", 3, Gs), c = ae(t, "active", 3, !0), u = ae(t, "dated", 3, null), d = ae(t, "dates", 3, "above"), g = ae(t, "excludedDirs", 19, () => []), h = ae(t, "selecting", 3, !1), w = ae(t, "selectedKeys", 19, () => []), k = ae(t, "onActivate", 3, () => {
  }), b = ae(t, "onMenu", 3, null), m = ae(t, "onDay", 3, () => {
  }), y = ae(t, "onOverride", 3, async () => null), S = ae(t, "onExcludeFolder", 3, () => {
  }), E = ae(t, "onState", 3, () => {
  }), A = ae(t, "onSweepStart", 3, () => {
  }), C = ae(t, "onSweepMove", 3, () => {
  }), T = ae(t, "onSweepEnd", 3, () => {
  }), P = /* @__PURE__ */ J(null), j = /* @__PURE__ */ J(null), D = /* @__PURE__ */ J(null), O = null, B = "", L = "";
  const q = /* @__PURE__ */ U(() => new Set(w())), F = { null: "exclude", exclude: "include", include: "clear" };
  function te(Q) {
    const ke = Q.toLowerCase().startsWith(qs.toLowerCase()) ? Q.slice(qs.length + 1) : Q;
    return ke.length > 64 ? "…" + ke.slice(-64) : ke;
  }
  function le(Q) {
    const ke = document.createElement("div");
    ke.className = "tile-path", Q.appendChild(ke);
    const Be = document.createElement("button");
    Be.className = "chip", Be.type = "button", Q.appendChild(Be);
    const tt = document.createElement("button");
    tt.className = "dirchip", tt.type = "button", tt.textContent = "Exclude folder", Q.appendChild(tt);
  }
  function $(Q, ke) {
    const Be = Q.querySelector(".tile-path");
    Be && (Be.textContent = ke.p ? te(ke.p) : "");
    const tt = Q.querySelector(".dirchip");
    if (tt) {
      const mt = jd(ke.p ?? ""), dt = mt !== "" && Hi(g(), mt);
      tt.hidden = mt === "", tt.disabled = dt, tt.dataset.state = dt ? "exclude" : "none", tt.title = dt ? `Already excluded: ${mt}` : `Exclude everything in ${mt}, subfolders too`;
    }
    const pt = Q.querySelector(".chip");
    pt && (pt.dataset.state = ke.o || "none", pt.textContent = ke.o === "exclude" ? "Excluded" : ke.o === "include" ? "Kept" : "Exclude this file", pt.title = ke.o === "exclude" ? "You excluded this file. Click to keep it" : ke.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const se = /* @__PURE__ */ U(() => d() === "off" ? null : u()), ge = /* @__PURE__ */ U(() => d() === "beside"), G = H_();
  let K = !0, ee = !1;
  function X() {
    if (K && e(P).clientWidth > 0) {
      const Q = Cs(i());
      G.update(O.itemsBetween(0, 1 / 0), e(P).clientWidth, l(), ee, e(se), e(ge), Q), K = !1;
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
      e(P) && e(se) && p(ye, X() && ee ? G.months() : []);
    });
  }
  let fe = null;
  function pe(Q) {
    const ke = Q.target.closest(".tile");
    if (!ke || Q.ctrlKey || Q.altKey || Q.metaKey) return;
    const Be = Number(ke.dataset.index);
    if (Q.key === "Tab" && Q.shiftKey) {
      e(D).tabIndex = -1, setTimeout(() => e(D).tabIndex = 0);
      return;
    }
    if (Q.key === "Enter" || Q.key === " " && h()) {
      Q.preventDefault(), Q.repeat || k()(O.at(Be).item, ke, Be, Q.shiftKey);
      return;
    }
    const tt = X().step(Be, Q.key, window.innerHeight - e(P).offsetTop, fe);
    tt && (Q.preventDefault(), fe = tt.goal, tt.at !== Be && He(tt.at));
  }
  async function He(Q) {
    Z(Q), O.at(Q).tile || await O.walkTo(Q), O.focus(Q);
  }
  function Z(Q) {
    const { top: ke, height: Be, lead: tt } = G.rowOf(Q), pt = ke - tt, mt = Be + tt, dt = h() ? 78 : 14, Rt = pt + mt + e(P).offsetTop + dt - window.innerHeight;
    window.scrollY > pt ? window.scrollTo(0, pt) : window.scrollY < Rt && window.scrollTo(0, Rt);
  }
  function we() {
    O.finishZoom();
    const Q = X().firstBelow(window.scrollY);
    Q >= 0 && He(Q);
  }
  function ce(Q) {
    const ke = Q.target.closest(".tile"), Be = ke && O.at(Number(ke.dataset.index)).item;
    if (!Be) return;
    const tt = Be.d ? wr(Be.d) : "No date";
    ke.setAttribute("role", "button"), ke.setAttribute("aria-label", Be.n > 1 ? `${tt}, stack of ${Be.n}` : tt);
  }
  function me() {
    e(D).tabIndex = 0, e(D).addEventListener("focus", we), e(P).addEventListener("keydown", pe), e(P).addEventListener("pointerdown", () => fe = null), e(P).addEventListener("focusin", ce);
  }
  function Je(Q) {
    const ke = document.createElement("span");
    ke.className = "tick", Q.appendChild(ke);
  }
  function et(Q, ke) {
    Q.dataset.selected = e(q).has(ol(ke)) ? "on" : "off";
  }
  function De() {
    const Q = document.createElement("div");
    Q.className = "day", Q.setAttribute("role", "heading"), Q.setAttribute("aria-level", "2");
    const ke = document.createElement("button");
    ke.type = "button", ke.className = "day-name", ke.tabIndex = -1;
    const Be = document.createElement("button");
    return Be.type = "button", Be.className = "day-all", Be.tabIndex = -1, Q.append(ke, Be), Q;
  }
  function Oe(Q, ke, Be, tt) {
    const pt = Cg(ke, Be);
    Q.replaceChildren(...["date", "weekday", "month", "year"].map((mt) => {
      const dt = document.createElement("span");
      return dt.className = mt, dt.textContent = pt[mt], dt;
    })), Q.classList.toggle("first", Be), Q.classList.toggle("leads", tt);
  }
  let Ze = /* @__PURE__ */ J(
    null
    // the next part that is folded away
  ), Te = /* @__PURE__ */ J(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function We(Q, ke) {
    const Be = e(Te).find((mt) => mt.t === ke), tt = document.createElement("strong");
    tt.textContent = Be?.title ?? "";
    const pt = document.createElement("span");
    pt.textContent = Be?.about ?? "", Q.replaceChildren(tt, ` ${Be?.photos.toLocaleString() ?? ""}`, pt), Q.title = "";
  }
  function st(Q, { day: ke, month: Be, w: tt, beside: pt, leads: mt, part: dt = 0 }, Rt) {
    Q.classList.toggle("beside", pt === !0), Q.classList.toggle("part", dt > 0);
    const [Le, vt] = Q.children;
    if (Le.disabled = dt > 0, dt) return We(Le, dt);
    pt ? Oe(Le, ke, Be, mt) : Le.replaceChildren(...Lg(ke, Be, tt).flatMap(([Gt, Se], Ee) => {
      const Ne = document.createElement("strong");
      return Ne.textContent = Gt, [Ee ? " · " : "", Ne, Se && " " + Se];
    }));
    const Bt = ke ? wr(ke) : "No date";
    Le.title = h() || !ke ? "" : `See only ${Bt}`;
    const Ot = h() ? Rt.filter((Gt) => e(q).has(ol(Gt))).length : 0, xt = Ot ? Ot === Rt.length ? "all" : "some" : "none";
    vt.dataset.state = xt, vt.title = xt === "all" ? "Deselect the whole day" : "Select the whole day", vt.setAttribute("aria-label", `Select the whole day, ${Bt}`), vt.setAttribute("aria-pressed", xt === "some" ? "mixed" : String(xt === "all"));
  }
  _n(() => (O = ty(e(P), e(j), {
    fetchPage: (Q) => t.fetchPage(Q),
    thumbHash: Bi,
    average: dp,
    readAhead: !o(),
    sparing: pn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? le : Je,
    fill: o() ? $ : et,
    look: mn(() => l()),
    tall: mn(() => i()),
    order: mn(() => e(se)),
    beside: mn(() => e(ge)),
    folded: (Q, ke) => {
      p(Ze, Q, !0), p(Te, ke ?? []);
    },
    makeHead: De,
    fillHead: st,
    head: ({ day: Q, at: ke, part: Be }, tt) => {
      !Be && tt.target.closest(".day-all, .day-name") && m()(Q, ke);
    },
    laid: ue,
    menu: b() ? (Q, ke, Be, tt) => {
      ke.preventDefault(), b()(Q, Be, tt, ke.clientX, ke.clientY);
    } : null,
    onState: (Q) => {
      ee = Q.exhausted ?? ee, ue(), E()(Q);
    },
    sweepStart: (Q, ke) => A()(Q, ke),
    sweepMove: (Q) => C()(Q),
    sweepEnd: () => T()(),
    activate: async (Q, ke, Be, tt) => {
      if (ke.target.closest(".dirchip")) {
        S()(Q);
        return;
      }
      if (!ke.target.closest(".chip")) {
        k()(Q, Be, tt, ke.shiftKey);
        return;
      }
      const pt = F[Q.o ?? "null"];
      Q.o = await y()(Q, pt), $(Be, Q);
    }
  }), B = a(), L = r(), O.setSweeping(h()), O.setActive(c()), o() || me(), () => O?.destroy())), zt(() => {
    O?.setSweeping(h());
  }), zt(() => {
    const Q = a(), ke = r(), Be = s(), tt = c(), pt = l(), mt = i(), dt = e(se), Rt = e(ge);
    O && (O.setActive(tt), tt && (K = !0, Q !== B ? (B = Q, p(ye, []), O.setLook(pt, mt), O.reset(dt, Rt)) : (O.setLook(pt, mt, dt, Rt), ke !== L && O.regroup()), L = ke, Be !== null && O.setTotal(Be)));
  });
  function bt() {
    O?.finishZoom();
  }
  function Ie(Q) {
    return O?.walkTo(Q);
  }
  function Qe() {
    return O?.refresh();
  }
  function he(Q) {
    return O?.at(Q);
  }
  function xe(Q) {
    O?.focus(Q);
  }
  async function Re(Q) {
    return await O?.indexOf(Q) ?? -1;
  }
  function qe(Q) {
    O?.flash(Q);
  }
  function nt(Q, ke) {
    return O?.itemsBetween(Q, ke) ?? [];
  }
  async function wt(Q) {
    return await O?.dayAround(Q) ?? { from: Q, day: null, items: [] };
  }
  let Et = "";
  zt(() => {
    const Q = g().join(`
`);
    !O || Q === Et || (Et = Q, O.refill());
  });
  let ie = null, ne = !1;
  zt(() => {
    const Q = w(), ke = h();
    !O || Q === ie && ke === ne || (ie = Q, ne = ke, O.refill());
  });
  var Ae = {
    finishZoom: bt,
    walkTo: Ie,
    refresh: Qe,
    tileAt: he,
    focusTile: xe,
    indexOf: Re,
    flash: qe,
    itemsBetween: nt,
    dayAround: wt
  }, je = ry();
  Nt("resize", wn, () => K = !0);
  var ct = Ke(je);
  {
    var yt = (Q) => {
      {
        let ke = /* @__PURE__ */ U(() => !c());
        G_(Q, {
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
    W(ct, (Q) => {
      e(se) && Q(yt);
    });
  }
  var Fe = v(ct, 2);
  Yn(Fe, (Q) => p(D, Q), () => e(D));
  var Ce = v(Fe, 2);
  let ut;
  var ht = f(Ce);
  Yn(ht, (Q) => p(j, Q), () => e(j)), Yn(Ce, (Q) => p(P, Q), () => e(P));
  var kt = v(Ce, 2);
  {
    var gt = (Q) => {
      const ke = /* @__PURE__ */ U(() => e(Te).find((xt) => xt.t === e(Ze))), Be = /* @__PURE__ */ U(() => e(Te).filter((xt) => xt.t > e(Ze)));
      var tt = ay(), pt = f(tt), mt = f(pt), dt = v(mt), Rt = f(dt), Le = v(pt, 2), vt = f(Le), Bt = v(Le, 2);
      {
        var Ot = (xt) => {
          var Gt = ny(), Se = f(Gt);
          I((Ee) => N(Se, `Then ${Ee ?? ""}`), [
            () => e(Be).map((Ee) => `${Ee.photos.toLocaleString()} ${Ee.title.toLowerCase()}`).join(", ")
          ]), _(xt, Gt);
        };
        W(Bt, (xt) => {
          e(Be).length && xt(Ot);
        });
      }
      I(
        (xt, Gt) => {
          N(mt, `Show ${xt ?? ""} more: `), N(Rt, Gt), N(vt, e(ke)?.about);
        },
        [
          () => e(ke)?.photos.toLocaleString(),
          () => e(ke)?.title.toLowerCase()
        ]
      ), V("click", pt, () => O.unfold()), _(Q, tt);
    };
    W(kt, (Q) => {
      e(Ze) !== null && c() && Q(gt);
    });
  }
  return I(() => {
    ve(Fe, "hidden", !c()), ut = Ge(Ce, 1, "canvas", null, ut, { selecting: h() }), ve(Ce, "hidden", !c());
  }), _(n, je), Ft(Ae);
}
Ht(["click"]);
const wf = "photos.stack", yu = { on: !0, level: null };
function sy(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...yu };
  }
  return t === null || typeof t != "object" ? { ...yu } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function oy() {
  return sy(localStorage.getItem(wf));
}
function xu({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(wf, JSON.stringify(a)), a;
}
function ly(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function ql(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var iy = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), cy = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), uy = /* @__PURE__ */ Qn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), dy = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), fy = /* @__PURE__ */ Qn('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), vy = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), hy = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), gy = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), py = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function my(n, t) {
  jt(t, !0);
  let a = ae(t, "rows", 19, () => []), r = ae(t, "rules", 19, () => []), s = ae(t, "root", 3, null), o = ae(t, "picked", 3, null), l = ae(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ U(() => t.screen.rule !== !1);
  function c(k) {
    const b = t.screen.id === 0 && r().find((m) => m.predicate === k.key)?.term;
    return b ? nl(b) : t.screen.label ? t.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ U(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : Fd(r(), t.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var g = na(), h = Ke(g);
  {
    var w = (k) => {
      var b = py(), m = f(b), y = f(m), S = f(y);
      {
        var E = (D) => {
          var O = iy();
          _(D, O);
        };
        W(S, (D) => {
          e(i) && D(E);
        });
      }
      var A = v(S), C = f(A), T = v(A, 3);
      {
        var P = (D) => {
          var O = cy(), B = f(O);
          I(() => N(B, t.screen.heading[1])), _(D, O);
        };
        W(T, (D) => {
          t.screen.heading[1] && D(P);
        });
      }
      var j = v(m);
      _t(j, 21, a, Ha, (D, O, B) => {
        const L = /* @__PURE__ */ U(() => e(u).get(e(O).key));
        var q = gy();
        let F;
        var te = f(q);
        {
          var le = (Z) => {
            const we = /* @__PURE__ */ U(() => l().has(e(O).key));
            var ce = dy(), me = f(ce);
            let Je;
            var et = f(me);
            {
              var De = (Oe) => {
                var Ze = uy();
                _(Oe, Ze);
              };
              W(et, (Oe) => {
                e(we) && Oe(De);
              });
            }
            I(
              (Oe) => {
                Je = Ge(me, 1, "check svelte-1v3p82v", null, Je, { on: e(we) }), ve(me, "aria-checked", e(we)), ve(me, "aria-label", `Tick ${Oe ?? ""}`);
              },
              [() => c(e(O))]
            ), V("click", me, (Oe) => {
              Oe.stopPropagation(), t.oncheck(e(O), B, Oe.shiftKey);
            }), _(Z, ce);
          };
          W(te, (Z) => {
            e(i) && Z(le);
          });
        }
        var $ = v(te), se = f($), ge = f(se);
        {
          var G = (Z) => {
            var we = fy(), ce = f(we);
            I(() => {
              ve(we, "aria-label", d[e(L)]), ve(ce, "d", e(L) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), _(Z, we);
          };
          W(ge, (Z) => {
            e(L) && Z(G);
          });
        }
        var K = v(se, 2);
        {
          var ee = (Z) => {
            var we = vy(), ce = f(we);
            I(
              (me) => {
                ve(we, "aria-pressed", o() === e(O).key), N(ce, me);
              },
              [() => c(e(O))]
            ), _(Z, we);
          }, X = (Z) => {
            var we = fn();
            I((ce) => N(we, ce), [() => c(e(O))]), _(Z, we);
          };
          W(K, (Z) => {
            t.screen.sheet !== !1 ? Z(ee) : Z(X, -1);
          });
        }
        var be = v($), ye = f(be), ue = v(be), fe = f(ue), pe = v(ue);
        {
          var He = (Z) => {
            var we = hy(), ce = f(we);
            I(() => N(ce, e(O).detail ?? "")), _(Z, we);
          };
          W(pe, (Z) => {
            t.screen.heading[1] && Z(He);
          });
        }
        I(
          (Z, we) => {
            F = Ge(q, 1, "svelte-1v3p82v", null, F, {
              picked: o() === e(O).key,
              clickable: t.screen.sheet !== !1
            }), Ge(se, 1, `mark ${e(L) ?? "" ?? ""}`, "svelte-1v3p82v"), ve(se, "title", d[e(L)] ?? ""), N(ye, Z), N(fe, we);
          },
          [() => ft(e(O).paths), () => aa(e(O).bytes)]
        ), V("click", q, () => t.onpick(e(O))), _(D, q);
      }), I(() => N(C, t.screen.heading[0] ?? "")), _(k, b);
    };
    W(h, (k) => {
      a().length && k(w);
    });
  }
  _(n, g), Ft();
}
Ht(["click"]);
var wy = /* @__PURE__ */ Qn('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), _y = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), by = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), yy = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function ku(n, t) {
  jt(t, !0);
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
  _n(() => (c(), i));
  var u = yy();
  let d;
  var g = f(u);
  {
    var h = (E) => {
      var A = wy();
      _(E, A);
    };
    W(g, (E) => {
      a() && E(h);
    });
  }
  var w = v(g, 2), k = f(w), b = v(w, 2);
  {
    var m = (E) => {
      var A = _y(), C = f(A);
      I(() => N(C, r().label)), V("click", A, () => {
        r().run(), s()();
      }), _(E, A);
    };
    W(b, (E) => {
      r() && E(m);
    });
  }
  var y = v(b, 2);
  {
    var S = (E) => {
      var A = by();
      V("click", A, () => s()()), _(E, A);
    };
    W(y, (E) => {
      a() && E(S);
    });
  }
  Pn(u, (E) => zn?.(E)), I(() => {
    d = Ge(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), N(k, t.text);
  }), Nt("pointerenter", u, i), Nt("pointerleave", u, c), V("focusin", u, i), V("focusout", u, c), ya(1, u, () => Hs, () => ({ duration: 180 })), ya(2, u, () => Hs, () => ({ duration: 120 })), _(n, u), Ft();
}
Ht(["focusin", "focusout", "click"]);
var xy = /* @__PURE__ */ Qn('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), ky = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), Sy = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), My = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), Ey = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), Ty = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Ay = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Ry = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), Py = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), zy = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Oy = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Cy(n, t) {
  jt(t, !0);
  let a = ae(t, "version", 3, 0), r = ae(t, "excludedDirs", 19, () => []), s = ae(t, "picked", 3, null), o = ae(t, "busy", 3, !1), l = /* @__PURE__ */ J(qt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ J(qt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ J(qt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ J(qt(/* @__PURE__ */ new Set()));
  async function d(y) {
    p(c, new Set(e(c)).add(y), !0);
    const S = await t.onload(y), E = new Map(e(l)), A = new Set(e(u));
    S ? (E.set(y, S), A.delete(y)) : A.add(y), p(l, E, !0), p(u, A, !0), p(c, new Set([...e(c)].filter((C) => C !== y)), !0);
  }
  function g(y) {
    if (e(i).has(y)) {
      p(i, new Set([...e(i)].filter((S) => S !== y)), !0);
      return;
    }
    p(i, new Set(e(i)).add(y), !0), e(l).has(y) || d(y);
  }
  let h = -1;
  zt(() => {
    const y = a();
    if (y !== h) {
      h = y, e(i).has(t.root) || p(i, new Set(e(i)).add(t.root), !0);
      for (const S of e(i)) d(S);
    }
  });
  const w = /* @__PURE__ */ U(() => {
    const y = [], S = (T, P, j, D, O, B) => {
      const L = e(l).get(T), q = e(i).has(T);
      if (y.push({
        key: T,
        name: P,
        depth: j,
        paths: D,
        bytes: O,
        deeper: B,
        expanded: q,
        here: L?.here ?? null,
        truncated: !!L?.truncated,
        loading: e(c).has(T),
        failed: e(u).has(T),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Hi(r(), T)
      }), !(!q || !L))
        for (const F of L.children)
          S(F.path, F.name, j + 1, F.paths, F.bytes, F.deeper);
    }, E = e(l).get(t.root), A = E ? E.children.reduce((T, P) => T + P.paths, 0) + E.here.paths : 0, C = E ? E.children.reduce((T, P) => T + P.bytes, 0) + E.here.bytes : 0;
    return S(t.root, t.root, 0, A, C, !0), y;
  }), k = 8;
  var b = Oy(), m = v(f(b), 2);
  _t(m, 17, () => e(w), (y) => y.key, (y, S) => {
    var E = zy(), A = Ke(E);
    let C;
    var T = f(A);
    let P;
    var j = v(T, 2);
    {
      var D = (ue) => {
        var fe = ky(), pe = f(fe);
        {
          var He = (we) => {
            var ce = fn("…");
            _(we, ce);
          }, Z = (we) => {
            var ce = xy(), me = f(ce);
            I(() => ve(me, "d", e(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), _(we, ce);
          };
          W(pe, (we) => {
            e(S).loading ? we(He) : we(Z, -1);
          });
        }
        I(() => {
          ve(fe, "aria-expanded", e(S).expanded), ve(fe, "aria-label", `${e(S).expanded ? "Close" : "Open"} ${e(S).name ?? ""}`), ve(fe, "title", e(S).expanded ? "Close" : "Open");
        }), V("click", fe, () => g(e(S).key)), _(ue, fe);
      }, O = (ue) => {
        var fe = Sy();
        _(ue, fe);
      };
      W(j, (ue) => {
        e(S).deeper ? ue(D) : ue(O, -1);
      });
    }
    var B = v(j, 2);
    {
      var L = (ue) => {
        var fe = My(), pe = f(fe);
        I(() => N(pe, e(S).key)), _(ue, fe);
      }, q = (ue) => {
        var fe = Ey(), pe = f(fe);
        I(() => {
          ve(fe, "title", `Show the kept files in ${e(S).key ?? ""}`), N(pe, e(S).name);
        }), V("click", fe, () => t.onpick(e(S))), _(ue, fe);
      };
      W(B, (ue) => {
        e(S).depth === 0 ? ue(L) : ue(q, -1);
      });
    }
    var F = v(B, 2), te = f(F), le = v(F, 2), $ = f(le), se = v(le, 2), ge = f(se);
    {
      var G = (ue) => {
        var fe = Ty();
        I(() => {
          fe.disabled = o() || e(S).excluded, ve(fe, "aria-label", `Exclude ${e(S).name ?? ""}`), ve(fe, "title", e(S).excluded ? "Already excluded" : `Exclude everything in ${e(S).key}, subfolders included. Saved at once.`);
        }), V("click", fe, () => t.onexclude(e(S))), _(ue, fe);
      };
      W(ge, (ue) => {
        e(S).depth > 0 && ue(G);
      });
    }
    var K = v(A, 2);
    {
      var ee = (ue) => {
        var fe = Ay();
        let pe;
        I((He) => pe = Xt(fe, "", pe, He), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), _(ue, fe);
      }, X = (ue) => {
        var fe = Ry();
        let pe;
        var He = f(fe);
        I(
          (Z, we, ce) => {
            pe = Xt(fe, "", pe, Z), N(He, `${we ?? ""} files directly inside · ${ce ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
            }),
            () => ft(e(S).here.paths),
            () => aa(e(S).here.bytes)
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
        var fe = Py();
        let pe;
        I((He) => pe = Xt(fe, "", pe, He), [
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
        C = Ge(A, 1, "row svelte-pucy57", null, C, {
          picked: s() === e(S).key,
          gone: e(S).excluded
        }), P = Xt(T, "", P, ue), N(te, fe), N($, pe);
      },
      [
        () => ({ width: `${Math.min(e(S).depth, k) * 11}px` }),
        () => ft(e(S).paths),
        () => aa(e(S).bytes)
      ]
    ), _(y, E);
  }), _(n, b), Ft();
}
Ht(["click"]);
var Ly = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), Ny = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Iy = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Dy = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), jy = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Fy = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), By = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Hy = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function qy(n, t) {
  jt(t, !0);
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
  let i = /* @__PURE__ */ J(qt(wh())), c = /* @__PURE__ */ J(!0), u = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(qt(Oi())), g = /* @__PURE__ */ J(qt(window.innerWidth));
  const h = (L) => e(d) === "light" ? L.light : L.dark, w = (L) => L in Zr ? Zr : pr, k = (L) => `rgba(${L.r}, ${L.g}, ${L.b}, ${L.a})`, b = /* @__PURE__ */ U(() => JSON.stringify(e(i), null, 2));
  _n(() => {
    const L = localStorage.getItem(a);
    if (L)
      try {
        p(i, Tl(JSON.parse(L)), !0);
        return;
      } catch {
      }
    zi();
  });
  function m(L) {
    p(i, Tl({ ...e(i), ...L }), !0), localStorage.setItem(a, JSON.stringify(e(i))), p(u, !1);
  }
  function y(L) {
    p(i, Tl(L), !0), localStorage.setItem(a, JSON.stringify(e(i))), p(u, !1);
  }
  function S(L) {
    m({ [L]: w(L)[L] });
  }
  function E() {
    p(d, Ci(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function A() {
    await navigator.clipboard.writeText(e(b)), p(u, !0);
  }
  var C = Hy();
  let T;
  var P = f(C), j = v(f(P), 4), D = f(j), O = v(P, 2);
  {
    var B = (L) => {
      var q = By();
      {
        const Je = (De, Oe = Zt, Ze = Zt, Te = Zt) => {
          var We = Ly();
          let st;
          I(() => {
            st = Ge(We, 1, "undo svelte-1hh0fwb", null, st, { idle: !Ze() }), ve(We, "aria-label", `Reset ${Oe() ?? ""}`);
          }), V("click", We, function(...bt) {
            Te()?.apply(this, bt);
          }), _(De, We);
        };
        var F = v(f(q), 2);
        _t(F, 17, () => r, Ha, (De, Oe) => {
          var Ze = Iy(), Te = f(Ze), We = f(Te), st = v(Te, 2), bt = f(st), Ie = v(st, 2);
          _t(Ie, 17, () => e(Oe).rows, Ha, (Qe, he) => {
            var xe = /* @__PURE__ */ U(() => ss(e(he), 5));
            let Re = () => e(xe)[0], qe = () => e(xe)[1], nt = () => e(xe)[2], wt = () => e(xe)[3], Et = () => e(xe)[4];
            const ie = /* @__PURE__ */ U(() => e(i)[Re()] !== w(Re())[Re()]), ne = /* @__PURE__ */ U(() => typeof wt() == "function" ? wt()(e(g)) : wt());
            var Ae = Ny();
            let je;
            var ct = f(Ae), yt = f(ct), Fe = v(ct, 2), Ce = v(Fe, 2), ut = v(Ce, 2);
            Je(ut, qe, () => e(ie), () => () => S(Re())), I(() => {
              je = Ge(Ae, 1, "row svelte-1hh0fwb", null, je, { moved: e(ie) }), N(yt, qe()), ve(Fe, "min", nt()), ve(Fe, "max", e(ne)), ve(Fe, "step", Et()), ve(Fe, "aria-label", qe()), gr(Fe, e(i)[Re()]), ve(Ce, "min", nt()), ve(Ce, "max", e(ne)), ve(Ce, "step", Et()), ve(Ce, "aria-label", `${qe() ?? ""} value`), gr(Ce, e(i)[Re()]);
            }), V("input", Fe, (ht) => m({ [Re()]: Number(ht.currentTarget.value) })), V("input", Ce, (ht) => m({ [Re()]: Number(ht.currentTarget.value) })), _(Qe, Ae);
          }), I(() => {
            N(We, e(Oe).title), N(bt, e(Oe).note);
          }), _(De, Ze);
        });
        var te = v(F, 2), le = f(te), $ = v(te, 2), se = f($), ge = v($, 2);
        _t(ge, 17, () => mh, Ha, (De, Oe) => {
          const Ze = /* @__PURE__ */ U(() => h(e(Oe))), Te = /* @__PURE__ */ U(() => e(i)[e(Ze)]), We = /* @__PURE__ */ U(() => e(Oe).base[e(Ze)]);
          var st = jy(), bt = f(st), Ie = f(bt), Qe = v(Ie), he = f(Qe), xe = v(bt, 2), Re = f(xe), qe = v(xe, 2);
          _t(qe, 17, () => o, Ha, (ie, ne) => {
            var Ae = /* @__PURE__ */ U(() => ss(e(ne), 3));
            let je = () => e(Ae)[0], ct = () => e(Ae)[1], yt = () => e(Ae)[2];
            const Fe = /* @__PURE__ */ U(() => e(Te)[je()] !== e(We)[je()]);
            var Ce = Dy();
            let ut;
            var ht = f(Ce), kt = f(ht), gt = v(ht, 2), Q = v(gt, 2), ke = v(Q, 2);
            Je(ke, ct, () => e(Fe), () => () => m({
              [e(Ze)]: { ...e(Te), [je()]: e(We)[je()] }
            })), I(() => {
              ut = Ge(Ce, 1, "row svelte-1hh0fwb", null, ut, { moved: e(Fe) }), N(kt, ct()), ve(gt, "max", yt()), ve(gt, "step", yt() === 1 ? 0.01 : 1), ve(gt, "aria-label", `${e(d) ?? ""} ${s[e(Oe).dark].title ?? ""} ${ct() ?? ""}`), gr(gt, e(Te)[je()]), ve(Q, "max", yt()), ve(Q, "step", yt() === 1 ? 0.01 : 1), ve(Q, "aria-label", `${e(d) ?? ""} ${s[e(Oe).dark].title ?? ""} ${ct() ?? ""} value`), gr(Q, e(Te)[je()]);
            }), V("input", gt, (Be) => m({
              [e(Ze)]: {
                ...e(Te),
                [je()]: Number(Be.currentTarget.value)
              }
            })), V("input", Q, (Be) => m({
              [e(Ze)]: {
                ...e(Te),
                [je()]: Number(Be.currentTarget.value)
              }
            })), _(ie, Ce);
          });
          var nt = v(qe, 2);
          let wt;
          var Et = f(nt);
          I(
            (ie, ne) => {
              N(Ie, `${s[e(Oe).dark].title ?? ""} `), N(he, e(d)), N(Re, s[e(Oe).dark].note), wt = Xt(nt, "", wt, ie), N(Et, ne);
            },
            [
              () => ({ background: k(e(Te)) }),
              () => k(e(Te))
            ]
          ), _(De, st);
        });
        var G = v(ge, 2), K = v(f(G), 4);
        let et;
        var ee = f(K), X = f(ee), be = v(ee, 2);
        Je(be, () => "Blur at the edge", () => e(i).blurEdge !== Zr.blurEdge, () => () => S("blurEdge"));
        var ye = v(G, 2), ue = v(f(ye), 4);
        _t(ue, 21, () => l, Ha, (De, Oe) => {
          var Ze = /* @__PURE__ */ U(() => ss(e(Oe), 2));
          let Te = () => e(Ze)[0], We = () => e(Ze)[1];
          var st = Fy(), bt = f(st), Ie = f(bt), Qe = v(bt);
          I(() => {
            N(Ie, Te()), N(Qe, ` — ${We() ?? ""}`);
          }), _(De, st);
        });
        var fe = v(ye, 2), pe = v(f(fe), 4), He = f(pe), Z = v(He, 2), we = v(Z, 2), ce = f(we), me = v(pe, 2);
        I(() => {
          N(le, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), N(se, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), et = Ge(K, 1, "row toggle svelte-1hh0fwb", null, et, { moved: e(i).blurEdge !== Zr.blurEdge }), ih(X, e(i).blurEdge), N(ce, e(u) ? "Copied" : "Copy"), gr(me, e(b));
        }), V("click", $, E), V("change", X, (De) => m({ blurEdge: De.currentTarget.checked })), V("click", He, () => y(pr)), V("click", Z, () => y(Zr)), V("click", we, A);
      }
      _(L, q);
    };
    W(O, (L) => {
      e(c) && L(B);
    });
  }
  I(() => {
    T = Ge(C, 1, "tuner svelte-1hh0fwb", null, T, { folded: !e(c) }), ve(j, "title", e(c) ? "Fold away" : "Open"), N(D, e(c) ? "–" : "+");
  }), kd("innerWidth", (L) => p(g, L, !0)), V("click", j, () => p(c, !e(c))), _(n, C), Ft();
}
Ht(["click", "input", "change"]);
function Ul(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function Uy(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function Wy(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var Yy = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), Ky = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), Gy = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q">Sign out</button></main>'), Xy = /* @__PURE__ */ M(`<p class="asks svelte-1n46o8q">Android needs you to allow this once. On the next screen, turn on “Allow from this source”, then come back. New
      versions of this app then install themselves.</p>`), Vy = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), Jy = /* @__PURE__ */ M("<h2> </h2>"), Zy = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Qy = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), $y = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), e2 = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), t2 = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), n2 = /* @__PURE__ */ M("<!> <!> <!>", 1), a2 = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), r2 = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), s2 = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), o2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), l2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), i2 = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), c2 = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), u2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), d2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), f2 = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), v2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), h2 = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), g2 = /* @__PURE__ */ M('<!> <!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function p2(n, t) {
  jt(t, !0);
  const a = location.pathname === "/tune", r = new f1("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ U(() => r.current ? K0 : Qm);
  let o = /* @__PURE__ */ J("grid"), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ J(qt([])), u = /* @__PURE__ */ J(null), d = /* @__PURE__ */ J(null), g = /* @__PURE__ */ J(qt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ J(null), w = /* @__PURE__ */ J(null), k = /* @__PURE__ */ J(null), b = /* @__PURE__ */ J(null), m = /* @__PURE__ */ J(null), y = /* @__PURE__ */ J(!1), S = /* @__PURE__ */ J(!1), E = /* @__PURE__ */ J(!1), A = /* @__PURE__ */ J(!1), C = /* @__PURE__ */ J(qt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), T = /* @__PURE__ */ J(null), P = /* @__PURE__ */ J(null), j = /* @__PURE__ */ J(null), D = /* @__PURE__ */ J(0);
  function O() {
    const z = new URLSearchParams(location.search).get("person");
    return !z || !/^[1-9][0-9]*$/.test(z) ? {} : (history.replaceState(null, "", location.pathname), { person: [z] });
  }
  let B = /* @__PURE__ */ J(null), L = /* @__PURE__ */ J(qt(O())), q = /* @__PURE__ */ J("newest");
  const F = /* @__PURE__ */ U(() => e(q) === "newest" || e(q) === "oldest");
  let te = /* @__PURE__ */ J(qt(
    L1()
    // how much each style counts in Best photos, remembered too
  ));
  const le = /* @__PURE__ */ U(() => e(B)?.mix?.sorts.includes(e(q)) ? e(B).mix.groups : null);
  let $ = /* @__PURE__ */ J(qt(
    Ng()
    // "above" their days, "beside" them, or "off"
  )), se = /* @__PURE__ */ J(qt(oy())), ge = /* @__PURE__ */ J(qt(
    ym()
    // how large the photographs are drawn, remembered too
  )), G = /* @__PURE__ */ J(null), K = /* @__PURE__ */ J(null), ee = /* @__PURE__ */ J(null), X = /* @__PURE__ */ J(null), be = /* @__PURE__ */ J(qt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ye = /* @__PURE__ */ U(() => e(ee) ? e(X) : e(K)), ue = /* @__PURE__ */ U(() => e(ee) ? e(be) : e(C)), fe = /* @__PURE__ */ U(() => e(o) === "grid" && !e(ee) && e(C).total === null ? e(P) : null);
  let pe = /* @__PURE__ */ J(null), He = /* @__PURE__ */ J(!1), Z = /* @__PURE__ */ J(qt([])), we = /* @__PURE__ */ J(null), ce = null;
  const me = /* @__PURE__ */ U(() => Cc[e(l)]), Je = /* @__PURE__ */ U(() => e(me).table !== !1), et = /* @__PURE__ */ U(() => e(Je) || e(me).tree === !0), De = /* @__PURE__ */ U(() => e(me).sheet !== !1 && (e(d) !== null || !e(et))), Oe = /* @__PURE__ */ U(() => ({
    sort: e(q),
    ...e(le) && { mix: Dc(Ic(e(te), e(le))) },
    ...Object.fromEntries(Object.entries(e(L)).filter(([, z]) => z.length > 0))
  })), Ze = /* @__PURE__ */ U(() => ({ ...e(Oe), ...ql(e(se)) })), Te = /* @__PURE__ */ U(() => e(L).kind?.length ? { kind: e(L).kind } : {}), We = /* @__PURE__ */ U(() => ({ sort: "oldest", day: e(ee)?.day, ...e(Te) })), st = /* @__PURE__ */ U(() => ({ ...e(We), ...ql(e(se)) })), bt = /* @__PURE__ */ U(() => e(se).on ? "deck" : "plain"), Ie = /* @__PURE__ */ U(() => e(Z).map((z) => z.key)), Qe = /* @__PURE__ */ U(() => j_(e(Z))), he = /* @__PURE__ */ U(() => gf(e(se)));
  zt(() => {
    e(he), mn(() => {
      p(Z, [], !0), e(
        j
        // it would bring back stacks that are gone
      )?.undo && p(j, null);
    });
  }), zt(() => {
    e(Ze), mn(() => {
      p(we, null);
    });
  });
  const xe = (z) => e(o) === "grid" ? `grid:${JSON.stringify(z)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Re = /* @__PURE__ */ U(() => xe(e(Oe))), qe = /* @__PURE__ */ U(() => xe(e(Ze))), nt = /* @__PURE__ */ U(() => e(me).rule === !1 || e(g).size === 0 ? [] : e(c).filter((z) => e(g).has(z.key)).map((z) => e(me).toRule(z, e(i))).filter((z) => z && Fd(e(w)?.rules ?? [], z) !== "exclude")), wt = /* @__PURE__ */ U(() => (e(w)?.rules ?? []).filter((z) => z.decision === "exclude" && z.term?.column === "dir_under").map((z) => String(z.term.value).replace(/[\\/]+$/, "").toLowerCase())), Et = Jh();
  function ie(z, de = null) {
    const { text: Pe, again: it, soon: Dt } = dw(z, pn);
    if (pn && de && it && e(o) === "grid" && !e(ee) && e(C).total === null) {
      const tn = String(z).includes("/api/") ? "Your photos did not load" : Pe;
      p(
        P,
        {
          text: tn,
          soon: Dt,
          retries: new Set(e(P)?.retries).add(de)
        },
        !0
      );
      return;
    }
    const cn = new Set(e(T)?.retries);
    de && it && cn.add(de), p(T, { text: Pe, retries: cn }, !0);
  }
  function ne() {
    const { retries: z } = e(T);
    p(T, null);
    for (const de of z) de();
  }
  function Ae() {
    for (const z of e(P).retries) z();
  }
  zt(() => {
    if (!e(fe)?.soon) return;
    const z = setInterval(() => document.hidden || Ae(), 2e4);
    return () => clearInterval(z);
  });
  async function je(z, de = null) {
    try {
      return e(T)?.retries.size || p(T, null), await z();
    } catch (Pe) {
      return ie(Pe, de), null;
    }
  }
  function ct(z, { undo: de = null } = {}) {
    p(j, { text: z, undo: de }, !0);
  }
  const yt = () => e(ye)?.refresh();
  async function Fe(z) {
    const de = await z;
    return e(T)?.retries.has(yt) && p(T, null), de;
  }
  function Ce({ error: z, ...de }) {
    return z && ie(z, yt), de;
  }
  const ut = Pd(
    () => {
      p(S, !0), je(async () => {
        const z = e(d), de = z?.at === "end" || z?.at === void 0 ? void 0 : 0, { stale: Pe, value: it } = await Et(() => Wt.counts(z, de));
        Pe || (p(w, it, !0), p(k, z, !0));
      }).finally(() => {
        p(S, !1);
      });
    },
    220
  );
  async function ht() {
    p(b, "loading");
    const z = await je(() => Wt.files());
    p(b, z, !0), p(y, !1), p(m, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function kt(z = !1) {
    if (e(o) !== "triage" || !e(Je)) {
      p(c, [], !0);
      return;
    }
    p(A, !0);
    const de = e(me).name === "source_folder" && e(i) ? { root: e(i) } : {};
    z && (de.live = "1");
    const Pe = await je(() => Wt.screen(e(me).name, de));
    p(c, Pe?.rows ?? [], !0), p(A, !1);
  }
  let gt = !1;
  zt(() => {
    e(l), e(o), mn(() => {
      p(u, null), p(d, null), p(i, null), pt(), e(o) === "triage" && (kt(), ut.now(), gt || (gt = !0, ht()));
    });
  }), zt(() => {
    e(i), mn(() => {
      e(o) === "triage" && (pt(), kt());
    });
  });
  async function Q() {
    await je(
      async () => {
        p(B, await Wt.facets(), !0);
      },
      Q
    );
  }
  _n(Q), zt(() => {
    if (!e(B)) return;
    const z = e(B).stacking?.levels ?? [];
    mn(() => {
      const de = ly(e(se), z);
      de !== e(se) && p(se, xu(de), !0);
    });
  });
  function ke(z, de) {
    p(L, { ...e(L), [z]: de }, !0);
  }
  function Be(z) {
    if (e(me).sheet !== !1) {
      if (e(me).drill && !e(i)) {
        p(u, z.key, !0), p(
          d,
          {
            ...e(me).toRule(z, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), p(i, z.key, !0), ut();
        return;
      }
      p(u, z.key, !0), p(
        d,
        {
          ...e(me).toRule(z, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function tt(z, de, Pe) {
    const it = new Set(e(g)), Dt = !it.has(z.key), cn = Pe && e(h) !== null ? e(c).findIndex((ln) => ln.key === e(h)) : -1, [tn, nn] = cn < 0 ? [de, de] : cn < de ? [cn, de] : [de, cn];
    for (let ln = tn; ln <= nn; ln++)
      Dt ? it.add(e(c)[ln].key) : it.delete(e(c)[ln].key);
    p(g, it, !0), p(h, z.key, !0);
  }
  function pt() {
    p(g, /* @__PURE__ */ new Set(), !0), p(h, null);
  }
  function mt(z) {
    p(d, z, !0), p(
      u,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function dt(z = !1) {
    p(d, null), p(u, null), z && p(i, null), ut.now();
  }
  async function Rt() {
    p(
      y,
      !0
      // the distinct-content number now says so on its face
    ), Mi(D), await kt(), ut.now();
  }
  async function Le() {
    if (!e(d)) return;
    p(E, !0);
    const z = e(d).at === "end" ? void 0 : 0, de = await je(() => Wt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      },
      z
    ));
    p(E, !1), de && (p(d, null), p(u, null), await Rt());
  }
  async function vt() {
    const z = e(nt);
    if (!z.length) {
      pt();
      return;
    }
    p(E, !0);
    for (const de of z)
      if (!await je(() => Wt.addRule({
        column: de.column,
        op: de.op,
        value: de.value,
        decision: "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      }))) break;
    p(E, !1), pt(), p(d, null), p(u, null), await Rt();
  }
  async function Bt(z) {
    if (!z || Hi(e(wt), z)) return;
    p(E, !0);
    const de = await je(() => Wt.addRule({
      column: "dir_under",
      op: "=",
      value: z,
      decision: "exclude",
      note: `screen ${e(me).id} ${e(me).title}`
    }));
    p(E, !1), de && await Rt();
  }
  const Ot = (z) => Bt(jd(z.p ?? "")), xt = (z) => Bt(z.key);
  async function Gt(z) {
    p(E, !0), await je(() => Wt.deleteRule(z.id)), p(E, !1), await Rt();
  }
  async function Se(z, de) {
    p(E, !0), await je(() => Wt.moveRule(z.id, de)), p(E, !1), await Rt();
  }
  async function Ee() {
    await je(async () => {
      p(B, await Wt.facets(), !0);
    });
  }
  async function Ne(z, de) {
    const Pe = await je(() => Wt.override(z.s, de));
    return Pe ? (p(y, !0), ut(), Pe.decision) : z.o ?? null;
  }
  let Ve = /* @__PURE__ */ J(null);
  const $e = /* @__PURE__ */ U(() => !!e(Ve)?.asks);
  zt(() => {
    if (e($e)) return Bs(() => Tt.notNow());
  });
  const lt = 15e3;
  let ot = !1;
  const Vt = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Tt = pn && lw() && (Vt || navigator.serviceWorker.controller) ? iw({
    onState: (z) => p(Ve, z, !0),
    onSaid: It,
    views: At
  }) : null;
  function At() {
    const z = ql(e(se)), de = (Pe) => ({
      sort: Pe,
      ...e(B)?.mix?.sorts.includes(Pe) && { mix: Dc(Ic(e(te), e(B).mix.groups)) }
    });
    return [
      () => ri("/api/facets"),
      ...[
        { ...de("newest"), ...z },
        { ...de("oldest"), ...z },
        { ...de("best"), ...z },
        ...e(se).on ? [de("newest")] : []
      ].map((Pe) => (it) => ri("/api/photos", Mn(Pe, it)))
    ];
  }
  function It({ signedOut: z, released: de, changed: Pe }) {
    z ? location.replace("/login") : de && performance.now() < lt && !e(G) && !e(pe) && !e(He) && !e(ee) && !window.scrollY ? location.reload() : Pe && (ot = !0, Mt());
  }
  async function Mt() {
    !ot || e(G) || (ot = !1, e(ee) && e(K)?.refresh(), e(ye)?.refresh(), p(B, await Wt.facets().catch(() => null) ?? e(B), !0));
  }
  zt(() => {
    e(G) || mn(Mt);
  });
  let Pt = !1;
  zt(() => {
    Pt || !Tt || !e(B) || e(C).total === null || (Pt = !0, Tt.start(Vt).catch(() => {
    }));
  });
  async function vn() {
    const z = !!Tt?.halt();
    await je(() => Wt.signOut(z)) === null && Tt?.resume();
  }
  const Mn = (z, de) => ({ limit: de ? 1e3 : 200, ...z, ...de || {} });
  async function kn(z) {
    if (e(o) !== "grid") return Wt.page(e(d), z);
    const de = e(qe), Pe = await Fe(Wt.photos(Mn(e(Ze), z)));
    return e(Z).length && de === e(qe) && p(Z, I_(e(Z), Pe.photos.map(xs)), !0), Pe;
  }
  const Fn = (z) => z.m ?? [{ id: z.id, s: z.s, w: z.w, h: z.h }];
  function bn(z, de, Pe, it = !1) {
    if (e(o) === "grid") {
      if (e(He) && !e(ee)) {
        if (it && e(we) !== null) {
          const Dt = e(K)?.itemsBetween(e(we), Pe) ?? [];
          p(Z, Dl(e(Z), Dt.map(xs), !an(z)), !0);
        } else
          p(Z, Qc(e(Z), xs(z)), !0);
        p(we, Pe, !0);
        return;
      }
      Ut(z, de, Pe);
      return;
    }
    je(() => Wt.revealOrigin(z.id));
  }
  function Ut(z, de, Pe) {
    p(
      G,
      {
        name: z.k ?? null,
        frames: Fn(z),
        cover: z.id,
        origin: de && $b(de),
        prints: de ? ey(de) : /* @__PURE__ */ new Map(),
        at: Pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const an = (z) => e(Z).some((de) => de.key === ol(z));
  function xa(z, de) {
    ce = {
      from: e(Z),
      adding: z === null || !an(z)
    }, de !== null && p(we, de, !0);
  }
  function un(z) {
    p(Z, Dl(ce.from, z.map(xs), ce.adding), !0);
  }
  function sn() {
    ce = null;
  }
  function $t() {
    p(Z, [], !0), p(we, null);
  }
  function Kn() {
    const z = e(Z);
    $t(), !(z.length < 2) && ct("Selection cleared", {
      undo: () => {
        p(He, !0), p(Z, z, !0);
      }
    });
  }
  function ca(z, de) {
    p(He, !0), p(Z, Qc(e(Z), xs(z)), !0), p(we, de, !0);
  }
  async function hn(z, de = !1) {
    const Pe = e(qe), { from: it, items: Dt } = await e(K)?.dayAround(z) ?? { from: z, items: [] };
    !Dt.length || Pe !== e(qe) || (p(He, !0), p(Z, Dl(e(Z), Dt.map(xs), de || !Dt.every(an)), !0), p(we, it, !0));
  }
  function ua(z, de) {
    e(He) ? hn(de) : z && Ct({ day: z }, de);
  }
  const sr = /* @__PURE__ */ U(() => e(G) !== null && Ul(e(G).at, -1, e(ue).count, e(ue).exhausted) !== null), Gn = /* @__PURE__ */ U(() => e(G) !== null && Ul(e(G).at, 1, e(ue).count, e(ue).exhausted) !== null), Ue = 120;
  let da = !1, Sr = 0;
  async function Fr(z, de = !1) {
    const Pe = performance.now();
    if (!e(G) || da || de && Pe - Sr < Ue) return;
    const it = Ul(e(G).at, z, e(ue).count, e(ue).exhausted);
    if (it !== null) {
      Sr = Pe, da = !0;
      try {
        const Dt = await e(ye)?.walkTo(it);
        if (!Dt || !e(G)) return;
        Ut(Dt.item, Dt.tile, it), e(G).still = !0;
      } finally {
        da = !1;
      }
    }
  }
  zt(() => {
    const z = e(G)?.at;
    if (z === void 0 || pn && !e(G).still) return;
    const de = setTimeout(
      () => {
        for (const Pe of [z + 1, z - 1]) {
          const it = Pe >= 0 && Pe < e(ue).count ? e(ye)?.tileAt(Pe)?.item : null;
          it && !(pn && it.m) && (new Image().src = $o(it.s));
        }
      },
      200
    );
    return () => clearTimeout(de);
  });
  async function Br() {
    const z = e(G)?.at ?? null;
    p(G, null), await Ir(), z !== null && e(ye)?.focusTile(z);
  }
  function Da(z) {
    je(() => Wt.revealPhoto(z.id));
  }
  let Ka = /* @__PURE__ */ J(!1);
  const vs = (z) => ka(() => Wt.fixStack(z));
  async function ka(z) {
    if (e(Ka)) return !1;
    p(Ka, !0);
    try {
      return await je(async () => (await z(), !0)) ? (e(
        ee
        // hidden, so it waits until it is shown
      ) && e(K)?.refresh(), await e(ye)?.refresh(), !0) : !1;
    } finally {
      p(Ka, !1);
    }
  }
  async function Xs(z, de) {
    const { frames: Pe, cover: it, taken: Dt } = e(G), cn = z === "cover" ? Aw(Pe, de) : z === "remove" ? Rw(de) : Pw(Pe, Dt);
    if (!await vs(cn)) return;
    ct(z === "reset" && Pe.length === 1 ? "Put back in its stack" : hs[z]);
    const tn = z === "remove" ? Pe.filter((ln) => ln.id !== de.id) : Pe, nn = z === "cover" ? de : tn.find((ln) => ln.id === it) ?? tn[0];
    await Mr(nn) && (e(G).taken = z === "remove" ? [...Dt, de.s] : z === "reset" ? [] : Dt);
  }
  async function Mr(z) {
    if (!e(G)) return !1;
    const de = z ? await e(ye)?.indexOf(z.id) ?? -1 : -1;
    if (!e(G)) return !1;
    if (de < 0)
      return p(G, null), !1;
    const { item: Pe, tile: it } = e(ye).tileAt(de);
    return Ut(Pe, it, de), e(G).still = !0, !0;
  }
  const hs = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, gs = "out", or = /* @__PURE__ */ U(() => e(L).kind?.includes(gs) ?? !1);
  async function Hr(z, de) {
    if (!await ka(() => Wt.takeOut(z, de))) return !1;
    ct(`${ft(z.length)} ${z.length === 1 ? "photo" : "photos"} ${de ? "taken out" : "put back"}`, { undo: () => Hr(z, !de) }), await Q();
    const Pe = e(B)?.dimensions.find((it) => it.name === "kind")?.options ?? [];
    return e(or) && !Pe.some((it) => it.value === gs) && ke("kind", []), !0;
  }
  async function qr() {
    await Hr(e(Z).flatMap((z) => z.shas), !e(or)) && $t();
  }
  async function Er(z) {
    const { frames: de, cover: Pe } = e(G);
    if (!await Hr([z.s], !e(or))) return;
    const it = de.filter((Dt) => Dt.id !== z.id);
    await Mr(it.find((Dt) => Dt.id === Pe) ?? it[0]);
  }
  let Sa = /* @__PURE__ */ J([]), lr = !1;
  const fa = /* @__PURE__ */ U(() => Uy(e(Z).length ? e(Sa) : [], e(L)));
  zt(() => {
    e(Z), (!pn || as) && mn(Tr);
  });
  async function Tr() {
    if (lr) return;
    lr = !0;
    let z = null;
    try {
      for (; z !== e(Z); )
        z = e(Z), p(Sa, z.length ? (await Wt.whoIn(z.flatMap((de) => de.shas))).people : []);
    } catch {
      p(Sa, []);
    } finally {
      lr = !1;
    }
  }
  async function Ur({ id: z, name: de }) {
    const Pe = e(Z).flatMap((tn) => tn.shas);
    let it;
    if (!await ka(async () => it = await Wt.notIn(z, Pe))) return;
    $t(), ct(`${de} taken off ${ft(it.photos)} ${it.photos === 1 ? "photo" : "photos"}`, { undo: () => Wr(z, de, Pe, it) }), await Q();
    const Dt = e(B)?.dimensions.find((tn) => tn.name === "person")?.options ?? [], cn = Wy(e(L), Dt.map((tn) => tn.value));
    cn && ke("person", cn);
  }
  async function Wr(z, de, Pe, it) {
    await ka(() => Wt.undoNotIn(it.undo)) && (ct(`${de} put back`), await je(async () => {
      let Dt = !1;
      for (; ; ) {
        const { people: cn, matching: tn } = await Wt.whoIn(Pe);
        if (!tn || cn.find((nn) => nn.id === z)?.photos >= it.photos) break;
        Dt = !0, await new Promise((nn) => setTimeout(nn, 1e3));
      }
      Dt && await e(ye)?.refresh();
    }), await Q());
  }
  async function rn() {
    const [z] = e(Z)[0].ids, { photos: de } = e(Qe);
    if (!await vs(Tw(e(Z)))) return;
    $t(), ct(`Stacked ${ft(de)} photos`);
    const Pe = await e(K)?.indexOf(z) ?? -1;
    Pe >= 0 && e(K).flash(Pe);
  }
  function Ma(z, de, Pe, it, Dt) {
    p(pe, { item: z, tile: de, at: Pe, x: it, y: Dt }, !0);
  }
  function $n() {
    const z = e(pe)?.at ?? null;
    p(pe, null), z !== null && e(ye)?.focusTile(z);
  }
  function Ga({ item: z, tile: de, at: Pe }) {
    return [
      {
        label: z.m?.length > 1 ? "Open stack" : "Open",
        run: () => Ut(z, de, Pe)
      },
      ...e(ee) ? [] : [
        {
          label: "Same day",
          run: () => Ct({ photo: z.id }, Pe)
        }
      ],
      ...pn ? [] : [{ label: "Show in folder", run: () => Da(z) }],
      ...e(ee) ? [] : [
        {
          label: an(z) ? "Deselect" : "Select",
          run: () => ca(z, Pe)
        }
      ],
      ...e(He) && !e(ee) && e(F) && e($) !== "off" ? [{ label: "Select whole day", run: () => hn(Pe, !0) }] : []
    ];
  }
  const re = (z) => Wt.day({ photo: z, ...e(Te) }).catch(() => null), ze = (z) => location.pathname + (z ? `?day=${z}` : "");
  async function Ye(z, de) {
    const Pe = await je(() => Wt.day({ ...z, ...e(Te) }), de);
    return Pe && !Pe.day && ct("That photo has no date, so it is not in any day"), Pe?.day ? Pe : null;
  }
  let St = null;
  async function Ct(z, de) {
    const Pe = await Ye(z, () => Ct(z, de));
    if (!Pe || e(ee)) return;
    const it = z.photo ?? null;
    p(G, null), St = de, e(
      K
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: it, entered: !0 }, "", ze(Pe.day)), p(ee, { ...Pe, photo: it }, !0);
  }
  async function Jt(z) {
    const de = await Ye({ day: z }, () => Jt(z));
    !de || !e(ee) || (history.replaceState({ ...history.state, photo: null }, "", ze(de.day)), p(ee, { ...de, photo: null }, !0));
  }
  function dn() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ze(null)), Xn();
  }
  async function Xn() {
    p(G, null), p(pe, null), e(ee) && (p(ee, null), await Ir(), St !== null && e(K)?.flash(St), St = null);
  }
  async function ja() {
    const z = new URLSearchParams(location.search).get("day"), de = z ? await Ye({ day: z }, ja) : null;
    if (!de) {
      Xn();
      return;
    }
    p(G, null), p(pe, null), p(ee, { ...de, photo: history.state?.photo ?? null }, !0);
  }
  _n(ja), zt(() => {
    const z = e(ee)?.photo, de = e(X);
    !z || !de || mn(async () => {
      const Pe = await de.indexOf(z);
      Pe < 0 || e(ee)?.photo !== z || (await de.walkTo(Pe), de.flash(Pe));
    });
  });
  const Yr = (z) => Fe(Wt.photos({ limit: 500, ...e(st), ...z || {} }));
  async function va() {
    const { photos: z } = e(Qe);
    try {
      await navigator.clipboard.writeText(B_(
        {
          stacking: e(se),
          sort: e(q),
          filters: e(L)
        },
        e(Z)
      )), ct(`Copied the ${z === 1 ? "id" : "ids"} of ${ft(z)} ${z === 1 ? "photo" : "photos"}`);
    } catch {
      p(
        T,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function yn(z) {
    z.key !== "Escape" || e(o) !== "grid" || e(G) || e(pe) || document.querySelector(".popover") || (e(ee) ? dn() : e(Z).length ? Kn() : p(He, !1));
  }
  zt(() => {
    document.title = e(ee) ? `${wr(e(ee).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var Sn = g2();
  Nt("popstate", wn, ja), Nt("keydown", wn, yn, !0);
  var Nn = Ke(Sn);
  {
    var ir = (z) => {
      var de = Gy(), Pe = f(de);
      {
        var it = (tn) => {
          var nn = Yy();
          _(tn, nn);
        }, Dt = (tn) => {
          var nn = Ky(), ln = Ke(nn), ea = f(ln), gn = v(ln, 2);
          I(() => N(ea, e(fe).text)), V("click", gn, Ae), _(tn, nn);
        };
        W(Pe, (tn) => {
          e(fe).soon ? tn(it) : tn(Dt, -1);
        });
      }
      var cn = v(Pe, 2);
      V("click", cn, vn), _(z, de);
    }, ps = (z) => {
      var de = na(), Pe = Ke(de);
      {
        let it = /* @__PURE__ */ U(() => e(F) ? e($) : null), Dt = /* @__PURE__ */ U(() => !pn && e(se).on && e(Z).length > 1 ? rn : null), cn = /* @__PURE__ */ U(() => as ? qr : null), tn = /* @__PURE__ */ U(() => pn ? vn : null), nn = /* @__PURE__ */ U(() => as ? () => location.assign("/people") : null);
        Jv(Pe, () => e(s), (ln, ea) => {
          ea(ln, {
            get facets() {
              return e(B);
            },
            get filters() {
              return e(L);
            },
            get sort() {
              return e(q);
            },
            get dates() {
              return e(it);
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
            onday: Jt,
            onleaveday: dn,
            get selecting() {
              return e(He);
            },
            get selectedTally() {
              return e(Qe);
            },
            onfilter: ke,
            onsort: (gn) => p(q, gn, !0),
            get mixes() {
              return e(le);
            },
            get mix() {
              return e(te);
            },
            onmix: (gn) => p(te, N1(gn), !0),
            ondates: (gn) => p($, Ig(gn), !0),
            onstack: (gn) => p(se, xu(gn), !0),
            get size() {
              return e(ge);
            },
            onzoom: (gn) => p(ge, xm(gn), !0),
            onclear: () => p(L, {}, !0),
            onselecting: (gn) => {
              p(He, gn, !0), gn || Kn();
            },
            oncopy: va,
            get onstackthese() {
              return e(Dt);
            },
            get ontakeout() {
              return e(cn);
            },
            get seeingOut() {
              return e(or);
            },
            get who() {
              return e(fa);
            },
            onnot: Ur,
            get fixing() {
              return e(Ka);
            },
            ondeselect: Kn,
            ontriage: () => p(o, "triage"),
            get onsignout() {
              return e(tn);
            },
            get onpeople() {
              return e(nn);
            },
            get keeping() {
              return e(Ve);
            },
            onkeep: (gn) => Tt.keep(gn),
            onlookkeep: () => Tt.look(),
            onallow: () => Tt.allow()
          });
        });
      }
      _(z, de);
    };
    W(Nn, (z) => {
      e(fe) ? z(ir) : e(o) === "grid" && z(ps, 1);
    });
  }
  var ms = v(Nn, 2);
  {
    var ws = (z) => {
      Ho(z, {
        title: "Turn on automatic updates",
        yes: "Continue",
        no: "Not now",
        onyes: () => Tt.allow(),
        onno: () => Tt.notNow(),
        onaway: () => Tt.away(),
        children: (de, Pe) => {
          var it = Xy();
          _(de, it);
        },
        $$slots: { default: !0 }
      });
    };
    W(ms, (z) => {
      e($e) && z(ws);
    });
  }
  var Ea = v(ms, 2);
  {
    var x = (z) => {
      qy(z, {});
    };
    W(Ea, (z) => {
      a && z(x);
    });
  }
  var R = v(Ea, 2);
  let H;
  var Y = f(R);
  {
    var oe = (z) => {
      var de = a2(), Pe = f(de), it = v(Pe, 4);
      _t(it, 21, () => Cc, Ha, (En, Bn, Va) => {
        var xn = Vy();
        let ha;
        var Fa = f(xn), cr = f(Fa), Hn = v(Fa, 1, !0);
        I(() => {
          ha = Ge(xn, 1, "nav svelte-1n46o8q", null, ha, { on: Va === e(l) }), ve(xn, "aria-current", Va === e(l) ? "page" : void 0), N(cr, e(Bn).id), N(Hn, e(Bn).title);
        }), V("click", xn, () => p(l, Va, !0)), _(En, xn);
      });
      var Dt = v(it, 2);
      {
        var cn = (En) => {
          var Bn = Jy(), Va = f(Bn);
          I(() => N(Va, e(me).picker)), _(En, Bn);
        };
        W(Dt, (En) => {
          e(me).picker && En(cn);
        });
      }
      var tn = v(Dt, 2);
      {
        var nn = (En) => {
          var Bn = n2(), Va = Ke(Bn);
          {
            var xn = (Hn) => {
              var ra = e2(), sa = f(ra);
              {
                var Ba = (Za) => {
                  var Qa = Zy(), oa = Ke(Qa), $a = /* @__PURE__ */ U(() => dt.bind(null, !0)), Js = v(oa, 2), Zs = f(Js);
                  I(() => N(Zs, `in ${e(i) ?? ""}`)), V("click", oa, function(...Qs) {
                    e($a)?.apply(this, Qs);
                  }), _(Za, Qa);
                }, Ja = (Za) => {
                  var Qa = $y(), oa = Ke(Qa), $a = f(oa), Js = v(oa, 2);
                  {
                    var Zs = (Qs) => {
                      var xf = Qy();
                      _(Qs, xf);
                    };
                    W(Js, (Qs) => {
                      e(c)[0]?.scope === "whole inventory" && Qs(Zs);
                    });
                  }
                  I(() => N($a, e(me).relive)), V("click", oa, () => kt(!0)), _(Za, Qa);
                };
                W(sa, (Za) => {
                  e(me).drill && e(i) ? Za(Ba) : Za(Ja, -1);
                });
              }
              _(Hn, ra);
            };
            W(Va, (Hn) => {
              (e(me).drill && e(i) || e(me).relive) && Hn(xn);
            });
          }
          var ha = v(Va, 2);
          {
            var Fa = (Hn) => {
              var ra = t2();
              _(Hn, ra);
            };
            W(ha, (Hn) => {
              e(A) && Hn(Fa);
            });
          }
          var cr = v(ha, 2);
          {
            let Hn = /* @__PURE__ */ U(() => e(w)?.rules ?? []);
            my(cr, {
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
                return e(Hn);
              },
              get picked() {
                return e(u);
              },
              onpick: Be,
              oncheck: tt
            });
          }
          _(En, Bn);
        };
        W(tn, (En) => {
          e(Je) && En(nn);
        });
      }
      var ln = v(tn, 2);
      {
        var ea = (En) => {
          Cy(En, {
            get root() {
              return qs;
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
            onload: (Bn) => je(() => Wt.tree(Bn)),
            onpick: Be,
            onexclude: xt
          });
        };
        W(ln, (En) => {
          e(me).tree && En(ea);
        });
      }
      var gn = v(ln, 2);
      {
        let En = /* @__PURE__ */ U(() => e(w)?.rules ?? []), Bn = /* @__PURE__ */ U(() => e(w)?.unmatched ?? null);
        N_(gn, {
          get rules() {
            return e(En);
          },
          get unmatched() {
            return e(Bn);
          },
          get busy() {
            return e(E);
          },
          ondelete: Gt,
          onmove: Se
        });
      }
      var Xa = v(gn, 2);
      E_(Xa, { oncomplete: Ee }), V("click", Pe, () => p(o, "grid")), _(z, de);
    };
    W(Y, (z) => {
      e(o) === "triage" && z(oe);
    });
  }
  var _e = v(Y, 2), Me = f(_e);
  {
    var Xe = (z) => {
      var de = c2(), Pe = Ke(de), it = f(Pe), Dt = v(Pe, 2), cn = f(Dt), tn = v(Dt, 2);
      m1(tn, {
        get counts() {
          return e(w);
        },
        get files() {
          return e(b);
        },
        get filesAt() {
          return e(m);
        },
        get stale() {
          return e(y);
        },
        get busy() {
          return e(S);
        },
        onfiles: ht
      });
      var nn = v(tn, 2);
      {
        var ln = (xn) => {
          g_(xn, {});
        };
        W(nn, (xn) => {
          e(me).name === "dimensions" && xn(ln);
        });
      }
      var ea = v(nn, 2);
      {
        var gn = (xn) => {
          var ha = r2(), Fa = f(ha), cr = f(Fa), Hn = v(Fa, 2), ra = f(Hn);
          {
            var sa = (oa) => {
              var $a = fn("Already excluded.");
              _(oa, $a);
            }, Ba = (oa) => {
              var $a = fn();
              I(
                (Js, Zs) => N($a, `Saves ${Js ?? ""} exclude ${e(nt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${Zs ?? ""}`),
                [
                  () => ft(e(nt).length),
                  () => e(nt).length < e(g).size ? ` ${ft(e(g).size - e(nt).length)} already excluded.` : ""
                ]
              ), _(oa, $a);
            };
            W(ra, (oa) => {
              e(nt).length ? oa(Ba, -1) : oa(sa);
            });
          }
          var Ja = v(Hn, 2), Za = f(Ja), Qa = v(Ja, 2);
          I(
            (oa, $a) => {
              N(cr, `${oa ?? ""} ticked`), Ja.disabled = e(E) || !e(nt).length, N(Za, $a), Qa.disabled = e(E);
            },
            [
              () => ft(e(g).size),
              () => e(E) ? "Saving…" : `Exclude ${ft(e(nt).length)}`
            ]
          ), V("click", Ja, vt), V("click", Qa, pt), _(xn, ha);
        };
        W(ea, (xn) => {
          e(g).size && xn(gn);
        });
      }
      var Xa = v(ea, 2);
      {
        let xn = /* @__PURE__ */ U(() => e(k) === e(d) ? e(w) : null);
        P_(Xa, {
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
          onconfirm: Le,
          onclear: dt
        });
      }
      var En = v(Xa, 2);
      {
        var Bn = (xn) => {
          var ha = s2(), Fa = f(ha), cr = f(Fa);
          {
            var Hn = (sa) => {
              var Ba = fn("No kept files match.");
              _(sa, Ba);
            }, ra = (sa) => {
              var Ba = fn();
              I((Ja) => N(Ba, `${Ja ?? ""} files${e(C).loading ? " · loading…" : ""}`), [() => ft(e(C).total ?? e(C).count)]), _(sa, Ba);
            };
            W(cr, (sa) => {
              e(C).exhausted && !e(C).count ? sa(Hn) : sa(ra, -1);
            });
          }
          _(xn, ha);
        }, Va = (xn) => {
          var ha = i2(), Fa = f(ha);
          {
            var cr = (ra) => {
              var sa = o2();
              _(ra, sa);
            }, Hn = (ra) => {
              var sa = l2(), Ba = Ke(sa), Ja = f(Ba), Za = v(Ba, 2), Qa = f(Za);
              I(() => {
                N(Ja, `${e(me).prompt ?? ""} on the left`), N(Qa, `Its files appear here${e(me).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), _(ra, sa);
            };
            W(Fa, (ra) => {
              e(me).sheet === !1 ? ra(cr) : ra(Hn, -1);
            });
          }
          _(xn, ha);
        };
        W(En, (xn) => {
          e(De) ? xn(Bn) : xn(Va, -1);
        });
      }
      I(() => {
        N(it, e(me).title), N(cn, e(me).blurb);
      }), _(z, de);
    };
    W(Me, (z) => {
      e(o) === "triage" && z(Xe);
    });
  }
  var rt = v(Me, 2);
  {
    var at = (z) => {
      var de = na(), Pe = Ke(de);
      po(Pe, () => e(o), (it) => {
        {
          let Dt = /* @__PURE__ */ U(() => e(o) === "grid" ? e(he) : ""), cn = /* @__PURE__ */ U(() => e(o) === "grid" ? null : e(w)?.page_paths ?? null), tn = /* @__PURE__ */ U(() => e(o) === "triage"), nn = /* @__PURE__ */ U(() => e(o) === "grid" && e(He)), ln = /* @__PURE__ */ U(() => e(o) === "grid" ? e(bt) : "plain"), ea = /* @__PURE__ */ U(() => e(o) === "grid" ? e(ge) : void 0), gn = /* @__PURE__ */ U(() => !e(ee)), Xa = /* @__PURE__ */ U(() => e(o) === "grid" && e(F) ? e(q) : null), En = /* @__PURE__ */ U(() => e(o) === "grid" ? Ma : null);
          Yn(
            bu(it, {
              get key() {
                return e(Re);
              },
              get grouped() {
                return e(Dt);
              },
              fetchPage: kn,
              get total() {
                return e(cn);
              },
              get triage() {
                return e(tn);
              },
              get excludedDirs() {
                return e(wt);
              },
              get selecting() {
                return e(nn);
              },
              get selectedKeys() {
                return e(Ie);
              },
              get look() {
                return e(ln);
              },
              get tall() {
                return e(ea);
              },
              get active() {
                return e(gn);
              },
              get dated() {
                return e(Xa);
              },
              get dates() {
                return e($);
              },
              onDay: ua,
              get onMenu() {
                return e(En);
              },
              onActivate: bn,
              onOverride: Ne,
              onExcludeFolder: Ot,
              onSweepStart: xa,
              onSweepMove: un,
              onSweepEnd: sn,
              onState: (Bn) => p(C, { ...e(C), ...Ce(Bn) }, !0)
            }),
            (Bn) => p(K, Bn, !0),
            () => e(K)
          );
        }
      }), _(z, de);
    };
    W(rt, (z) => {
      (e(De) || e(o) === "grid") && z(at);
    });
  }
  var Lt = v(rt, 2);
  {
    var on = (z) => {
      var de = h2(), Pe = f(de);
      {
        var it = (nn) => {
          var ln = u2(), ea = v(Ke(ln), 2);
          V("click", ea, dn), _(nn, ln);
        }, Dt = (nn) => {
          var ln = d2(), ea = v(Ke(ln), 2);
          V("click", ea, () => p(L, {}, !0)), _(nn, ln);
        }, cn = /* @__PURE__ */ U(() => Object.values(e(L)).some((nn) => nn.length)), tn = (nn) => {
          var ln = v2(), ea = v(Ke(ln), 2);
          {
            var gn = (Xa) => {
              var En = f2();
              V("click", En, () => location.assign("/add")), _(Xa, En);
            };
            W(ea, (Xa) => {
              pn || Xa(gn);
            });
          }
          _(nn, ln);
        };
        W(Pe, (nn) => {
          e(ee) ? nn(it) : e(cn) ? nn(Dt, 1) : nn(tn, -1);
        });
      }
      _(z, de);
    };
    W(Lt, (z) => {
      e(o) === "grid" && e(ue).total === 0 && !e(ue).loading && z(on);
    });
  }
  var wa = v(Lt, 2);
  {
    var Ta = (z) => {
      {
        let de = /* @__PURE__ */ U(() => JSON.stringify(e(We)));
        Yn(
          bu(z, {
            get key() {
              return e(de);
            },
            get grouped() {
              return e(he);
            },
            fetchPage: Yr,
            get look() {
              return e(bt);
            },
            get tall() {
              return e(ge);
            },
            onMenu: Ma,
            onActivate: bn,
            onState: (Pe) => p(be, { ...e(be), ...Ce(Pe) }, !0)
          }),
          (Pe) => p(X, Pe, !0),
          () => e(X)
        );
      }
    };
    W(wa, (z) => {
      e(ee) && z(Ta);
    });
  }
  var en = v(R, 2);
  {
    var Vn = (z) => {
      {
        let de = /* @__PURE__ */ U(() => pn ? null : e(G).name), Pe = /* @__PURE__ */ U(() => e(ee) ? null : (cn) => Ct({ photo: cn }, e(G).at)), it = /* @__PURE__ */ U(() => pn ? null : Da), Dt = /* @__PURE__ */ U(() => as ? Er : null);
        u_(z, {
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
            return e(Ka);
          },
          onfix: Xs,
          caption: re,
          get onsameday() {
            return e(Pe);
          },
          get back() {
            return e(sr);
          },
          get forward() {
            return e(Gn);
          },
          onstep: Fr,
          get onreveal() {
            return e(it);
          },
          get ontakeout() {
            return e(Dt);
          },
          get seeingOut() {
            return e(or);
          },
          onclose: Br
        });
      }
    };
    W(en, (z) => {
      e(G) && z(Vn);
    });
  }
  var Vs = v(en, 2);
  {
    var To = (z) => {
      {
        let de = /* @__PURE__ */ U(() => Ga(e(pe)));
        Fi(z, {
          get x() {
            return e(pe).x;
          },
          get y() {
            return e(pe).y;
          },
          get items() {
            return e(de);
          },
          onclose: $n
        });
      }
    };
    W(Vs, (z) => {
      e(pe) && z(To);
    });
  }
  var Zi = v(Vs, 2);
  let Qi;
  var $i = f(Zi);
  {
    var _f = (z) => {
      {
        let de = /* @__PURE__ */ U(() => e(T)?.text), Pe = /* @__PURE__ */ U(() => e(T)?.retries.size ? { label: "Try again", run: ne } : null);
        ku(z, {
          error: !0,
          get text() {
            return e(de);
          },
          get action() {
            return e(Pe);
          },
          onclose: () => p(T, null)
        });
      }
    };
    W($i, (z) => {
      e(T) && z(_f);
    });
  }
  var bf = v($i, 2);
  {
    var yf = (z) => {
      var de = na(), Pe = Ke(de);
      po(Pe, () => e(j), (it) => {
        {
          let Dt = /* @__PURE__ */ U(() => e(j)?.text), cn = /* @__PURE__ */ U(() => e(j)?.undo ? { label: "Undo", run: e(j).undo } : null);
          ku(it, {
            get text() {
              return e(Dt);
            },
            get action() {
              return e(cn);
            },
            onclose: () => p(j, null)
          });
        }
      }), _(z, de);
    };
    W(bf, (z) => {
      e(j) && z(yf);
    });
  }
  I(() => {
    H = Ge(R, 1, "shell", null, H, { bare: e(o) === "grid" }), Qi = Ge(Zi, 1, "status", null, Qi, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(G) || e(He) && !e(ee))
    });
  }), _(n, Sn), Ft();
}
Ht(["click"]);
const Io = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function Su(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function m2(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function Mu({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function w2(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const _2 = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, Eu = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var b2 = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), y2 = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), x2 = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), k2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), S2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), M2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), E2 = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), T2 = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), A2 = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), R2 = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), P2 = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), z2 = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), O2 = /* @__PURE__ */ M("<button><!> <!></button>"), C2 = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), L2 = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), N2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), I2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), D2 = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), j2 = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), F2 = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function B2(n, t) {
  jt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ J((() => {
    const he = new URLSearchParams(location.search).get("list");
    return Io.find((xe) => xe.list === he) ?? Io[0];
  })()), o = /* @__PURE__ */ J([]), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), c = /* @__PURE__ */ J(!1), u = /* @__PURE__ */ J(""), d = null, g = /* @__PURE__ */ J(null), h = 0, w = /* @__PURE__ */ J(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, b = /* @__PURE__ */ J(!1), m = /* @__PURE__ */ J(!1), y = /* @__PURE__ */ J([]), S = /* @__PURE__ */ J(""), E = /* @__PURE__ */ J(
    null
    // `{x, y, s}`
  );
  const A = /* @__PURE__ */ U(() => e(m) || e(s).list === "rules");
  async function C(he = !1) {
    if (he && (e(c) || !e(l))) return;
    const xe = he ? h : ++h;
    p(c, !0), p(u, "");
    try {
      const Re = await Wt.out({ list: e(s).list, ...he ? e(l) : {} });
      if (xe !== h) return;
      p(o, he ? [...e(o), ...Re.photos] : Re.photos), p(l, Re.next), Re.counts && p(i, Re.counts);
    } catch (Re) {
      xe === h && p(u, Re.message, !0);
    } finally {
      xe === h && p(c, !1);
    }
  }
  function T(he) {
    history.replaceState(null, "", he === Io[0] ? "/out" : `/out?list=${he.list}`), p(s, he), p(o, []), p(l, null), d = null, p(y, []), L(), scrollTo(0, 0), C();
  }
  async function P(he, xe) {
    L();
    const Re = he.shiftKey ? d : null;
    if (e(A)) {
      p(y, m2(e(y), Su(e(o), xe, Re))), d = xe;
      return;
    }
    const qe = Re === null ? !e(o)[xe].hidden : e(o)[Re].hidden, nt = Su(e(o), xe, Re);
    d = xe;
    try {
      const wt = await Wt.hide(nt, qe);
      p(o, w2(e(o), wt.photos, wt.hidden)), p(i, { ...e(i), marked: wt.marked }), p(u, "");
    } catch (wt) {
      p(u, wt.message, !0);
    }
  }
  async function j(he) {
    try {
      await navigator.clipboard.writeText(he.join(`
`)), p(S, he.length === 1 ? "ID copied" : `${ft(he.length)} IDs copied`, !0), setTimeout(() => p(S, ""), 2e3);
    } catch (xe) {
      p(u, xe.message, !0);
    }
  }
  function D(he) {
    p(m, he, !0), p(y, []), d = null;
  }
  function O() {
    p(b, !1), L();
  }
  function B(he, xe) {
    if (he.pointerType !== "mouse" || xe.hidden && !e(b) || !xe.th) return;
    const Re = he.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const qe = Re.right + 540 < document.documentElement.clientWidth;
        p(w, {
          src: Mu(xe, { large: !0, show: e(b) }),
          x: qe ? Re.right + 10 : Math.max(10, Re.left - 530),
          y: Math.max(10, Math.min(Re.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function L() {
    clearTimeout(k), p(w, null);
  }
  _n(() => (document.title = "Triaged out", C(), L)), zt(() => {
    if (e(o), !e(g) || !e(l)) return;
    const he = new IntersectionObserver(([xe]) => xe.isIntersecting && C(!0), { rootMargin: "1200px" });
    return he.observe(e(g)), () => he.disconnect();
  });
  var q = F2();
  Nt("scroll", wn, L), Nt("blur", wn, O), Nt("visibilitychange", td, () => document.hidden && O());
  var F = Ke(q);
  Mo(F, { title: "Triaged out" });
  var te = v(F, 2), le = f(te), $ = f(le);
  _t($, 17, () => Io, (he) => he.list, (he, xe) => {
    var Re = y2(), qe = f(Re), nt = v(qe);
    {
      var wt = (Et) => {
        var ie = b2(), ne = f(ie);
        I((Ae) => N(ne, Ae), [() => ft(e(i)[e(xe).list])]), _(Et, ie);
      };
      W(nt, (Et) => {
        e(i) && Et(wt);
      });
    }
    I(() => {
      ve(Re, "aria-pressed", e(xe) === e(s)), N(qe, e(xe).title);
    }), V("click", Re, () => T(e(xe))), _(he, Re);
  });
  var se = v($, 2), ge = f(se);
  {
    var G = (he) => {
      var xe = x2();
      I(() => ve(xe, "aria-pressed", e(m))), V("click", xe, () => D(!e(m))), _(he, xe);
    };
    W(ge, (he) => {
      e(s).list !== "rules" && he(G);
    });
  }
  var K = v(ge, 2), ee = f(K), X = v(le, 2), be = f(X), ye = v(be);
  {
    var ue = (he) => {
      var xe = fn();
      I((Re) => N(xe, `Another ${Re ?? ""} have no preview to show.`), [() => ft(e(i).no_preview)]), _(he, xe);
    };
    W(ye, (he) => {
      e(s).list === "rules" && e(i)?.no_preview && he(ue);
    });
  }
  var fe = v(X, 2);
  {
    var pe = (he) => {
      var xe = k2();
      _(he, xe);
    }, He = (he) => {
      var xe = S2();
      _(he, xe);
    };
    W(fe, (he) => {
      e(A) ? he(pe) : e(s).list === "picked" && he(He, 1);
    });
  }
  var Z = v(fe, 2);
  {
    var we = (he) => {
      var xe = M2();
      _(he, xe);
    };
    W(Z, (he) => {
      e(b) && he(we);
    });
  }
  var ce = v(Z, 2);
  {
    var me = (he) => {
      var xe = E2(), Re = f(xe);
      I(() => N(Re, `That did not work: ${e(u) ?? ""}`)), _(he, xe);
    };
    W(ce, (he) => {
      e(u) && he(me);
    });
  }
  var Je = v(ce, 2);
  _t(Je, 23, () => e(o), (he) => he.s, (he, xe, Re) => {
    var qe = O2();
    let nt, wt;
    var Et = f(qe);
    {
      var ie = (Fe) => {
        var Ce = T2(), ut = v(f(Ce), 2);
        {
          var ht = (kt) => {
            var gt = fn("Hidden from Claude");
            _(kt, gt);
          };
          W(ut, (kt) => {
            e(s).list !== "rules" && kt(ht);
          });
        }
        _(Fe, Ce);
      }, ne = (Fe) => {
        var Ce = R2(), ut = Ke(Ce), ht = v(ut, 2);
        {
          var kt = (gt) => {
            var Q = A2();
            _(gt, Q);
          };
          W(ht, (gt) => {
            e(xe).hidden && e(s).list !== "rules" && gt(kt);
          });
        }
        I((gt) => ve(ut, "src", gt), [() => Mu(e(xe), { show: e(b) })]), _(Fe, Ce);
      }, Ae = (Fe) => {
        var Ce = P2(), ut = f(Ce);
        I(() => N(ut, e(xe).name ?? "No preview")), _(Fe, Ce);
      };
      W(Et, (Fe) => {
        e(xe).hidden && !e(b) ? Fe(ie) : e(xe).th ? Fe(ne, 1) : Fe(Ae, -1);
      });
    }
    var je = v(Et, 2);
    {
      var ct = (Fe) => {
        var Ce = z2(), ut = f(Ce);
        I((ht) => N(ut, ht), [() => Eu(e(xe))]), _(Fe, Ce);
      }, yt = /* @__PURE__ */ U(() => Eu(e(xe)));
      W(je, (Fe) => {
        e(yt) && Fe(ct);
      });
    }
    I(
      (Fe, Ce, ut) => {
        nt = Ge(qe, 1, "photo svelte-g686va", null, nt, Fe), ve(qe, "aria-pressed", Ce), ve(qe, "aria-label", `${e(xe).name ?? "Unnamed" ?? ""}${e(xe).hidden ? ", hidden from Claude" : ""}`), ve(qe, "title", e(xe).name), wt = Xt(qe, "", wt, ut);
      },
      [
        () => ({
          hidden: e(xe).hidden,
          selected: e(y).includes(e(xe).s)
        }),
        () => e(A) ? e(y).includes(e(xe).s) : e(xe).hidden,
        () => ({
          "--shape": _2(e(xe)),
          "background-image": e(xe).hidden && !e(b) && e(xe).th ? `url(${Bi(e(xe).th)})` : null
        })
      ]
    ), V("click", qe, (Fe) => P(Fe, e(Re))), Nt("pointerenter", qe, (Fe) => B(Fe, e(xe))), Nt("pointerleave", qe, L), V("contextmenu", qe, (Fe) => {
      Fe.preventDefault(), L(), p(E, { x: Fe.clientX, y: Fe.clientY, s: e(xe).s });
    }), _(he, qe);
  });
  var et = v(Je, 2);
  {
    var De = (he) => {
      var xe = C2();
      _(he, xe);
    }, Oe = (he) => {
      var xe = L2(), Re = f(xe);
      I(() => N(Re, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), _(he, xe);
    };
    W(et, (he) => {
      e(c) ? he(De) : !e(o).length && !e(u) && he(Oe, 1);
    });
  }
  var Ze = v(et, 2);
  Yn(Ze, (he) => p(g, he), () => e(g));
  var Te = v(te, 2);
  {
    var We = (he) => {
      var xe = na(), Re = Ke(xe);
      po(Re, () => e(E), (qe) => {
        {
          let nt = /* @__PURE__ */ U(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((wt) => () => j([wt]))(e(E).s)
            }
          ]);
          Fi(qe, {
            get x() {
              return e(E).x;
            },
            get y() {
              return e(E).y;
            },
            get items() {
              return e(nt);
            },
            onclose: () => p(E, null)
          });
        }
      }), _(he, xe);
    };
    W(Te, (he) => {
      e(E) && he(We);
    });
  }
  var st = v(Te, 2);
  {
    var bt = (he) => {
      var xe = D2(), Re = f(xe);
      {
        var qe = (wt) => {
          var Et = N2(), ie = f(Et);
          I(() => N(ie, e(S))), _(wt, Et);
        }, nt = (wt) => {
          var Et = I2(), ie = Ke(Et), ne = f(ie), Ae = v(ie, 2), je = f(Ae), ct = v(Ae, 2);
          I(
            (yt) => {
              N(ne, `${yt ?? ""} selected`), N(je, `Copy ${e(y).length === 1 ? "ID" : "IDs"}`);
            },
            [() => ft(e(y).length)]
          ), V("click", Ae, () => j(e(y))), V("click", ct, () => p(y, [])), _(wt, Et);
        };
        W(Re, (wt) => {
          e(S) ? wt(qe) : wt(nt, -1);
        });
      }
      _(he, xe);
    };
    W(st, (he) => {
      (e(y).length || e(S)) && he(bt);
    });
  }
  var Ie = v(st, 2);
  {
    var Qe = (he) => {
      var xe = j2();
      let Re;
      I(() => {
        ve(xe, "src", e(w).src), Re = Xt(xe, "", Re, {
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
    ve(K, "aria-pressed", e(b)), N(ee, e(b) ? "Blur hidden photos" : "Show hidden photos"), N(be, `${e(s).about ?? ""} `);
  }), V("click", K, () => e(b) ? O() : p(b, !0)), _(n, q), Ft();
}
Ht(["click", "contextmenu"]);
var H2 = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), q2 = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), U2 = /* @__PURE__ */ M("<div></div> <!>", 1);
function wi(n, t) {
  jt(t, !0);
  let a = ae(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = ae(t, "onpress", 3, () => {
  }), s = ae(t, "word", 3, "marked"), o = ae(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ J(
    null
    // `{s, x, y}`
  ), c = 0;
  function u(m, y) {
    if (m.pointerType !== "mouse") return;
    const S = m.currentTarget.getBoundingClientRect();
    clearTimeout(c), c = setTimeout(
      () => {
        const E = S.right + 340 < document.documentElement.clientWidth;
        p(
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
    clearTimeout(c), p(i, null);
  }
  zt(() => () => clearTimeout(c));
  var g = U2();
  Nt("scroll", wn, d);
  var h = Ke(g);
  let w;
  _t(h, 23, () => t.faces, (m) => m.id, (m, y, S) => {
    var E = H2();
    let A;
    var C = f(E);
    I(
      (T, P, j) => {
        ve(E, "aria-pressed", T), ve(E, "aria-label", `Face ${e(S) + 1}${P ?? ""}`), A = Ge(E, 1, "svelte-1v0n1ex", null, A, j), ve(C, "src", `/f/${e(y).id ?? ""}`);
      },
      [
        () => a().has(e(y).id),
        () => a().has(e(y).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(y).id) })
      ]
    ), V("click", E, () => r()(e(y))), Nt("pointerenter", E, (T) => u(T, e(y))), Nt("pointerleave", E, d), _(m, E);
  });
  var k = v(h, 2);
  {
    var b = (m) => {
      var y = q2();
      let S;
      I(
        (E) => {
          ve(y, "src", E), S = Xt(y, "", S, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => Ts(e(i).s)]
      ), _(m, y);
    };
    W(k, (m) => {
      e(i) && m(b);
    });
  }
  I(() => w = Ge(h, 1, "faces svelte-1v0n1ex", null, w, { good: o() })), _(n, g), Ft();
}
Ht(["click"]);
var W2 = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), Y2 = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), K2 = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function Tu(n, t) {
  jt(t, !0);
  let a = ae(t, "busy", 3, !1), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ J(qt(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      p(s, null), p(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      p(s, (await Wt.faces({ grp: t.group.grp })).faces, !0);
    } catch (T) {
      t.onfail(T);
    }
  }
  function i(T) {
    T.preventDefault(), tr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(ig(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = K2(), u = f(c);
  _t(u, 20, () => t.group.faces.slice(0, 8), (T) => T, (T, P) => {
    var j = W2();
    I(() => ve(j, "src", `/f/${P ?? ""}`)), _(T, j);
  });
  var d = v(u, 2), g = f(d), h = v(g, 2), w = v(d, 2), k = f(w), b = f(k), m = v(k, 2), y = f(m), S = v(m, 2), E = f(S), A = v(w, 2);
  {
    var C = (T) => {
      var P = Y2(), j = f(P), D = f(j), O = v(j, 2);
      wi(O, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (B) => p(o, si(e(o), B.id), !0)
      }), I((B) => N(D, B), [
        () => e(o).size ? `${ft(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), _(T, P);
    };
    W(A, (T) => {
      e(s) && T(C);
    });
  }
  I(
    (T, P) => {
      ve(g, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ve(g, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = T, N(b, `${P ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ve(m, "aria-expanded", e(s) !== null), N(y, e(s) ? "Hide them" : "See them all"), S.disabled = a(), N(E, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !tr(e(r)),
      () => ft(t.group.photos)
    ]
  ), Nt("submit", d, i), ds(g, () => e(r), (T) => p(r, T)), V("click", m, l), V("click", S, () => t.onanswer({ action: "nobody", grp: t.group.grp })), _(n, c), Ft();
}
Ht(["click"]);
var G2 = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), X2 = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), V2 = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), J2 = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), Au = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), Z2 = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), Ru = /* @__PURE__ */ M("<button> </button>"), Q2 = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), $2 = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), ex = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), tx = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function nx(n, t) {
  jt(t, !0);
  let a = ae(t, "busy", 3, !1), r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(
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
    return Wt.faces({ person: F }).then(
      (le) => {
        te && (p(r, le.faces), p(s, le.wrong), p(o, Ec(e(o), e(r)), !0), p(l, Ec(e(l), e(s)), !0));
      },
      (le) => te && t.onfail(le)
    ), () => te = !1;
  });
  const d = /* @__PURE__ */ U(() => ug(e(r) ?? [])), g = (F) => p(o, si(e(o), F.id), !0);
  async function h(F) {
    await t.onanswer(F) && (p(o, /* @__PURE__ */ new Set(), !0), p(i, ""));
  }
  async function w(F) {
    F.preventDefault();
    const te = tr(e(c));
    if (!te || te === t.person.name) return p(u, !1);
    const le = t.people.find(($) => $.id !== t.person.id && $.name.toLowerCase() === te.toLowerCase());
    le && !confirm(`${le.name} is already here. Make ${t.person.name} and ${le.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: te }) && p(u, !1);
  }
  function k() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = (F) => t.onanswer({ action: "yes", person: t.person.id, faces: F });
  var m = tx(), y = Ke(m), S = f(y);
  {
    var E = (F) => {
      var te = G2(), le = f(te);
      fl(le, !0);
      var $ = v(le, 2), se = v($, 2);
      I(() => $.disabled = a()), Nt("submit", te, w), ds(le, () => e(c), (ge) => p(c, ge)), V("click", se, () => p(u, !1)), _(F, te);
    }, A = (F) => {
      var te = X2(), le = Ke(te), $ = f(le), se = v(le, 2), ge = f(se), G = v(se, 2), K = v(G, 2);
      I(
        (ee) => {
          N($, t.person.name), N(ge, `See ${ee ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), K.disabled = a();
        },
        [() => ft(t.person.photos)]
      ), V("click", se, () => location.assign(`/?person=${t.person.id}`)), V("click", G, () => (p(c, t.person.name, !0), p(u, !0))), V("click", K, k), _(F, te);
    };
    W(S, (F) => {
      e(u) ? F(E) : F(A, -1);
    });
  }
  var C = v(y, 2);
  {
    var T = (F) => {
      var te = V2();
      _(F, te);
    }, P = (F) => {
      var te = J2(), le = f(te);
      I(() => N(le, `No faces are ${t.person.name ?? ""}’s any more.`)), _(F, te);
    }, j = (F) => {
      var te = Z2(), le = Ke(te), $ = f(le);
      _t($, 17, () => e(d), (ee) => ee.level, (ee, X) => {
        var be = Au(), ye = f(be), ue = v(ye), fe = f(ue);
        I(
          (pe) => {
            N(ye, `${e(X).title ?? ""} `), N(fe, pe);
          },
          [() => ft(e(X).faces.length)]
        ), V("click", be, () => document.getElementById(e(X).level)?.scrollIntoView({ behavior: "smooth" })), _(ee, be);
      });
      var se = v($, 2);
      {
        var ge = (ee) => {
          var X = Au(), be = f(X), ye = v(be), ue = f(ye);
          I(
            (fe) => {
              N(be, `Not ${t.person.name ?? ""} `), N(ue, fe);
            },
            [() => ft(e(s).length)]
          ), V("click", X, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), _(ee, X);
        };
        W(se, (ee) => {
          e(s).length && ee(ge);
        });
      }
      var G = v(le, 2), K = f(G);
      I(() => N(K, `Press the ones that are not ${t.person.name ?? ""}.`)), _(F, te);
    };
    W(C, (F) => {
      e(r) === null ? F(T) : e(d).length ? F(j, -1) : F(P, 1);
    });
  }
  var D = v(C, 2);
  _t(D, 17, () => e(d), (F) => F.level, (F, te) => {
    const le = /* @__PURE__ */ U(() => e(te).faces.filter((ue) => !e(o).has(ue.id)).map((ue) => ue.id));
    var $ = Q2(), se = f($), ge = f(se), G = f(ge), K = v(ge, 2);
    {
      var ee = (ue) => {
        var fe = Ru(), pe = f(fe);
        I(() => {
          fe.disabled = a() || !e(le).length, N(pe, e(le).length < e(te).faces.length ? "The unmarked ones are right" : "These are all right");
        }), V("click", fe, () => b(e(le))), _(ue, fe);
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
      ve($, "id", e(te).level), N(G, e(te).title), N(be, e(te).about);
    }), _(F, $);
  });
  var O = v(D, 2);
  {
    var B = (F) => {
      var te = $2(), le = f(te), $ = f(le), se = f($), ge = v($, 2);
      {
        var G = (be) => {
          var ye = Ru(), ue = f(ye);
          I(
            (fe) => {
              ye.disabled = a(), N(ue, `${fe ?? ""} ${t.person.name ?? ""}`);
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
      var K = v(le, 2), ee = f(K), X = v(K, 2);
      wi(X, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (be) => p(l, si(e(l), be.id), !0)
      }), I(() => {
        N(se, `Not ${t.person.name ?? ""}`), N(ee, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), _(F, te);
    };
    W(O, (F) => {
      e(s).length && F(B);
    });
  }
  var L = v(O, 2);
  {
    var q = (F) => {
      var te = ex(), le = f(te), $ = f(le), se = v(le, 2), ge = f(se), G = v(se, 2), K = v(G, 2), ee = v(K, 2);
      I(
        (X, be) => {
          N($, X), se.disabled = a(), N(ge, `Not ${t.person.name ?? ""}`), K.disabled = be;
        },
        [
          () => ft(e(o).size),
          () => a() || !tr(e(i))
        ]
      ), Nt("submit", te, (X) => {
        X.preventDefault(), tr(e(i)) && h({
          action: "name",
          name: tr(e(i)),
          faces: [...e(o)]
        });
      }), V("click", se, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), ds(G, () => e(i), (X) => p(i, X)), V("click", ee, () => p(o, /* @__PURE__ */ new Set(), !0)), _(F, te);
    };
    W(L, (F) => {
      e(o).size && F(q);
    });
  }
  _(n, m), Ft();
}
Ht(["click"]);
var ax = /* @__PURE__ */ M("<option></option>"), rx = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), sx = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), ox = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), lx = /* @__PURE__ */ M('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), ix = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), cx = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), ux = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), dx = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), fx = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), vx = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), hx = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), gx = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), px = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), mx = /* @__PURE__ */ M("<button>Show more</button>"), wx = /* @__PURE__ */ M("<button> </button>"), _x = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), bx = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function yx(n, t) {
  jt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(""), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(qt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ J(qt(Mc)), u = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(!1);
  const g = /* @__PURE__ */ U(() => e(r)?.people.find(($) => $.id === e(i)) ?? null), h = /* @__PURE__ */ U(() => lg(e(r)?.groups ?? [])), w = /* @__PURE__ */ U(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), k = ($) => p(s, $.message, !0);
  let b = 0;
  async function m() {
    clearTimeout(b);
    try {
      p(r, await Wt.people()), Mi(l);
    } catch ($) {
      k($);
    }
    e(r)?.matching && (b = setTimeout(m, 1200));
  }
  async function y($) {
    if (e(o)) return !1;
    p(o, !0), p(s, "");
    try {
      const { person: se } = await Wt.name($);
      return await m(), $.action === "rename" && S(se, !0), !0;
    } catch (se) {
      return k(se), !1;
    } finally {
      p(o, !1);
    }
  }
  function S($, se = !1) {
    const ge = $ ? `/people?who=${$}` : "/people";
    se ? history.replaceState(null, "", ge) : history.pushState(null, "", ge), p(i, $, !0), scrollTo(0, 0);
  }
  _n(() => {
    m();
    const $ = ({ data: se }) => se.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", $), () => {
      clearTimeout(b), navigator.serviceWorker?.removeEventListener("message", $);
    };
  }), zt(() => {
    document.title = e(g) ? `${e(g).name} · People` : "People";
  });
  var E = bx();
  Nt("popstate", wn, () => p(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var A = Ke(E);
  Mo(A, { title: "People" });
  var C = v(A, 2);
  _t(C, 21, () => e(r)?.people ?? [], ($) => $.id, ($, se) => {
    var ge = ax(), G = {};
    I(() => {
      G !== (G = e(se).name) && (ge.value = (ge.__value = e(se).name) ?? "");
    }), _($, ge);
  });
  var T = v(C, 2), P = f(T);
  {
    var j = ($) => {
      var se = rx(), ge = f(se);
      I(() => N(ge, `That did not work: ${e(s) ?? ""}`)), _($, se);
    };
    W(P, ($) => {
      e(s) && $(j);
    });
  }
  var D = v(P, 2);
  {
    var O = ($) => {
      var se = sx();
      _($, se);
    };
    W(D, ($) => {
      e(r)?.failed && $(O);
    });
  }
  var B = v(D, 2);
  {
    var L = ($) => {
      var se = na(), ge = Ke(se);
      {
        var G = (K) => {
          var ee = ox();
          _(K, ee);
        };
        W(ge, (K) => {
          e(s) || K(G);
        });
      }
      _($, se);
    }, q = ($) => {
      var se = lx();
      _($, se);
    }, F = ($) => {
      var se = ix();
      _($, se);
    }, te = ($) => {
      var se = cx(), ge = Ke(se), G = v(ge, 2);
      po(G, () => e(g).id, (K) => {
        nx(K, {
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
    }, le = ($) => {
      var se = _x(), ge = Ke(se);
      {
        var G = (Te) => {
          var We = hx();
          _t(We, 21, () => e(r).people, (st) => st.id, (st, bt) => {
            var Ie = vx(), Qe = f(Ie);
            {
              var he = (ne) => {
                var Ae = ux();
                I(() => ve(Ae, "src", `/f/${e(bt).face ?? ""}`)), _(ne, Ae);
              }, xe = (ne) => {
                var Ae = dx();
                _(ne, Ae);
              };
              W(Qe, (ne) => {
                e(bt).face ? ne(he) : ne(xe, -1);
              });
            }
            var Re = v(Qe, 2), qe = f(Re), nt = v(Re, 2), wt = f(nt), Et = v(nt, 2);
            {
              var ie = (ne) => {
                var Ae = fx(), je = f(Ae);
                I((ct) => N(je, `${ct ?? ""} to check`), [() => ft(e(bt).unsure)]), _(ne, Ae);
              };
              W(Et, (ne) => {
                e(bt).unsure && ne(ie);
              });
            }
            I(
              (ne) => {
                N(qe, e(bt).name), N(wt, `${ne ?? ""} ${e(bt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => ft(e(bt).photos)]
            ), V("click", Ie, () => S(e(bt).id)), _(st, Ie);
          }), _(Te, We);
        };
        W(ge, (Te) => {
          e(r).people.length && Te(G);
        });
      }
      var K = v(ge, 2);
      {
        var ee = (Te) => {
          var We = px(), st = v(f(We), 4);
          _t(st, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (Qe) => Qe.grp, (Qe, he) => {
            Tu(Qe, {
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
          var bt = v(st, 2);
          {
            var Ie = (Qe) => {
              var he = gx(), xe = f(he), Re = f(xe);
              I((qe) => N(Re, `Show all ${qe ?? ""}`), [() => ft(e(h).pets.length)]), V("click", xe, () => p(d, !0)), _(Qe, he);
            };
            W(bt, (Qe) => {
              e(h).pets.length > a && !e(d) && Qe(Ie);
            });
          }
          _(Te, We);
        };
        W(K, (Te) => {
          e(h).pets.length && Te(ee);
        });
      }
      var X = v(K, 2), be = f(X), ye = f(be), ue = v(be, 2), fe = f(ue);
      {
        var pe = (Te) => {
          var We = fn("Finding more photos of the people you named…");
          _(Te, We);
        }, He = (Te) => {
          var We = fn();
          I((st) => N(We, `${st ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => ft(e(h).likely.length)]), _(Te, We);
        }, Z = (Te) => {
          var We = fn("Everybody you seem to know has a name.");
          _(Te, We);
        };
        W(fe, (Te) => {
          e(r).matching ? Te(pe) : e(h).likely.length ? Te(He, 1) : Te(Z, -1);
        });
      }
      var we = v(fe, 2);
      {
        var ce = (Te) => {
          var We = fn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          _(Te, We);
        };
        W(we, (Te) => {
          pn && Te(ce);
        });
      }
      var me = v(ue, 2);
      _t(me, 17, () => e(w).slice(0, e(c)), (Te) => Te.grp, (Te, We) => {
        Tu(Te, {
          get group() {
            return e(We);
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
          var We = mx();
          V("click", We, () => p(c, e(c) + Mc)), _(Te, We);
        };
        W(et, (Te) => {
          e(w).length > e(c) && Te(De);
        });
      }
      var Oe = v(et, 2);
      {
        var Ze = (Te) => {
          var We = wx(), st = f(We);
          I((bt) => N(st, `Include ${bt ?? ""} who look like strangers`), [() => ft(e(h).others.length)]), V("click", We, () => p(u, !0)), _(Te, We);
        };
        W(Oe, (Te) => {
          e(h).others.length && !e(u) && Te(Ze);
        });
      }
      I(() => N(ye, e(r).people.length ? "Who else is here" : "Who is here")), _($, se);
    };
    W(B, ($) => {
      e(r) === null ? $(L) : !e(r).ready && pn ? $(q, 1) : e(r).ready ? e(g) ? $(te, 3) : $(le, -1) : $(F, 2);
    });
  }
  _(n, E), Ft();
}
Ht(["click"]);
const xx = 6e4;
async function kx() {
  return (await fetch("/api/here", { cache: "no-store" }).catch(() => null))?.status === 401;
}
function Sx(n) {
  return new Promise((t) => {
    const { port1: a, port2: r } = new MessageChannel();
    a.onmessage = t, setTimeout(t, 5e3), n.postMessage({ ask: "check" }, [r]);
  });
}
function Mx() {
  async function n() {
    if (document.hidden || !navigator.onLine || !await kx()) return;
    const t = navigator.serviceWorker?.controller;
    t && await Sx(t), location.replace("/login");
  }
  setInterval(n, xx), document.addEventListener("visibilitychange", n), window.addEventListener("online", n);
}
Oh();
zi();
document.documentElement.dataset.hosted !== void 0 && Mx();
const Ex = { "/accounts": Tg, "/add": i1, "/people": yx, "/out": B2 };
Uv(Ex[location.pathname] ?? p2, { target: document.getElementById("app") });
