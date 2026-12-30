var ul = Array.isArray, yf = Array.prototype.indexOf, Go = Array.prototype.includes, dl = Array.from, xf = Object.defineProperty, Or = Object.getOwnPropertyDescriptor, kf = Object.getOwnPropertyDescriptors, Au = Object.prototype, Sf = Array.prototype, yi = Object.getPrototypeOf, $i = Object.isExtensible;
function Es(n) {
  return typeof n == "function";
}
const Qt = () => {
};
function Mf(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function Ru() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function xi(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function ds(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Gn = 2, Is = 4, fl = 8, Pu = 1 << 24, La = 16, Na = 32, br = 64, Kl = 128, Ca = 512, jn = 1024, Fn = 2048, Wa = 4096, ua = 8192, ka = 16384, ws = 32768, Gl = 1 << 25, yr = 65536, Vo = 1 << 17, Ef = 1 << 18, Ws = 1 << 19, Tf = 1 << 20, Qa = 1 << 25, gs = 65536, Xo = 1 << 21, zs = 1 << 22, Lr = 1 << 23, Cr = Symbol("$state"), zu = Symbol("legacy props"), Af = Symbol(""), Ou = Symbol("attributes"), Vl = Symbol("class"), Xl = Symbol("style"), Jl = Symbol("text"), Fo = Symbol("form reset"), yo = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Rf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Lu(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Pf() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function zf(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Of(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Lf() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Cf(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Nf() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function If(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Df() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function jf() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Ff() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Bf() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Hf = 1, qf = 2, Cu = 4, Uf = 8, Wf = 16, Yf = 1, Kf = 4, Gf = 8, Vf = 16, Xf = 1, Jf = 2, Zf = 4, Nu = 1, Qf = 2, Dn = Symbol("uninitialized"), $f = "http://www.w3.org/1999/xhtml";
function ev() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function tv() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function nv() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Iu(n) {
  return n === this.v;
}
function av(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Du(n) {
  return !av(n, this.v);
}
const rv = [];
function ec(n, t = !1, a = !1) {
  return Bo(n, /* @__PURE__ */ new Map(), "", rv, null, a);
}
function Bo(n, t, a, r, s = null, o = !1) {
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
    if (ul(n)) {
      var i = (
        /** @type {Snapshot<any>} */
        Array(n.length)
      );
      t.set(n, i), s !== null && t.set(s, i);
      for (var c = 0; c < n.length; c += 1) {
        var u = n[c];
        c in n && (i[c] = Bo(u, t, a, r, null, o));
      }
      return i;
    }
    if (yi(n) === Au) {
      i = {}, t.set(n, i), s !== null && t.set(s, i);
      for (var d of Object.keys(n))
        i[d] = Bo(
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
      return Bo(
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
let Qn = null;
function Ds(n) {
  Qn = n;
}
function It(n, t = !1, a) {
  Qn = {
    p: Qn,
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
function Dt(n) {
  var t = (
    /** @type {ComponentContext} */
    Qn
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      rd(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, Qn = t.p, n ?? /** @type {T} */
  {};
}
function ju() {
  return !0;
}
let ls = [];
function Fu() {
  var n = ls;
  ls = [], Mf(n);
}
function Ha(n) {
  if (ls.length === 0 && !fo) {
    var t = ls;
    queueMicrotask(() => {
      t === ls && Fu();
    });
  }
  ls.push(n);
}
function sv() {
  for (; ls.length > 0; )
    Fu();
}
function Bu(n) {
  var t = Kt;
  if (t === null)
    return tn.f |= Lr, n;
  if ((t.f & ws) === 0 && (t.f & Is) === 0)
    throw n;
  zr(n, t);
}
function zr(n, t) {
  if (!(t !== null && (t.f & ka) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Kl) !== 0) {
        if ((t.f & ws) === 0)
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
const ov = -7169;
function Pn(n, t) {
  n.f = n.f & ov | t;
}
function ki(n) {
  (n.f & Ca) !== 0 || n.deps === null ? Pn(n, jn) : Pn(n, Wa);
}
function Hu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Gn) === 0 || (t.f & gs) === 0 || (t.f ^= gs, Hu(
        /** @type {Derived} */
        t.deps
      ));
}
function qu(n, t, a) {
  (n.f & Fn) !== 0 ? t.add(n) : (n.f & Wa) !== 0 && a.add(n), Hu(n.deps), Pn(n, jn);
}
let Po = !1;
function lv(n) {
  var t = Po;
  try {
    return Po = !1, [n(), Po];
  } finally {
    Po = t;
  }
}
function vl(n, t) {
  if (t) {
    const a = document.body;
    n.autofocus = !0, Ha(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let tc = !1;
function iv() {
  tc || (tc = !0, document.addEventListener(
    "reset",
    (n) => {
      Promise.resolve().then(() => {
        if (!n.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            n.target.elements
          )
            t[Fo]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function cv(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  So(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function ar(n) {
  var t = tn, a = Kt;
  Ia(null), nr(null);
  try {
    return n();
  } finally {
    Ia(t), nr(a);
  }
}
function Uu(n, t, a, r = a) {
  n.addEventListener(t, () => ar(a));
  const s = (
    /** @type {any} */
    n[Fo]
  );
  s ? n[Fo] = () => {
    s(), r(!0);
  } : n[Fo] = () => r(!0), iv();
}
function Wu(n) {
  let t = 0, a = ps(0), r;
  return () => {
    Ai() && (e(a), Mo(() => (t === 0 && (r = _n(() => n(() => vo(a)))), t += 1, () => {
      Ha(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, vo(a));
      });
    })));
  };
}
var uv = yr | Ws;
function dv(n, t, a, r) {
  new fv(n, t, a, r);
}
class fv {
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
  #w = Wu(() => (this.#d = ps(this.#g), () => {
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
      l.b = this, l.f |= Kl, r(o);
    }, this.parent = /** @type {Effect} */
    Kt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Ks(() => {
      this.#v();
    }, uv);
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
    Ha(s), a && (this.#i = za(() => {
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
        nv();
        return;
      }
      a = !0, r && Bf(), this.#i !== null && vs(this.#i, () => {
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
    t && (this.is_pending = !0, this.#a = za(() => t(this.#e)), Ha(() => {
      var a = this.#s = document.createDocumentFragment(), r = mr();
      a.append(r), this.#o = this.#h(() => za(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, vs(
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
        Pi(this.#o, t);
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
    qu(t, this.#f, this.#p);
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
    var a = Kt, r = tn, s = Qn;
    nr(this.#r), Ia(this.#r), Ds(this.#r.ctx);
    try {
      return Nr.ensure(), t();
    } catch (o) {
      return Bu(o), null;
    } finally {
      nr(a), Ia(r), Ds(s);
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
    this.#c += t, this.#c === 0 && (this.#b(a), this.#a && vs(this.#a, () => {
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
    this.#k(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Ha(() => {
      this.#u = !1, this.#d && js(this.#d, this.#g);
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
    this.#o && (wa(this.#o), this.#o = null), this.#a && (wa(this.#a), this.#a = null), this.#i && (wa(this.#i), this.#i = null);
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
            i.b = this, i.f |= Kl, a(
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
    Ha(() => {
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
function vv(n, t, a, r) {
  const s = po;
  var o = n.filter((w) => !w.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Kt
  ), c = hv(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((w) => w.promise)) : null;
  function d(w) {
    if ((i.f & ka) === 0) {
      c();
      try {
        r([...l, ...w]);
      } catch (k) {
        zr(k, i);
      }
      Jo();
    }
  }
  var g = Yu();
  if (a.length === 0) {
    u.then(() => d([])).finally(g);
    return;
  }
  function h() {
    Promise.all(a.map((w) => /* @__PURE__ */ gv(w))).then(d).catch((w) => zr(w, i)).finally(g);
  }
  u ? u.then(() => {
    c(), h(), Jo();
  }) : h();
}
function hv() {
  var n = (
    /** @type {Effect} */
    Kt
  ), t = tn, a = Qn, r = (
    /** @type {Batch} */
    Yt
  );
  return function(o = !0) {
    nr(n), Ia(t), Ds(a), o && (n.f & ka) === 0 && (r?.activate(), r?.apply());
  };
}
function Jo(n = !0) {
  nr(null), Ia(null), Ds(null), n && Yt?.deactivate();
}
function Yu() {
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
function po(n) {
  var t = Gn | Fn;
  return Kt !== null && (Kt.f |= Ws), {
    ctx: Qn,
    deps: null,
    effects: null,
    equals: Iu,
    f: t,
    fn: n,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Dn
    ),
    wv: 0,
    parent: Kt,
    ac: null
  };
}
const ro = Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function gv(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Kt
  );
  r === null && Pf();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = ps(
    /** @type {V} */
    Dn
  ), l = !tn, i = /* @__PURE__ */ new Set();
  return Pv(() => {
    var c = (
      /** @type {Effect} */
      Kt
    ), u = Ru();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (w) => {
        w !== yo && u.reject(w);
      }).finally(Jo);
    } catch (w) {
      u.reject(w), Jo();
    }
    var d = (
      /** @type {Batch} */
      Yt
    );
    if (l) {
      if ((c.f & ws) !== 0)
        var g = Yu();
      if (
        // boundary can be null if the async derived is inside an $effect.root not connected to the component render tree
        r.b?.is_rendered()
      )
        d.async_deriveds.get(c)?.reject(ro);
      else
        for (const w of i.values())
          w.reject(ro);
      i.add(u), d.async_deriveds.set(c, u);
    }
    const h = (w, k = void 0) => {
      g?.(), i.delete(u), k !== ro && (d.activate(), k ? (o.f |= Lr, js(o, k)) : ((o.f & Lr) !== 0 && (o.f ^= Lr), js(o, w)), d.deactivate());
    };
    u.promise.then(h, (w) => h(null, w || "unknown"));
  }), So(() => {
    for (const c of i)
      c.reject(ro);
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
  const t = /* @__PURE__ */ po(n);
  return cd(t), t;
}
// @__NO_SIDE_EFFECTS__
function xo(n) {
  const t = /* @__PURE__ */ po(n);
  return t.equals = Du, t;
}
function pv(n) {
  var t = n.effects;
  if (t !== null) {
    n.effects = null;
    for (var a = 0; a < t.length; a += 1)
      wa(
        /** @type {Effect} */
        t[a]
      );
  }
}
function Si(n) {
  var t, a = Kt, r = n.parent;
  if (!xr && r !== null && n.v !== Dn && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (r.f & (ka | ua)) !== 0)
    return ev(), n.v;
  nr(r);
  try {
    n.f &= ~gs, pv(n), t = vd(n);
  } finally {
    nr(a);
  }
  return t;
}
function Ku(n) {
  var t = Si(n);
  if (!n.equals(t) && (n.wv = dd(), (!Yt?.is_fork || n.deps === null) && (Yt !== null ? (Yt.capture(n, t, !0), Zl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    Pn(n, jn);
    return;
  }
  xr || (qa !== null ? (Ai() || Yt?.is_fork) && qa.set(n, t) : ki(n));
}
function mv(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && ar(() => {
        t.ac.abort(yo), t.ac = null;
      }), t.fn !== null && (t.teardown = Qt), mo(t, 0), Ri(t));
}
function Gu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Fs(t);
}
let xl = null, bs = null, Yt = null, Zl = null, qa = null, Ql = null, fo = !1, kl = !1, Ts = null, Ho = null;
var nc = 0;
let wv = 1;
class Nr {
  id = wv++;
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
    bs === null ? xl = bs = this : (bs.#t = this, this.#n = bs), bs = this;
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
        Pn(s, Fn), a(s);
      for (s of r.m)
        Pn(s, Wa), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, nc++ > 1e3 && (this.#h(), bv());
    for (const c of this.#c)
      this.#u.delete(c), Pn(c, Fn), this.schedule(c);
    for (const c of this.#u)
      Pn(c, Wa), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = Ts = [], r = [], s = Ho = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw Ju(c), this.#w() || this.discard(), u;
      }
    if (Yt = null, s.length > 0) {
      var o = Nr.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (Ts = null, Ho = null, this.#w()) {
      this.#v(r), this.#v(a);
      for (const [c, u] of this.#f)
        Xu(c, u);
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
    this.#l.clear(), Zl = this, ac(r), ac(a), Zl = null, this.#i?.resolve();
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
    t.f ^= jn;
    for (var s = t.first; s !== null; ) {
      var o = s.f, l = (o & (Na | br)) !== 0, i = l && (o & jn) !== 0, c = i || (o & ua) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= jn : (o & Is) !== 0 ? a.push(s) : Eo(s) && ((o & La) !== 0 && this.#u.add(s), Fs(s));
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
      if (s !== null && !((r.f & Gn) !== 0 && (r.f & (Fn | Wa)) === 0))
        for (const i of s) {
          var o = i.f;
          if ((o & Gn) !== 0)
            a(
              /** @type {Derived} */
              i
            );
          else {
            var l = (
              /** @type {Effect} */
              i
            );
            o & (zs | La) && !this.async_deriveds.has(l) && (this.#u.delete(l), Pn(l, Fn), this.schedule(l));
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
      qu(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== Dn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Lr) === 0 && (this.current.set(t, [a, r]), qa?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Yt = this;
  }
  deactivate() {
    Yt = null, qa = null;
  }
  flush() {
    try {
      kl = !0, Yt = this, this.#m();
    } finally {
      nc = 0, Ql = null, Ts = null, Ho = null, kl = !1, Yt = null, qa = null, fs.clear();
    }
  }
  discard() {
    for (const t of this.#r) t(this);
    this.#r.clear();
    for (const t of this.async_deriveds.values())
      t.reject(ro);
    this.#h(), this.#i?.resolve();
  }
  /**
   * @param {Effect} effect
   */
  register_created_effect(t) {
    this.#g.push(t);
  }
  #b() {
    for (let g = xl; g !== null; g = g.#t) {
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
                (w.f & (La | zs)) !== 0 ? g.schedule(w) : g.#v([w]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Vu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([h, w]) => {
            const k = this.current.get(h);
            return k ? k[0] !== w[0] || k[1] !== w[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (ka | ua | Vo)) === 0 && Mi(h, u, i) && ((h.f & (zs | La)) !== 0 ? (Pn(h, Fn), g.schedule(h)) : g.#c.add(h));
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
    this.#d || (this.#d = !0, Ha(() => {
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
    return (this.#i ??= Ru()).promise;
  }
  static ensure() {
    if (Yt === null) {
      const t = Yt = new Nr();
      !kl && !fo && Ha(() => {
        t.#e || t.flush();
      });
    }
    return Yt;
  }
  apply() {
    {
      qa = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Ql = t, t.b?.is_pending && (t.f & (Is | fl | Pu)) !== 0 && (t.f & ws) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (Ts !== null && a === Kt && (tn === null || (tn.f & Gn) === 0))
        return;
      if ((r & (br | Na)) !== 0) {
        if ((r & jn) === 0)
          return;
        a.f ^= jn;
      }
    }
    this.#s.push(a);
  }
  #h() {
    if (this.linked) {
      var t = this.#n, a = this.#t;
      t === null ? xl = a : t.#t = a, a === null ? bs = t : a.#n = t, this.linked = !1;
    }
  }
}
function _v(n) {
  var t = fo;
  fo = !0;
  try {
    for (var a; ; ) {
      if (sv(), Yt === null)
        return (
          /** @type {T} */
          a
        );
      Yt.flush();
    }
  } finally {
    fo = t;
  }
}
function bv() {
  try {
    Nf();
  } catch (n) {
    zr(n, Ql);
  }
}
let fr = null;
function ac(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (ka | ua)) === 0 && Eo(r) && (fr = /* @__PURE__ */ new Set(), Fs(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && od(r), fr?.size > 0)) {
        fs.clear();
        for (const s of fr) {
          if ((s.f & (ka | ua)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            fr.has(l) && (fr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (ka | ua)) === 0 && Fs(c);
          }
        }
        fr.clear();
      }
    }
    fr = null;
  }
}
function Vu(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Gn) !== 0 ? Vu(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (zs | La)) !== 0 && (o & Fn) === 0 && Mi(s, t, r) && (Pn(s, Fn), Ei(
        /** @type {Effect} */
        s
      ));
    }
}
function Mi(n, t, a) {
  const r = a.get(n);
  if (r !== void 0) return r;
  if (n.deps !== null)
    for (const s of n.deps) {
      if (Go.call(t, s))
        return !0;
      if ((s.f & Gn) !== 0 && Mi(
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
function Ei(n) {
  Yt.schedule(n);
}
function Xu(n, t) {
  if (!((n.f & Na) !== 0 && (n.f & jn) !== 0)) {
    (n.f & Fn) !== 0 ? t.d.push(n) : (n.f & Wa) !== 0 && t.m.push(n), Pn(n, jn);
    for (var a = n.first; a !== null; )
      Xu(a, t), a = a.next;
  }
}
function Ju(n) {
  Pn(n, jn);
  for (var t = n.first; t !== null; )
    Ju(t), t = t.next;
}
let Zo = /* @__PURE__ */ new Set();
const fs = /* @__PURE__ */ new Map();
let Zu = !1;
function ps(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: Iu,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function J(n, t) {
  const a = ps(n);
  return cd(a), a;
}
// @__NO_SIDE_EFFECTS__
function yv(n, t = !1, a = !0) {
  const r = ps(n);
  return t || (r.equals = Du), r;
}
function m(n, t, a = !1) {
  tn !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ua || (tn.f & Vo) !== 0) && ju() && (tn.f & (Gn | La | zs | Vo)) !== 0 && (tr === null || !tr.has(n)) && Ff();
  let r = a ? Ht(t) : t;
  return js(n, r, Ho);
}
function js(n, t, a = null) {
  if (!n.equals(t)) {
    fs.set(n, xr ? t : n.v);
    var r = Nr.ensure();
    if (r.capture(n, t), (n.f & Gn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & Fn) !== 0 && Si(s), qa === null && ki(s);
    }
    n.wv = dd(), Qu(n, Fn, a), Kt !== null && (Kt.f & jn) !== 0 && (Kt.f & (Na | br)) === 0 && (Ra === null ? Lv([n]) : Ra.push(n)), !r.is_fork && Zo.size > 0 && !Zu && xv();
  }
  return t;
}
function xv() {
  Zu = !1;
  for (const n of Zo) {
    (n.f & jn) !== 0 && Pn(n, Wa);
    let t;
    try {
      t = Eo(n);
    } catch {
      t = !0;
    }
    t && Fs(n);
  }
  Zo.clear();
}
function Ti(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return m(n, a), r;
}
function vo(n) {
  m(n, n.v + 1);
}
function Qu(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & Fn) === 0;
      if (c && Pn(l, t), (i & Vo) !== 0)
        Zo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Gn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        qa?.delete(u), (i & gs) === 0 && (i & Ca && (Kt === null || (Kt.f & Xo) === 0) && (l.f |= gs), Qu(u, Wa, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & La) !== 0 && fr !== null && fr.add(d), a !== null ? a.push(d) : Ei(d);
      }
    }
}
function Ht(n) {
  if (typeof n != "object" || n === null || Cr in n)
    return n;
  const t = yi(n);
  if (t !== Au && t !== Sf)
    return n;
  var a = /* @__PURE__ */ new Map(), r = ul(n), s = /* @__PURE__ */ J(0), o = hs, l = (i) => {
    if (hs === o)
      return i();
    var c = tn, u = hs;
    Ia(null), oc(o);
    var d = i();
    return Ia(c), oc(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ J(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Df();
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
            const d = l(() => /* @__PURE__ */ J(Dn));
            a.set(c, d), vo(s);
          }
        } else
          m(u, Dn), vo(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Cr)
          return n;
        var d = a.get(c), g = c in i;
        if (d === void 0 && (!g || Or(i, c)?.writable) && (d = l(() => {
          var w = Ht(g ? i[c] : Dn), k = /* @__PURE__ */ J(w);
          return k;
        }), a.set(c, d)), d !== void 0) {
          var h = e(d);
          return h === Dn ? void 0 : h;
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
          if (g !== void 0 && h !== Dn)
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
        var u = a.get(c), d = u !== void 0 && u.v !== Dn || Reflect.has(i, c);
        if (u !== void 0 || Kt !== null && (!d || Or(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? Ht(i[c]) : Dn, w = /* @__PURE__ */ J(h);
            return w;
          }), a.set(c, u));
          var g = e(u);
          if (g === Dn)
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
            k !== void 0 ? m(k, Dn) : w in i && (k = l(() => /* @__PURE__ */ J(Dn)), a.set(w + "", k));
          }
        if (g === void 0)
          (!h || Or(i, c)?.writable) && (g = l(() => /* @__PURE__ */ J(void 0)), m(g, Ht(u)), a.set(c, g));
        else {
          h = g.v !== Dn;
          var b = l(() => Ht(u));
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
          vo(s);
        }
        return !0;
      },
      ownKeys(i) {
        e(s);
        var c = Reflect.ownKeys(i).filter((g) => {
          var h = a.get(g);
          return h === void 0 || h.v !== Dn;
        });
        for (var [u, d] of a)
          d.v !== Dn && !(u in i) && c.push(u);
        return c;
      },
      setPrototypeOf() {
        jf();
      }
    }
  );
}
function rc(n) {
  try {
    if (n !== null && typeof n == "object" && Cr in n)
      return n[Cr];
  } catch {
  }
  return n;
}
function kv(n, t) {
  return Object.is(rc(n), rc(t));
}
var bn, $u, ed, td, nd;
function Sv() {
  if (bn === void 0) {
    bn = window, $u = document, ed = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    td = Or(t, "firstChild").get, nd = Or(t, "nextSibling").get, $i(n) && (n[Vl] = void 0, n[Ou] = null, n[Xl] = void 0, n.__e = void 0), $i(a) && (a[Jl] = void 0);
  }
}
function mr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function vr(n) {
  return (
    /** @type {TemplateNode | null} */
    td.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function ko(n) {
  return (
    /** @type {TemplateNode | null} */
    nd.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ vr(n);
}
function Ge(n, t = !1) {
  {
    var a = /* @__PURE__ */ vr(n);
    return a instanceof Comment && a.data === "" ? /* @__PURE__ */ ko(a) : a;
  }
}
function v(n, t = 1, a = !1) {
  let r = n;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ ko(r);
  return r;
}
function Mv(n) {
  n.textContent = "";
}
function ad() {
  return !1;
}
function Ev(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function Tv(n) {
  Kt === null && (tn === null && Cf(), Lf()), xr && Of();
}
function Av(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function kr(n, t) {
  var a = Kt;
  a !== null && (a.f & ua) !== 0 && (n |= ua);
  var r = {
    ctx: Qn,
    deps: null,
    nodes: null,
    f: n | Fn | Ca,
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
  if ((n & Is) !== 0)
    Ts !== null ? Ts.push(r) : Nr.ensure().schedule(r);
  else if (t !== null) {
    try {
      Fs(r);
    } catch (l) {
      throw wa(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ws) === 0 && (s = s.first, (n & La) !== 0 && (n & yr) !== 0 && s !== null && (s.f |= yr));
  }
  if (s !== null && (s.parent = a, a !== null && Av(s, a), tn !== null && (tn.f & Gn) !== 0 && (n & br) === 0)) {
    var o = (
      /** @type {Derived} */
      tn
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Ai() {
  return tn !== null && !Ua;
}
function So(n) {
  const t = kr(fl, null);
  return Pn(t, jn), t.teardown = n, t;
}
function zt(n) {
  Tv();
  var t = (
    /** @type {Effect} */
    Kt.f
  ), a = !tn && (t & Na) !== 0 && Qn !== null && !Qn.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      Qn
    );
    (r.e ??= []).push(n);
  } else
    return rd(n);
}
function rd(n) {
  return kr(Is | Tf, n);
}
function Rv(n) {
  Nr.ensure();
  const t = kr(br | Ws, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? vs(t, () => {
      wa(t), r(void 0);
    }) : (wa(t), r(void 0));
  });
}
function Ys(n) {
  return kr(Is, n);
}
function Pv(n) {
  return kr(zs | Ws, n);
}
function Mo(n, t = 0) {
  return kr(fl | t, n);
}
function I(n, t = [], a = [], r = []) {
  vv(r, t, a, (s) => {
    kr(fl, () => {
      n(...s.map(e));
    });
  });
}
function Ks(n, t = 0) {
  var a = kr(La | t, n);
  return a;
}
function za(n) {
  return kr(Na | Ws, n);
}
function sd(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = xr, r = tn;
    sc(!0), Ia(null);
    try {
      t.call(null);
    } finally {
      sc(a), Ia(r);
    }
  }
}
function Ri(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && ar(() => {
      s.abort(yo);
    });
    var r = a.next;
    (a.f & br) !== 0 ? a.parent = null : wa(a, t), a = r;
  }
}
function zv(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Na) === 0 && wa(t), t = a;
  }
}
function wa(n, t = !0) {
  var a = !1;
  (t || (n.f & Ef) !== 0) && n.nodes !== null && n.nodes.end !== null && (Ov(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Gl, Ri(n, t && !a), mo(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  sd(n), n.f ^= Gl, n.f |= ka;
  var s = n.parent;
  s !== null && s.first !== null && od(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function Ov(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ ko(n);
    n.remove(), n = a;
  }
}
function od(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function vs(n, t, a = !0) {
  var r = [];
  ld(n, r, !0);
  var s = () => {
    a && wa(n), t && t();
  }, o = r.length;
  if (o > 0) {
    var l = () => --o || s();
    for (var i of r)
      i.out(l);
  } else
    s();
}
function ld(n, t, a) {
  if ((n.f & ua) === 0) {
    n.f ^= ua;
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
        (s.f & Na) !== 0 && (n.f & La) !== 0;
        ld(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function Qo(n) {
  id(n, !0);
}
function id(n, t) {
  if ((n.f & ua) !== 0) {
    n.f ^= ua, (n.f & jn) === 0 && (Pn(n, Fn), Nr.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & yr) !== 0 || (a.f & Na) !== 0;
      id(a, s ? t : !1), a = r;
    }
    var o = n.nodes && n.nodes.t;
    if (o !== null)
      for (const l of o)
        (l.is_global || t) && l.in();
  }
}
function Pi(n, t) {
  if (n.nodes)
    for (var a = n.nodes.start, r = n.nodes.end; a !== null; ) {
      var s = a === r ? null : /* @__PURE__ */ ko(a);
      t.append(a), a = s;
    }
}
let qo = !1, xr = !1;
function sc(n) {
  xr = n;
}
let tn = null, Ua = !1;
function Ia(n) {
  tn = n;
}
let Kt = null;
function nr(n) {
  Kt = n;
}
let tr = null;
function cd(n) {
  tn !== null && (tr ??= /* @__PURE__ */ new Set()).add(n);
}
let ma = null, xa = 0, Ra = null;
function Lv(n) {
  Ra = n;
}
let ud = 1, is = 0, hs = is;
function oc(n) {
  hs = n;
}
function dd() {
  return ++ud;
}
function Eo(n) {
  var t = n.f;
  if ((t & Fn) !== 0)
    return !0;
  if (t & Gn && (n.f &= ~gs), (t & Wa) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (Eo(
        /** @type {Derived} */
        o
      ) && Ku(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & Ca) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    qa === null && Pn(n, jn);
  }
  return !1;
}
function fd(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(tr !== null && tr.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Gn) !== 0 ? fd(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? Pn(o, Fn) : (o.f & jn) !== 0 && Pn(o, Wa), Ei(
        /** @type {Effect} */
        o
      ));
    }
}
function vd(n) {
  var t = ma, a = xa, r = Ra, s = tn, o = tr, l = Qn, i = Ua, c = hs, u = n.f;
  ma = /** @type {null | Value[]} */
  null, xa = 0, Ra = null, tn = (u & (Na | br)) === 0 ? n : null, tr = null, Ds(n.ctx), Ua = !1, hs = ++is, n.ac !== null && (ar(() => {
    n.ac.abort(yo);
  }), n.ac = null);
  try {
    n.f |= Xo;
    var d = (
      /** @type {Function} */
      n.fn
    ), g = d();
    n.f |= ws;
    var h = n.deps, w = Yt?.is_fork;
    if (ma !== null) {
      var k;
      if (w || mo(n, xa), h !== null && xa > 0)
        for (h.length = xa + ma.length, k = 0; k < ma.length; k++)
          h[xa + k] = ma[k];
      else
        n.deps = h = ma;
      if (Ai() && (n.f & Ca) !== 0)
        for (k = xa; k < h.length; k++)
          (h[k].reactions ??= []).push(n);
    } else !w && h !== null && xa < h.length && (mo(n, xa), h.length = xa);
    if (ju() && Ra !== null && !Ua && h !== null && (n.f & (Gn | Wa | Fn)) === 0)
      for (k = 0; k < /** @type {Source[]} */
      Ra.length; k++)
        fd(
          Ra[k],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (is++, s.deps !== null)
        for (let b = 0; b < a; b += 1)
          s.deps[b].rv = is;
      if (t !== null)
        for (const b of t)
          b.rv = is;
      Ra !== null && (r === null ? r = Ra : r.push(.../** @type {Source[]} */
      Ra));
    }
    return (n.f & Lr) !== 0 && (n.f ^= Lr), g;
  } catch (b) {
    return Bu(b);
  } finally {
    n.f ^= Xo, ma = t, xa = a, Ra = r, tn = s, tr = o, Ds(l), Ua = i, hs = c;
  }
}
function Cv(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = yf.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Gn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ma === null || !Go.call(ma, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Ca) !== 0 && (o.f ^= Ca, o.f &= ~gs), o.v !== Dn && ki(o), o.ac !== null && ar(() => {
      o.ac.abort(yo), o.ac = null, Pn(o, Fn);
    }), mv(o), mo(o, 0);
  }
}
function mo(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      Cv(n, a[r]);
}
function Fs(n) {
  var t = n.f;
  if ((t & ka) === 0) {
    Pn(n, jn);
    var a = Kt, r = qo;
    Kt = n, qo = (t & (Na | br)) === 0;
    try {
      (t & (La | Pu)) !== 0 ? zv(n) : Ri(n), sd(n);
      var s = vd(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = ud;
      var o;
    } finally {
      qo = r, Kt = a;
    }
  }
}
async function Ir() {
  await Promise.resolve(), _v();
}
function e(n) {
  var t = n.f, a = (t & Gn) !== 0;
  if (tn !== null && !Ua) {
    var r = Kt !== null && (Kt.f & ka) !== 0;
    if (!r && (tr === null || !tr.has(n))) {
      var s = tn.deps;
      if ((tn.f & Xo) !== 0)
        n.rv < is && (n.rv = is, ma === null && s !== null && s[xa] === n ? xa++ : ma === null ? ma = [n] : ma.push(n));
      else {
        tn.deps ??= [], Go.call(tn.deps, n) || tn.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [tn] : Go.call(o, tn) || o.push(tn);
      }
    }
  }
  if (xr && fs.has(n))
    return fs.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (xr) {
      var i = l.v;
      return ((l.f & jn) === 0 && l.reactions !== null || gd(l)) && (i = Si(l)), fs.set(l, i), i;
    }
    var c = (l.f & Ca) === 0 && !Ua && tn !== null && (qo || (tn.f & Ca) !== 0), u = (l.f & ws) === 0;
    Eo(l) && (c && (l.f |= Ca), Ku(l)), c && !u && (Gu(l), hd(l));
  }
  if (qa?.has(n))
    return qa.get(n);
  if ((n.f & Lr) !== 0)
    throw n.v;
  return n.v;
}
function hd(n) {
  if (n.f |= Ca, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Gn) !== 0 && (t.f & Ca) === 0 && (Gu(
        /** @type {Derived} */
        t
      ), hd(
        /** @type {Derived} */
        t
      ));
}
function gd(n) {
  if (n.v === Dn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (fs.has(t) || (t.f & Gn) !== 0 && gd(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function _n(n) {
  var t = Ua;
  try {
    return Ua = !0, n();
  } finally {
    Ua = t;
  }
}
const Nv = ["touchstart", "touchmove"];
function Iv(n) {
  return Nv.includes(n);
}
const so = Symbol("events"), pd = /* @__PURE__ */ new Set(), $l = /* @__PURE__ */ new Set();
function md(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || ei.call(t, o), !o.cancelBubble)
      return ar(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Ha(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function Dv(n, t, a, r = {}) {
  var s = md(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Ot(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = md(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && So(() => {
    t.removeEventListener(n, l, o);
  });
}
function X(n, t, a) {
  (t[so] ??= {})[n] = a;
}
function Bt(n) {
  for (var t = 0; t < n.length; t++)
    pd.add(n[t]);
  for (var a of $l)
    a(n);
}
let lc = null;
function ei(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  lc = n;
  var l = 0, i = lc === n && n[so];
  if (i) {
    var c = s.indexOf(i);
    if (c !== -1 && (t === document || t === /** @type {any} */
    window)) {
      n[so] = t;
      return;
    }
    var u = s.indexOf(t);
    if (u === -1)
      return;
    c <= u && (l = c);
  }
  if (o = /** @type {Element} */
  s[l] || n.target, o !== t) {
    xf(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = tn, g = Kt;
    Ia(null), nr(null);
    try {
      for (var h, w = []; o !== null && o !== t; ) {
        try {
          var k = o[so]?.[r];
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
      n[so] = t, delete n.currentTarget, Ia(d), nr(g);
    }
  }
}
const jv = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function Fv(n) {
  return (
    /** @type {string} */
    jv?.createHTML(n) ?? n
  );
}
function wd(n) {
  var t = Ev("template");
  return t.innerHTML = Fv(n.replaceAll("<!>", "<!---->")), t.content;
}
function Bs(n, t) {
  var a = (
    /** @type {Effect} */
    Kt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(n, t) {
  var a = (t & Nu) !== 0, r = (t & Qf) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = wd(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ vr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || ed ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ vr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Bs(i, c);
    } else
      Bs(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Bv(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & Nu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        wd(o)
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
      Bs(d, g);
    } else
      Bs(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function $n(n, t) {
  return /* @__PURE__ */ Bv(n, t, "svg");
}
function hn(n = "") {
  {
    var t = mr(n + "");
    return Bs(t, t), t;
  }
}
function na() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = mr();
  return n.append(t, a), Bs(t, a), n;
}
function _(n, t) {
  n !== null && n.before(
    /** @type {Node} */
    t
  );
}
let ti = !0;
function C(n, t) {
  var a = t == null ? "" : typeof t == "object" ? `${t}` : t;
  a !== /** @type {any} */
  (n[Jl] ??= n.nodeValue) && (n[Jl] = a, n.nodeValue = `${a}`);
}
function Hv(n, t) {
  return qv(n, t);
}
const zo = /* @__PURE__ */ new Map();
function qv(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Sv();
  var c = void 0, u = Rv(() => {
    var d = a ?? t.appendChild(mr());
    dv(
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
          Qn
        );
        o && (k.c = o), s && (r.$$events = s), ti = l, c = n(w, r) || {}, ti = !0, Dt();
      },
      i
    );
    var g = /* @__PURE__ */ new Set(), h = (w) => {
      for (var k = 0; k < w.length; k++) {
        var b = w[k];
        if (!g.has(b)) {
          g.add(b);
          var p = Iv(b);
          for (const T of [t, document]) {
            var y = zo.get(T);
            y === void 0 && (y = /* @__PURE__ */ new Map(), zo.set(T, y));
            var S = y.get(b);
            S === void 0 ? (T.addEventListener(b, ei, { passive: p }), y.set(b, 1)) : y.set(b, S + 1);
          }
        }
      }
    };
    return h(dl(pd)), $l.add(h), () => {
      for (var w of g)
        for (const p of [t, document]) {
          var k = (
            /** @type {Map<string, number>} */
            zo.get(p)
          ), b = (
            /** @type {number} */
            k.get(w)
          );
          --b == 0 ? (p.removeEventListener(w, ei), k.delete(w), k.size === 0 && zo.delete(p)) : k.set(w, b);
        }
      $l.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Uv.set(c, u), c;
}
let Uv = /* @__PURE__ */ new WeakMap();
class hl {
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
        Qo(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && (Qo(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
      }
      for (const [o, l] of this.#e) {
        if (this.#e.delete(o), o === t)
          break;
        const i = this.#t.get(l);
        i && (wa(i.effect), this.#t.delete(l));
      }
      for (const [o, l] of this.#n) {
        if (o === a || this.#l.has(o)) continue;
        const i = () => {
          if (Array.from(this.#e.values()).includes(o)) {
            var u = document.createDocumentFragment();
            Pi(l, u), u.append(mr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            wa(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), vs(l, i, !1)) : i();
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
      a.includes(r) || (wa(s.effect), this.#t.delete(r));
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
    ), s = ad();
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
  var r = new hl(n), s = a ? yr : 0;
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
const Wv = Symbol("NaN");
function wo(n, t, a) {
  var r = new hl(n);
  Ks(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Wv), r.ensure(s, a);
  });
}
function Ba(n, t) {
  return t;
}
function Yv(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let g = t[i];
    vs(
      g,
      () => {
        if (o) {
          if (o.pending.delete(g), o.done.add(g), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            ni(n, dl(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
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
      Mv(d), d.append(u), n.items.clear();
    }
    ni(n, t, !c);
  } else
    o = {
      pending: new Set(t),
      done: /* @__PURE__ */ new Set()
    }, (n.outrogroups ??= /* @__PURE__ */ new Set()).add(o);
}
function ni(n, t, a = !0) {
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
      Pi(o, l);
    } else
      wa(t[s], a);
  }
}
var ic;
function bt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & Cu) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(mr());
  }
  var d = null, g = /* @__PURE__ */ xo(() => {
    var T = a();
    return (
      /** @type {V[]} */
      ul(T) ? T : T == null ? [] : dl(T)
    );
  }), h, w = /* @__PURE__ */ new Map(), k = !0;
  function b(T) {
    (S.effect.f & ka) === 0 && (S.pending.delete(T), S.fallback = d, Kv(S, h, l, t, r), d !== null && (h.length === 0 ? (d.f & Qa) === 0 ? Qo(d) : (d.f ^= Qa, oo(d, null, l)) : vs(d, () => {
      d = null;
    })));
  }
  function p(T) {
    S.pending.delete(T);
  }
  var y = Ks(() => {
    h = /** @type {V[]} */
    e(g);
    for (var T = h.length, A = /* @__PURE__ */ new Set(), z = (
      /** @type {Batch} */
      Yt
    ), E = ad(), P = 0; P < T; P += 1) {
      var F = h[P], j = r(F, P), O = k ? null : i.get(j);
      O ? (O.v && js(O.v, F), O.i && js(O.i, P), E && z.unskip_effect(O.e)) : (O = Gv(
        i,
        k ? l : ic ??= mr(),
        F,
        j,
        P,
        s,
        t,
        a
      ), k || (O.e.f |= Qa), i.set(j, O)), A.add(j);
    }
    if (T === 0 && o && !d && (k ? d = za(() => o(l)) : (d = za(() => o(ic ??= mr())), d.f |= Qa)), T > A.size && zf(), !k)
      if (w.set(z, A), E) {
        for (const [D, N] of i)
          A.has(D) || z.skip_effect(N.e);
        z.oncommit(b), z.ondiscard(p);
      } else
        b(z);
    e(g);
  }), S = { effect: y, items: i, pending: w, outrogroups: null, fallback: d };
  k = !1;
}
function to(n) {
  for (; n !== null && (n.f & Na) === 0; )
    n = n.next;
  return n;
}
function Kv(n, t, a, r, s) {
  var o = (r & Uf) !== 0, l = t.length, i = n.items, c = to(n.effect.first), u, d = null, g, h = [], w = [], k, b, p, y;
  if (o)
    for (y = 0; y < l; y += 1)
      k = t[y], b = s(k, y), p = /** @type {EachItem} */
      i.get(b).e, (p.f & Qa) === 0 && (p.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(p));
  for (y = 0; y < l; y += 1) {
    if (k = t[y], b = s(k, y), p = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const O of n.outrogroups)
        O.pending.delete(p), O.done.delete(p);
    if ((p.f & ua) !== 0 && (Qo(p), o && (p.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(p))), (p.f & Qa) !== 0)
      if (p.f ^= Qa, p === c)
        oo(p, null, a);
      else {
        var S = d ? d.next : c;
        p === n.effect.last && (n.effect.last = p.prev), p.prev && (p.prev.next = p.next), p.next && (p.next.prev = p.prev), Ar(n, d, p), Ar(n, p, S), oo(p, S, a), d = p, h = [], w = [], c = to(d.next);
        continue;
      }
    if (p !== c) {
      if (u !== void 0 && u.has(p)) {
        if (h.length < w.length) {
          var T = w[0], A;
          d = T.prev;
          var z = h[0], E = h[h.length - 1];
          for (A = 0; A < h.length; A += 1)
            oo(h[A], T, a);
          for (A = 0; A < w.length; A += 1)
            u.delete(w[A]);
          Ar(n, z.prev, E.next), Ar(n, d, z), Ar(n, E, T), c = T, d = E, y -= 1, h = [], w = [];
        } else
          u.delete(p), oo(p, c, a), Ar(n, p.prev, p.next), Ar(n, p, d === null ? n.effect.first : d.next), Ar(n, d, p), d = p;
        continue;
      }
      for (h = [], w = []; c !== null && c !== p; )
        (u ??= /* @__PURE__ */ new Set()).add(c), w.push(c), c = to(c.next);
      if (c === null)
        continue;
    }
    (p.f & Qa) === 0 && h.push(p), d = p, c = to(p.next);
  }
  if (n.outrogroups !== null) {
    for (const O of n.outrogroups)
      O.pending.size === 0 && (ni(n, dl(O.done)), n.outrogroups?.delete(O));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var P = [];
    if (u !== void 0)
      for (p of u)
        (p.f & ua) === 0 && P.push(p);
    for (; c !== null; )
      (c.f & ua) === 0 && c !== n.fallback && P.push(c), c = to(c.next);
    var F = P.length;
    if (F > 0) {
      var j = (r & Cu) !== 0 && l === 0 ? a : null;
      if (o) {
        for (y = 0; y < F; y += 1)
          P[y].nodes?.a?.measure();
        for (y = 0; y < F; y += 1)
          P[y].nodes?.a?.fix();
      }
      Yv(n, P, j);
    }
  }
  o && Ha(() => {
    if (g !== void 0)
      for (p of g)
        p.nodes?.a?.apply();
  });
}
function Gv(n, t, a, r, s, o, l, i) {
  var c = (l & Hf) !== 0 ? (l & Wf) === 0 ? /* @__PURE__ */ yv(a, !1, !1) : ps(a) : null, u = (l & qf) !== 0 ? ps(s) : null;
  return {
    v: c,
    i: u,
    e: za(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function oo(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & Qa) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : a; r !== null; ) {
      var l = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ ko(r)
      );
      if (o.before(r), r === s)
        return;
      r = l;
    }
}
function Ar(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function To(n, t, ...a) {
  var r = new hl(n);
  Ks(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, yr);
}
function Vv(n, t, a) {
  var r = new hl(n);
  Ks(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, yr);
}
const Xv = () => performance.now(), hr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => Xv(),
  tasks: /* @__PURE__ */ new Set()
};
function _d() {
  const n = hr.now();
  hr.tasks.forEach((t) => {
    t.c(n) || (hr.tasks.delete(t), t.f());
  }), hr.tasks.size !== 0 && hr.tick(_d);
}
function Jv(n) {
  let t;
  return hr.tasks.size === 0 && hr.tick(_d), {
    promise: new Promise((a) => {
      hr.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      hr.tasks.delete(t);
    }
  };
}
function Oo(n, t) {
  ar(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function Zv(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function cc(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = Zv(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const Qv = (n) => n;
function $v(n, t, a) {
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
        i = $o(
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
function Sa(n, t, a, r) {
  var s = (n & Xf) !== 0, o = (n & Jf) !== 0, l = s && o, i = (n & Zf) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, g = t.style.overflow, h, w;
  function k() {
    return ar(() => u ??= a()(t, r?.() ?? /** @type {P} */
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
      o || h?.abort(), h = $o(
        t,
        k(),
        w,
        1,
        () => {
          Oo(t, "introstart");
        },
        () => {
          Oo(t, "introend"), h?.abort(), h = u = void 0, t.style.overflow = g;
        }
      );
    },
    out(T) {
      if (!o) {
        T?.(), u = void 0;
        return;
      }
      t.inert = !0, w = $o(
        t,
        k(),
        h,
        0,
        () => {
          Oo(t, "outrostart");
        },
        () => {
          Oo(t, "outroend"), T?.();
        }
      );
    },
    stop: () => {
      h?.abort(), w?.abort();
    }
  }, p = (
    /** @type {Effect & { nodes: EffectNodes }} */
    Kt
  );
  if ((p.nodes.t ??= []).push(b), s && ti) {
    var y = i;
    if (!y) {
      for (var S = (
        /** @type {Effect | null} */
        p.parent
      ); S && (S.f & yr) !== 0; )
        for (; (S = S.parent) && (S.f & La) === 0; )
          ;
      y = !S || (S.f & ws) !== 0;
    }
    y && Ys(() => {
      _n(() => b.in());
    });
  }
}
function $o(n, t, a, r, s, o) {
  var l = r === 1;
  if (Es(t)) {
    var i, c = !1;
    return Ha(() => {
      if (!c) {
        var y = t({ direction: l ? "in" : "out" });
        i = $o(n, y, a, r, s, o);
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
      abort: Qt,
      deactivate: Qt,
      reset: Qt,
      t: () => r
    };
  const { delay: u = 0, css: d, tick: g, easing: h = Qv } = t;
  var w = [];
  if (l && a === void 0 && (g && g(0, 1), d)) {
    var k = cc(d(0, 1));
    w.push(k, k);
  }
  var b = () => 1 - r, p = n.animate(w, { duration: u, fill: "forwards" });
  return p.onfinish = () => {
    p.cancel(), s();
    var y = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - y, T = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), A = [];
    if (T > 0) {
      var z = !1;
      if (d)
        for (var E = Math.ceil(T / 16.666666666666668), P = 0; P <= E; P += 1) {
          var F = y + S * h(P / E), j = cc(d(F, 1 - F));
          A.push(j), z ||= j.overflow === "hidden";
        }
      z && (n.style.overflow = "hidden"), b = () => {
        var O = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          p.currentTime
        );
        return y + S * h(O / T);
      }, g && Jv(() => {
        if (p.playState !== "running") return !1;
        var O = b();
        return g(O, 1 - O), !0;
      });
    }
    p = n.animate(A, { duration: T, fill: "forwards" }), p.onfinish = () => {
      b = () => r, g?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      p && (p.cancel(), p.effect = null, p.onfinish = Qt);
    },
    deactivate: () => {
      o = Qt;
    },
    reset: () => {
      r === 0 && g?.(1, 0);
    },
    t: () => b()
  };
}
function zn(n, t, a) {
  Ys(() => {
    var r = _n(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function bd(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = bd(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function eh() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = bd(n)) && (r && (r += " "), r += t);
  return r;
}
function gl(n) {
  return typeof n == "object" ? eh(n) : n ?? "";
}
const uc = [...` 	
\r\f \v\uFEFF`];
function th(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || uc.includes(r[l - 1])) && (i === r.length || uc.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function dc(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function nh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += dc(r)), s && (a += dc(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ve(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Vl]
  );
  if (l !== a || l === void 0) {
    var i = th(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Vl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function Sl(n, t = {}, a, r) {
  for (var s in a) {
    var o = a[s];
    t[s] !== o && (a[s] == null ? n.style.removeProperty(s) : n.style.setProperty(s, o, r));
  }
}
function Xt(n, t, a, r) {
  var s = (
    /** @type {any} */
    n[Xl]
  );
  if (s !== t) {
    var o = nh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Xl] = t;
  } else r && (Array.isArray(r) ? (Sl(n, a?.[0], r[0]), Sl(n, a?.[1], r[1], "important")) : Sl(n, a, r));
  return r;
}
function lo(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!ul(t))
      return tv();
    for (var r of n.options)
      r.selected = t.includes(fc(r));
    return;
  }
  for (r of n.options) {
    var s = fc(r);
    if (kv(s, t)) {
      r.selected = !0;
      return;
    }
  }
  (!a || t !== void 0) && (n.selectedIndex = -1);
}
function Lo(n) {
  var t = new MutationObserver(() => {
    "__value" in n && lo(n, n.__value);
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
  }), So(() => {
    t.disconnect();
  });
}
function fc(n) {
  return "__value" in n ? n.__value : n.value;
}
const ah = Symbol("is custom element"), rh = Symbol("is html"), sh = Rf ? "progress" : "PROGRESS";
function gr(n, t) {
  var a = zi(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== sh) || (n.value = t ?? "");
}
function oh(n, t) {
  var a = zi(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function fe(n, t, a, r) {
  var s = zi(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Af] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && lh(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function zi(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[Ou] ??= {
      [ah]: n.nodeName.includes("-"),
      [rh]: n.namespaceURI === $f
    }
  );
}
var vc = /* @__PURE__ */ new Map();
function lh(n) {
  var t = n.getAttribute("is") || n.nodeName, a = vc.get(t);
  if (a) return a;
  vc.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = kf(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = yi(s);
  }
  return a;
}
function ms(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Uu(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = Ml(n) ? El(o) : o, a(o), Yt !== null && r.add(Yt), await Ir(), o !== (o = t())) {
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
  _n(t) == null && n.value && (a(Ml(n) ? El(n.value) : n.value), Yt !== null && r.add(Yt)), Mo(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Yt
      );
      if (r.has(o))
        return;
    }
    Ml(n) && s === El(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function ih(n, t, a = t) {
  Uu(n, "change", (r) => {
    var s = r ? n.defaultChecked : n.checked;
    a(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  _n(t) == null && a(n.checked), Mo(() => {
    var r = t();
    n.checked = !!r;
  });
}
function Ml(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function El(n) {
  return n === "" ? null : +n;
}
class Oi {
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
          Oi.entries.set(a.target, a);
          for (var r of this.#e.get(a.target) || [])
            r(a);
        }
      }
    ));
  }
}
var ch = /* @__PURE__ */ new Oi({
  box: "border-box"
});
function Dr(n, t, a) {
  var r = ch.observe(n, () => a(n[t]));
  Ys(() => (_n(() => a(n[t])), r));
}
function Tl(n, t) {
  return n === t || n?.[Cr] === t;
}
function Vn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    Qn.r
  ), o = (
    /** @type {Effect} */
    Kt
  );
  return Ys(() => {
    var l, i;
    return Mo(() => {
      l = i, i = [], _n(() => {
        Tl(a(...i), n) || (t(n, ...i), l && Tl(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Gl; )
        c = c.parent;
      const u = () => {
        i && Tl(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function uh(n, t, a = t) {
  var r = n === "x", s = () => ar(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  Mo(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Ys(s), So(() => {
    removeEventListener("scroll", s);
  });
}
function yd(n, t) {
  cv(window, ["resize"], () => ar(() => t(window[n])));
}
const dh = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Es(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      Es(s) && (s = s());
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
      if (Es(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = Or(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Cr || t === zu) return !1;
    for (let a of n.props)
      if (Es(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (Es(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function fh(...n) {
  return new Proxy({ props: n }, dh);
}
function re(n, t, a, r) {
  var s = !0, o = (a & Gf) !== 0, l = (a & Vf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ po(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? _n(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let g;
  if (o) {
    var h = Cr in n || zu in n;
    g = Or(n, t)?.set ?? (h && t in n ? (A) => n[t] = A : void 0);
  }
  var w, k = !1;
  o ? [w, k] = lv(() => (
    /** @type {V} */
    n[t]
  )) : w = /** @type {V} */
  n[t], w === void 0 && r !== void 0 && (w = d(), g && (If(), g(w)));
  var b;
  if (b = () => {
    var A = (
      /** @type {V} */
      n[t]
    );
    return A === void 0 ? d() : (c = !0, A);
  }, (a & Kf) === 0)
    return b;
  if (g) {
    var p = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(A, z) {
        return arguments.length > 0 ? ((!z || p || k) && g(z ? b() : A), A) : b();
      })
    );
  }
  var y = !1, S = ((a & Yf) !== 0 ? po : xo)(() => (y = !1, b()));
  o && e(S);
  var T = (
    /** @type {Effect} */
    Kt
  );
  return (
    /** @type {() => V} */
    (function(A, z) {
      if (arguments.length > 0) {
        const E = z ? e(S) : o ? Ht(A) : A;
        return m(S, E), y = !0, i !== void 0 && (i = E), A;
      }
      return xr && y || (T.f & ka) !== 0 ? S.v : e(S);
    })
  );
}
function yn(n) {
  Qn === null && Lu(), zt(() => {
    const t = _n(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function vh(n) {
  Qn === null && Lu(), yn(() => () => _n(n));
}
const hh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(hh);
const ai = "http://www.w3.org/2000/svg", as = {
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
  ...as,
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
}, gh = [
  { dark: "tint", light: "tintLight", base: as },
  { dark: "sheet", light: "sheetLight", base: pr },
  { dark: "control", light: "controlLight", base: pr },
  { dark: "ink", light: "inkLight", base: pr },
  { dark: "tally", light: "tallyLight", base: pr },
  { dark: "tallyInk", light: "tallyInkLight", base: pr }
], ri = /* @__PURE__ */ new Set();
let Oa = { ...pr };
function ph() {
  return Oa;
}
function Al(n) {
  Oa = _h(n), Li();
  for (const t of ri) t(Oa);
  return Oa;
}
function mh(n) {
  return ri.add(n), () => ri.delete(n);
}
function io(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function wh(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Yn(io(n.r, t.r), 0, 255),
    g: Yn(io(n.g, t.g), 0, 255),
    b: Yn(io(n.b, t.b), 0, 255),
    a: Yn(io(n.a, t.a), 0, 1)
  };
}
function _h(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(pr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = wh(t[r], s) : a[r] = io(t[r], s);
  return a;
}
function Aa({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Rn(r, 3)})`;
}
function Rn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function hc(n, t) {
  const a = 0.4 + Yn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Yn(t, 0, 100) / 100) };
}
function gc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Yn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Yn(o ** (0.1 + Yn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const bh = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function yh(n, t, a) {
  const r = Yn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let w = 0; w <= u; w++) {
    const k = w / u * (Math.PI / 2);
    d.push([l * Math.cos(k) ** (2 / r), l * Math.sin(k) ** (2 / r)]);
  }
  const g = [], h = (w, k, b, p) => {
    let y = Math.atan2(w, -k);
    y < 0 && (y += Math.PI * 2);
    let S = Math.atan2(p, b);
    S < 0 && (S += Math.PI * 2);
    const T = Rn(gc(S, a), 3);
    g.push(`rgba(255, 255, 255, ${T}) ${Rn(y / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [w, k, b] of bh)
    for (let p = 0; p <= u; p++) {
      const [y, S] = d[b ? u - p : p];
      h(w * (i + y), k * (c + S), w * y ** (r - 1), -k * S ** (r - 1));
    }
  return g.push(`rgba(255, 255, 255, ${Rn(gc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
}
function Li() {
  const n = Oa, t = document.documentElement.style, a = hc(n.refFresnelRange, n.refFresnelHardness), r = hc(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Rn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Rn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Aa(n.tint)), t.setProperty("--glass-tint-light", Aa(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Aa(n.sheet)), t.setProperty("--glass-tint-sheet-light", Aa(n.sheetLight)), t.setProperty("--glass-ctl-dark", Aa(n.control)), t.setProperty("--glass-ctl-light", Aa(n.controlLight)), t.setProperty("--glass-text-dark", Aa(n.ink)), t.setProperty("--glass-text-light", Aa(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Aa(n.tally)), t.setProperty("--glass-tint-tally-light", Aa(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Aa(n.tallyInk)), t.setProperty("--glass-text-tally-light", Aa(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Rn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Rn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Rn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Rn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Rn(n.shadowX)}px ${Rn(-n.shadowY)}px ${Rn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Rn(Yn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Rn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Rn(Math.log2(Yn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Rn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${Rn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Rn(Yn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Rn(r.width)}px`), t.setProperty("--glass-glare-blur", `${Rn(r.blur)}px`);
}
function Yn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function xh(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const kh = 0.75;
function Sh(n, t, a) {
  const r = n / 2, s = t / 2, o = Yn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, w) => xh(h - r, w - s, r, s, l, o), d = 256, g = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const w = 1 - h / d, k = Math.asin(Yn(w * w, 0, 1)), b = Math.asin(Yn(Math.sin(k) / c, 0, 1));
    g[h] = Math.tan(k - b) * i;
  }
  return (h, w) => {
    const k = Math.max(-u(h, w), kh);
    if (k >= i) return null;
    const b = g[Math.round(k / i * d)];
    if (b === 0) return null;
    const p = 0.75, y = u(h + p, w) - u(h - p, w), S = u(h, w + p) - u(h, w - p), T = Math.hypot(y, S);
    if (T === 0) return null;
    const A = -b / T;
    return { dx: y * A, dy: S * A };
  };
}
function Mh(n, t, a, r) {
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
      const T = Math.hypot(y.dx, y.dy);
      T > w && (w = T);
    }
  const k = w > 0 ? 127 / w : 0;
  for (let b = 0; b < d; b++) {
    const p = b * 4;
    u[p] = 128 + Yn(Math.round(g[b] * k), -127, 127), u[p + 1] = 128 + Yn(Math.round(h[b] * k), -127, 127), u[p + 2] = 128, u[p + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: w * 2 };
}
const Rl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function Pl(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Rn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const Eh = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let ys = null, Th = 0;
function Ah() {
  if (ys) return ys;
  const n = document.createElementNS(ai, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), ys = document.createElementNS(ai, "defs"), n.appendChild(ys), document.body.appendChild(n), ys.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Eh}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, ys;
}
function On(n) {
  const t = `glass-refract-${++Th}`, a = document.createElementNS(ai, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Ah().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const g = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", Oa.blurEdge ? "" : d), n.style.setProperty("--glass-post", Oa.blurEdge ? d : "");
  }
  function w() {
    const z = getComputedStyle(n), E = z.borderTopLeftRadius, P = Number.parseFloat(z.getPropertyValue("--glass-roundness"));
    return {
      ...Oa,
      shapeRadius: E.endsWith("px") ? Number.parseFloat(E) : Oa.shapeRadius,
      shapeRoundness: P ? 2 ** P : Oa.shapeRoundness
    };
  }
  function k() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", yh(r, s, w()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const z = w(), E = Mh(r, s, o, Sh(r, s, z)), P = z.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${E.url}" result="map"/>` + Pl(E.scale * (1 + P), Rl[0], "r") + Pl(E.scale, Rl[1], "g") + Pl(E.scale * (1 - P), Rl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const F = getComputedStyle(n).backdropFilter.includes("url(");
    F || (d = "", h()), n.classList.toggle("bends", F), u = c.map((j) => Oa[j]).join(" ");
  }
  function p() {
    g || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const y = new ResizeObserver(([z]) => {
    const E = z.borderBoxSize?.[0], P = E ? { w: Math.round(E.inlineSize), h: Math.round(E.blockSize) } : { w: Math.round(z.contentRect.width), h: Math.round(z.contentRect.height) };
    P.w === r && P.h === s || (r = P.w, s = P.h, k(), p());
  });
  y.observe(n);
  let S = null;
  function T() {
    S?.removeEventListener("change", T), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", T), p();
  }
  T();
  const A = mh(() => {
    k(), c.map((z) => Oa[z]).join(" ") !== u ? p() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), A(), y.disconnect(), S.removeEventListener("change", T), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
const xd = "photos.theme", kd = "dark", Rh = { dark: "#000000", light: "#ffffff" };
function Sd(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Rh[n]), n;
}
function Ci() {
  return document.documentElement.dataset.theme === "light" ? "light" : kd;
}
function Ph() {
  const n = localStorage.getItem(xd);
  return Sd(n === "dark" || n === "light" ? n : kd);
}
function Ni(n) {
  return localStorage.setItem(xd, n), Sd(n);
}
var zh = /* @__PURE__ */ $n('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Oh = /* @__PURE__ */ $n('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Lh = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function si(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(Ht(Ci()));
  const r = /* @__PURE__ */ U(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Lh(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = zh();
      _(u, d);
    }, c = (u) => {
      var d = Oh();
      _(u, d);
    };
    W(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  I(() => {
    fe(s, "title", e(r)), fe(s, "aria-label", e(r));
  }), X("click", s, () => m(a, Ni(e(a) === "dark" ? "light" : "dark"), !0)), _(n, s), Dt();
}
Bt(["click"]);
var Ch = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), Nh = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function Ao(n, t) {
  It(t, !0);
  let a = re(t, "title", 3, "Add photos"), r = re(t, "children", 3, void 0), s = re(t, "wide", 3, !1), o = re(t, "height", 15, 0);
  var l = Nh();
  let i;
  var c = f(l), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  {
    var w = (y) => {
      var S = na(), T = Ge(S);
      To(T, r), _(y, S);
    }, k = (y) => {
      var S = Ch(), T = f(S);
      I(() => C(T, a())), _(y, S);
    };
    W(h, (y) => {
      r() ? y(w) : y(k, -1);
    });
  }
  var b = v(g, 2), p = f(b);
  si(p, {}), zn(c, (y) => On?.(y)), Ys(() => Dr(c, "clientHeight", o)), I(() => i = Ve(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), X("click", d, () => location.assign("/")), _(n, l), Dt();
}
Bt(["click"]);
const Ih = (n) => `lists-${n}`, Dh = "X-Keep", jh = "X-Stay", pl = 1 / 0, Ro = (n) => n === pl ? "full" : String(n), Md = (n) => n === "full" ? pl : Number(n), Fh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function Bh(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function Hh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function qh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: pl, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Uh(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const Wh = (n = "") => /^\/as\/[0-9a-f]{16}(?=\/)/.exec(n)?.[0] ?? "", jr = Wh(globalThis.location?.pathname), $a = globalThis.document?.documentElement?.dataset.as ?? "", Os = [768, 1536], Ed = 0.9, wn = globalThis.document?.documentElement.dataset.hosted !== void 0, cs = globalThis.document?.documentElement.dataset.hosted === "out", Ii = /* @__PURE__ */ new Set();
function Yh(n = []) {
  for (const t of n) Ii.add(t);
}
const Di = (n, t) => `/${n}/${t}.webp${Ii.has(t) ? "?hidden" : ""}`, As = (n, t = wn) => t ? `${jr}/p/384/${n}` : Di("t", n), pc = (n, t = wn) => t ? `${jr}/p/160/${n}` : Di("t", n), rs = (n) => Os.find((t) => n * Ed <= t) ?? Os[Os.length - 1], el = (n, t = 1 / 0, a = wn) => a ? `${jr}/p/${rs(t)}/${n}` : Di(rs(t) === Os[0] ? "m" : "d", n), Td = Os[Os.length - 1], Kh = (n) => n * Ed > Td, Gh = (n, t = wn) => t ? `${jr}/p/full/${n}` : `/x/${n}.avif${Ii.has(n) ? "?hidden" : ""}`;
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
const oi = (n, t = {}) => n + Vh(t);
async function ca(n, t = {}) {
  const a = await fetch(jr + oi(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Yh(r.hidden), r;
}
async function pa(n, t) {
  const a = await fetch(jr + n, {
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
function mc(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Wt = {
  // --- reads
  photos: (n) => ca("/api/photos", n),
  // Every dimension the header offers, its values, and how many photographs each
  // holds. One request per session: the server builds it once, because it is
  // ~700 ms and it cannot change while a read-only process runs.
  facets: () => ca("/api/facets"),
  // One day and its nearest days that hold anything, by `day` or by a `photo` taken on
  // it: `{day, count, previous, next}`, with `day` null for a photo that has no date.
  day: (n) => ca("/api/day", n),
  // Paths and bytes, 216-297 ms over the full corpus. The only call on the
  // keystroke path.
  counts: (n, t) => ca("/api/triage/counts", { ...mc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => ca("/api/triage/files"),
  screen: (n, t = {}) => ca("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => ca("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => ca("/api/triage/page", { ...mc(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => ca("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => pa("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => pa("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => pa("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => pa("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => ca("/api/people"),
  faces: (n) => ca("/api/people/faces", n),
  name: (n) => pa("/api/people", n),
  // The grid's, on both sites: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => pa("/api/people/in", { photos: n }),
  notIn: (n, t) => pa("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => pa("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => ca("/api/out", n),
  hide: (n, t) => pa("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => pa("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => pa("/api/take-out", { photos: n, out: t }),
  // The hosted site's: who else may see some of it, how many photographs some people are in, and a change.
  accounts: () => ca("/api/accounts"),
  accountPhotos: (n) => ca("/api/accounts/count", { person: n }),
  account: (n) => pa("/api/accounts", n),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [jh]: "1" } : {} });
      if (!a.ok) throw new Error(`/logout ${a.status}`);
      location.replace("/login");
    } catch (a) {
      throw t.classList.remove("leaving"), a;
    }
  },
  // --- the two surfaces that leave the process
  revealPhoto: (n) => pa("/api/reveal", { id: n }),
  revealOrigin: (n) => pa("/api/reveal", { origin: n }),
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
  rebuildStatus: () => ca("/api/triage/rebuild")
};
function Xh() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Ad(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const wc = ["B", "KB", "MB", "GB", "TB"];
function aa(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < wc.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${wc[a]}`;
}
function ft(n) {
  return (Number(n) || 0).toLocaleString();
}
const Jh = "bdfghjkmnprstvwz", Zh = "aeiou", _c = 5;
function bc(n = (t) => crypto.getRandomValues(new Uint32Array(t))) {
  const t = (r) => Jh[r % 16] + Zh[Math.floor(r / 16) % 5], a = Array.from(n(_c * 2), t);
  return Array.from({ length: _c }, (r, s) => a[2 * s] + a[2 * s + 1]).join("-");
}
function Qh(n, t) {
  const a = t.filter((r) => n.includes(r.id)).map((r) => r.name);
  return a.length < 2 ? a[0] ?? "" : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
}
const yc = (
  /** @type {const} */
  [["day", 86400], ["hour", 3600], ["minute", 60]]
);
function $h(n, t) {
  const a = t - n, [r, s] = yc.find(([, o]) => a >= o) ?? yc[2];
  return a < 360 ? "just now" : new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-Math.floor(a / s), r);
}
const eg = (n, t) => `${n}
Password: ${t}`;
function xc({ message: n }, t) {
  return / 409 \(password\)/.test(n) ? "That password is already used here. Choose another one." : / 409 \(full\)/.test(n) ? "There is no room for more accounts. Remove one first." : / 400 \(password\)/.test(n) ? `A password has at least ${t} characters, and not the same few over and over.` : / 400 \(name\)/.test(n) ? "Give the account a name of up to 60 characters." : / 400 \(people\)/.test(n) ? "Somebody you chose is no longer named. Load the page again." : / 400 \(id\)/.test(n) ? "That account is no longer there. Load the page again." : / 400 \(session\)/.test(n) ? "That device is no longer signed in. Load the page again." : / 503 /.test(n) ? "The site is busy. Try again in a moment." : `That did not work: ${n}`;
}
var tg = /* @__PURE__ */ M("<button>Sign out</button>"), ng = /* @__PURE__ */ M('<li class="svelte-a2hlo7"><span class="svelte-a2hlo7"> <small class="svelte-a2hlo7"> </small></span> <!></li>'), ag = /* @__PURE__ */ M('<button class="all svelte-a2hlo7"> </button>'), rg = /* @__PURE__ */ M('<ul class="svelte-a2hlo7"></ul> <!>', 1), sg = /* @__PURE__ */ M('<p class="svelte-a2hlo7">Not signed in anywhere.</p>');
function kc(n, t) {
  It(t, !0);
  let a = re(t, "busy", 3, !1);
  const r = Date.now() / 1e3, s = /* @__PURE__ */ U(() => t.devices.filter((g) => !g.here)), o = /* @__PURE__ */ U(() => [
    ...t.devices.filter((g) => g.here),
    ...e(s)
  ]), l = (g) => new Date(g * 1e3).toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  var i = na(), c = Ge(i);
  {
    var u = (g) => {
      var h = rg(), w = Ge(h);
      bt(w, 21, () => e(o), (p) => p.id, (p, y) => {
        var S = ng(), T = f(S), A = f(T), z = v(A), E = f(z), P = v(T, 2);
        {
          var F = (j) => {
            var O = tg();
            I(() => {
              O.disabled = a(), fe(O, "aria-label", `Sign out ${(e(y).device || "the unknown device") ?? ""}`);
            }), X("click", O, () => t.onend(e(y))), _(j, O);
          };
          W(P, (j) => {
            e(y).here || j(F);
          });
        }
        I(
          (j, O) => {
            C(A, `${(e(y).device || "Unknown device") ?? ""} `), C(E, `${j ?? ""} · signed in ${O ?? ""}`);
          },
          [
            () => e(y).here ? "This device" : `Last used ${$h(e(y).used, r)}`,
            () => l(e(y).started)
          ]
        ), _(p, S);
      });
      var k = v(w, 2);
      {
        var b = (p) => {
          var y = ag(), S = f(y);
          I(() => {
            y.disabled = a(), C(S, e(s).length < t.devices.length ? "Sign out all other devices" : "Sign out everywhere");
          }), X("click", y, function(...T) {
            t.onendall?.apply(this, T);
          }), _(p, y);
        };
        W(k, (p) => {
          e(s).length > 1 && p(b);
        });
      }
      _(g, h);
    }, d = (g) => {
      var h = sg();
      _(g, h);
    };
    W(c, (g) => {
      t.devices.length ? g(u) : g(d, -1);
    });
  }
  _(n, i), Dt();
}
Bt(["click"]);
const Sc = 40;
function og(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const er = (n) => n.trim().split(/\s+/).join(" ");
function lg(n, t, a, r) {
  return r.size ? { action: "name", name: er(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: er(n), grp: t.grp };
}
const ig = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function cg(n) {
  return ig.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function Mc(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function li(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var ug = /* @__PURE__ */ M('<button type="button"> <span class="svelte-1wjmhws"> </span></button>'), dg = /* @__PURE__ */ M(' <a target="_blank" rel="noopener" class="svelte-1wjmhws">Look through them</a>', 1), fg = /* @__PURE__ */ M('<p class="failed svelte-1wjmhws" role="alert"> </p>'), vg = /* @__PURE__ */ M('<form autocomplete="off" class="svelte-1wjmhws"><label class="field svelte-1wjmhws"><span class="svelte-1wjmhws">Name</span> <input placeholder="Who it is for" maxlength="60" autocomplete="off" class="svelte-1wjmhws"/></label> <fieldset class="svelte-1wjmhws"><legend class="svelte-1wjmhws">Photos of</legend> <div class="people svelte-1wjmhws"></div> <label class="check svelte-1wjmhws"><input type="checkbox" class="svelte-1wjmhws"/> <span> <small class="svelte-1wjmhws">Some of these can be photos of somebody else.</small></span></label> <p aria-live="polite" class="svelte-1wjmhws"><!></p></fieldset> <label class="field svelte-1wjmhws"><span class="svelte-1wjmhws"> </span> <span class="with svelte-1wjmhws"><input class="mono svelte-1wjmhws" name="account-password" maxlength="1024" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="long"/> <button type="button" class="svelte-1wjmhws">Suggest</button></span></label> <p id="long"> </p> <!> <div class="row svelte-1wjmhws"><button class="go svelte-1wjmhws"> </button> <button type="button" class="svelte-1wjmhws">Cancel</button></div></form>');
function Ec(n, t) {
  It(t, !0);
  let a = re(t, "account", 3, null), r = re(t, "busy", 3, !1), s = re(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ J(Ht(o?.name ?? "")), i = /* @__PURE__ */ J(Ht(o?.people.filter((Z) => t.people.some((we) => we.id === Z)) ?? [])), c = /* @__PURE__ */ J(Ht(o?.unsure ?? !1)), u = /* @__PURE__ */ J(Ht(o ? "" : bc())), d = /* @__PURE__ */ J(
    null
    // how many photographs that is: `{sure, all}`
  );
  const g = /* @__PURE__ */ U(() => e(i).join(",")), h = /* @__PURE__ */ U(() => e(u) !== "" && e(u).length < t.shortest), w = /* @__PURE__ */ U(() => er(e(l)) && e(i).length && !e(h) && (o || e(u))), k = (Z) => `${ft(Z)} ${Z === 1 ? "photo" : "photos"}`;
  zt(() => {
    const Z = e(g);
    if (m(d, null), !Z) return;
    let we = !0;
    return Wt.accountPhotos(Z).then(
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
      name: er(e(l)),
      people: e(i),
      unsure: e(c),
      ...e(u) && { password: e(u) }
    });
  }
  var y = vg(), S = f(y), T = v(f(S), 2);
  vl(T, !o);
  var A = v(S, 2), z = v(f(A), 2);
  bt(z, 21, () => t.people, (Z) => Z.id, (Z, we) => {
    const ce = /* @__PURE__ */ U(() => e(i).includes(e(we).id));
    var me = ug();
    let Je;
    var et = f(me), De = v(et), Oe = f(De);
    I(
      (Ze) => {
        fe(me, "aria-pressed", e(ce)), Je = Ve(me, 1, "svelte-1wjmhws", null, Je, { on: e(ce) }), C(et, e(we).name), C(Oe, Ze);
      },
      [
        () => ft(e(c) ? e(we).all : e(we).sure)
      ]
    ), X("click", me, () => b(e(we).id)), _(Z, me);
  });
  var E = v(z, 2), P = f(E), F = v(P, 2), j = f(F), O = v(E, 2), D = f(O);
  {
    var N = (Z) => {
      var we = hn("Choose one or more people. A photo is shown if any of them is in it.");
      _(Z, we);
    }, q = (Z) => {
      var we = dg(), ce = Ge(we), me = v(ce);
      I(
        (Je) => {
          C(ce, `They will see ${Je ?? ""}. `), fe(me, "href", `/?person=${e(g) ?? ""}`);
        },
        [
          () => k(e(c) ? e(d).all : e(d).sure)
        ]
      ), _(Z, we);
    }, B = (Z) => {
      var we = hn(" ");
      _(Z, we);
    };
    W(D, (Z) => {
      e(i).length ? e(d) ? Z(q, 1) : Z(B, -1) : Z(N);
    });
  }
  var te = v(A, 2), le = f(te), Q = f(le), se = v(le, 2), ge = f(se), G = v(ge, 2), K = v(te, 2);
  let ee;
  var V = f(K), be = v(K, 2);
  {
    var ye = (Z) => {
      var we = fg(), ce = f(we);
      I(() => C(ce, s())), _(Z, we);
    };
    W(be, (Z) => {
      s() && Z(ye);
    });
  }
  var ue = v(be, 2), ve = f(ue), pe = f(ve), qe = v(ve, 2);
  I(
    (Z) => {
      C(j, `Include matches that are less sure${Z ?? ""} `), C(Q, o ? "New password" : "Password"), fe(ge, "placeholder", o ? "Unchanged" : ""), ee = Ve(K, 1, "svelte-1wjmhws", null, ee, { failed: e(h) }), C(V, `At least ${t.shortest ?? ""} characters${o && e(u) ? ". It signs them out everywhere, until they use the new one" : ""}.`), ve.disabled = !e(w) || r(), C(pe, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${ft(e(d).all - e(d).sure)} more` : ""
    ]
  ), Ot("submit", y, p), ms(T, () => e(l), (Z) => m(l, Z)), ih(P, () => e(c), (Z) => m(c, Z)), ms(ge, () => e(u), (Z) => m(u, Z)), X("click", G, () => m(u, bc(), !0)), X("click", qe, function(...Z) {
    t.oncancel?.apply(this, Z);
  }), _(n, y), Dt();
}
Bt(["click"]);
var hg = /* @__PURE__ */ M('<p class="ended svelte-9lrgvc"> </p>'), gg = /* @__PURE__ */ M('<div role="status"><!></div>'), pg = /* @__PURE__ */ M('<p class="failed svelte-9lrgvc" role="alert"> </p>'), mg = /* @__PURE__ */ M('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To see what they see, press View beside their name. There is no need to sign in as them, which would remove the photos kept on this device.</p></section>'), wg = /* @__PURE__ */ M('<p class="svelte-9lrgvc">Loading…</p>'), _g = /* @__PURE__ */ M('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), bg = /* @__PURE__ */ M("<button>New account</button>"), yg = /* @__PURE__ */ M('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!>', 1), xg = /* @__PURE__ */ M('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>View</button> <button>Change</button> <button>Remove</button></div> <!> <!>', 1), kg = /* @__PURE__ */ M('<li class="svelte-9lrgvc"><!></li>'), Sg = /* @__PURE__ */ M(
  `<!> <ul class="svelte-9lrgvc"><li class="svelte-9lrgvc"><div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc">You</strong><span class="svelte-9lrgvc">All your photos</span></div></div> <!> <!></li> <!></ul> <p class="after svelte-9lrgvc">A device you sign out can no longer load anything from the gallery. The photos it keeps are locked the next
      time it reaches the gallery. Until then, someone who can unlock the device can still see those.</p>`,
  1
), Mg = /* @__PURE__ */ M('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function Eg(n, t) {
  It(t, !0);
  const a = (N, q = Qt) => {
    var B = gg(), te = f(B);
    {
      var le = (Q) => {
        var se = hg(), ge = f(se);
        I(() => C(ge, e(u).said)), _(Q, se);
      };
      W(te, (Q) => {
        e(u)?.id === q() && Q(le);
      });
    }
    _(N, B);
  };
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(""), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), c = /* @__PURE__ */ J(!1), u = /* @__PURE__ */ J(null);
  const d = (N) => `${ft(N)} ${N === 1 ? "photo" : "photos"}`, g = location.origin;
  yn(async () => {
    try {
      m(r, await Wt.accounts());
    } catch (N) {
      m(s, xc(N, 0), !0);
    }
  });
  async function h(N) {
    if (e(o)) return !1;
    m(o, !0), m(s, "");
    try {
      return m(r, await Wt.account(N)), !0;
    } catch (q) {
      return m(s, xc(q, e(r).shortest), !0), !1;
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
  async function p(N, q) {
    if (m(u, null), !await h({
      action: "sign-out",
      ...q ? { session: q.id } : N && { id: N.id }
    })) return;
    const B = q ? q.device || "The device" : N ? `${N.name}, on every device,` : "Every other device", te = N ? "Their password still works. To keep them out, change it or remove the account." : "Your password still works. If somebody else may know it, change it on your computer.";
    m(u, { id: N?.id ?? "", said: `${B} is signed out. ${te}` });
  }
  async function y() {
    try {
      await navigator.clipboard.writeText(eg(g, e(i).password)), m(c, !0);
    } catch {
      m(s, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var S = Mg(), T = Ge(S);
  Ao(T, { title: "Accounts" });
  var A = v(T, 2), z = f(A);
  {
    var E = (N) => {
      var q = pg(), B = f(q);
      I(() => C(B, e(s))), _(N, q);
    };
    W(z, (N) => {
      e(s) && !e(l) && N(E);
    });
  }
  var P = v(z, 2);
  {
    var F = (N) => {
      var q = mg(), B = f(q), te = f(B), le = v(B, 4), Q = v(f(le), 2), se = f(Q), ge = v(Q, 4), G = f(ge), K = v(le, 2), ee = f(K), V = f(ee), be = v(ee, 2);
      I(() => {
        C(te, `${e(i).name ?? ""} can sign in now`), C(se, g), C(G, e(i).password), C(V, e(c) ? "Copied" : "Copy both");
      }), X("click", ee, y), X("click", be, () => m(i, null)), _(N, q);
    };
    W(P, (N) => {
      e(i) && N(F);
    });
  }
  var j = v(P, 2);
  {
    var O = (N) => {
      var q = na(), B = Ge(q);
      {
        var te = (le) => {
          var Q = wg();
          _(le, Q);
        };
        W(B, (le) => {
          e(s) || le(te);
        });
      }
      _(N, q);
    }, D = (N) => {
      var q = Sg(), B = Ge(q);
      {
        var te = (ee) => {
          var V = _g();
          _(ee, V);
        }, le = (ee) => {
          var V = yg(), be = Ge(V), ye = v(f(be), 2);
          {
            var ue = (qe) => {
              var Z = bg();
              X("click", Z, () => k("new")), _(qe, Z);
            };
            W(ye, (qe) => {
              e(l) !== "new" && qe(ue);
            });
          }
          var ve = v(be, 4);
          {
            var pe = (qe) => {
              Ec(qe, {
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
            W(ve, (qe) => {
              e(l) === "new" && qe(pe);
            });
          }
          _(ee, V);
        };
        W(B, (ee) => {
          e(r).people.length ? ee(le, -1) : ee(te);
        });
      }
      var Q = v(B, 2), se = f(Q), ge = v(f(se), 2);
      kc(ge, {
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
      bt(K, 17, () => e(r).accounts, (ee) => ee.id, (ee, V) => {
        var be = kg(), ye = f(be);
        {
          var ue = (pe) => {
            Ec(pe, {
              get account() {
                return e(V);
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
          }, ve = (pe) => {
            var qe = xg(), Z = Ge(qe), we = f(Z), ce = f(we), me = f(ce), Je = v(ce, 2), et = f(Je), De = v(we, 2), Oe = v(De, 2), Ze = v(Oe, 2), Te = v(Z, 2);
            kc(Te, {
              get devices() {
                return e(V).devices;
              },
              get busy() {
                return e(o);
              },
              onend: (rt) => p(e(V), rt),
              onendall: () => p(e(V), null)
            });
            var Ye = v(Te, 2);
            a(Ye, () => e(V).id), I(
              (rt, wt) => {
                C(me, e(V).name), C(et, `${rt ?? ""} · ${wt ?? ""}`), Oe.disabled = e(o), Ze.disabled = e(o);
              },
              [
                () => Qh(e(V).people, e(r).people) || "Nobody who is still named",
                () => d(e(V).photos)
              ]
            ), X("click", De, () => location.assign(`/as/${e(V).id}/`)), X("click", Oe, () => k(e(V).id)), X("click", Ze, () => b(e(V))), _(pe, qe);
          };
          W(ye, (pe) => {
            e(l) === e(V).id ? pe(ue) : pe(ve, -1);
          });
        }
        _(ee, be);
      }), _(N, q);
    };
    W(j, (N) => {
      e(r) === null ? N(O) : N(D, -1);
    });
  }
  _(n, S), Dt();
}
Bt(["click"]);
const [Tg, Ag] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function wr(n, t = "long") {
  return (t === "long" ? Tg : Ag).format(ml(n));
}
const Rg = new Intl.DateTimeFormat(void 0, { month: "long" }), ji = new Intl.DateTimeFormat(void 0, { month: "short" }), Pg = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Rd = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function ml(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function zg(n) {
  return n ? { name: ji.format(ml(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function Og(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = ml(n);
  return {
    month: ji.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Rd.format(a)
  };
}
function Lg(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = ml(n), s = n.slice(0, 4), o = Pg.format(r), l = Rd.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Rg : ji).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Fi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Pd = "photos.days";
function Cg() {
  const n = localStorage.getItem(Pd);
  return Fi.some(({ value: t }) => t === n) ? n : "above";
}
function Ng(n) {
  return localStorage.setItem(Pd, n), n;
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
const Tc = 2e3, Pa = {
  status: () => ur(""),
  drives: () => ur("/drives"),
  shots: () => ur("/shots"),
  pick: () => ur("/pick", {}),
  scan: (n) => ur("/scan", n === void 0 ? {} : { source: n }),
  add: () => ur("/add", {}),
  stop: () => ur("/stop", {}),
  drop: () => ur("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += Tc)
      await ur("/choose", { [n]: t.slice(a, a + Tc) });
  }
}, ii = (n) => `/api/import/t/${n.s}.webp`, Ig = (n) => `/api/import/p/${n.s}.webp`, Dg = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, tl = (n) => Dg[n.hint], zd = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", ci = (n) => n ? wr(n) : "No reliable date";
function jg(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function wl(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const ui = (n, t, a = t + "s") => `${ft(n)} ${n === 1 ? t : a}`, di = (n, t) => [n && ui(n, "photo"), t && ui(t, "video")].filter(Boolean).join(" and ");
var Fg = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), Bg = /* @__PURE__ */ M("<section><!> <!></section>");
function Bi(n, t) {
  let a = re(t, "title", 3, ""), r = re(t, "middle", 3, !1);
  var s = Bg();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Fg(), g = f(d);
      I(() => C(g, a())), _(u, d);
    };
    W(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  To(c, () => t.children), zn(s, (u) => On?.(u)), I(() => o = Ve(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), _(n, s);
}
var Hg = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), qg = /* @__PURE__ */ $n('<path d="m15 25 6.5 6.5L34 18"></path>'), Ug = /* @__PURE__ */ $n('<path d="M24 14v13M24 33.5v.1"></path>'), Wg = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Yg = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Kg = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Gg = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), Vg = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), Xg = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), Jg = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function Zg(n, t) {
  It(t, !0);
  const a = (i) => {
    var c = Hg(), u = f(c);
    I(
      (d) => {
        fe(c, "title", t.batch.source), C(u, d);
      },
      [() => wl(t.batch.source)]
    ), _(i, c);
  }, r = /* @__PURE__ */ U(() => t.batch.summary), s = /* @__PURE__ */ U(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ U(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ U(() => [
    [
      "Added",
      di(e(r).photos, e(r).videos) || "Nothing new"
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
  Bi(n, {
    middle: !0,
    children: (i, c) => {
      var u = Jg(), d = Ge(u);
      let g;
      var h = v(f(d));
      {
        var w = (F) => {
          var j = qg();
          _(F, j);
        }, k = (F) => {
          var j = Ug();
          _(F, j);
        };
        W(h, (F) => {
          e(r).complete ? F(w) : F(k, -1);
        });
      }
      var b = v(d, 2);
      {
        var p = (F) => {
          var j = Wg(), O = v(Ge(j), 2), D = v(f(O));
          a(D), _(F, j);
        }, y = (F) => {
          var j = Yg(), O = v(Ge(j), 2), D = f(O);
          a(D), _(F, j);
        }, S = (F) => {
          var j = Vg(), O = v(Ge(j), 2), D = f(O), N = v(D);
          a(N);
          var q = v(N), B = v(O, 2), te = f(B);
          bt(te, 17, () => e(r).problems, (se) => se.name + se.why, (se, ge) => {
            var G = Kg(), K = f(G), ee = f(K), V = v(K, 2), be = f(V);
            I(() => {
              C(ee, e(ge).name), C(be, e(ge).why);
            }), _(se, G);
          });
          var le = v(te, 2);
          {
            var Q = (se) => {
              var ge = Gg(), G = f(ge);
              I((K) => C(G, `and ${K ?? ""} more`), [
                () => ft(e(r).problem_count - e(r).problems.length)
              ]), _(se, ge);
            };
            W(le, (se) => {
              e(r).problem_count > e(r).problems.length && se(Q);
            });
          }
          I(
            (se) => {
              C(D, `${se ?? ""} in `), C(q, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ui(e(r).problem_count, "file")]
          ), _(F, j);
        };
        W(b, (F) => {
          e(r).complete ? F(p) : e(r).checked ? F(S, -1) : F(y, 1);
        });
      }
      var T = v(b, 2);
      bt(T, 21, () => e(l), ([F, j]) => F, (F, j) => {
        var O = /* @__PURE__ */ U(() => ds(e(j), 2));
        let D = () => e(O)[0], N = () => e(O)[1];
        var q = Xg(), B = f(q), te = f(B), le = v(B), Q = f(le);
        I(() => {
          C(te, D()), C(Q, N());
        }), _(F, q);
      });
      var A = v(T, 2), z = f(A), E = v(z, 2), P = f(E);
      I(() => {
        g = Ve(d, 0, "mark svelte-7wjaef", null, g, { bad: !e(r).complete }), C(P, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), X("click", z, function(...F) {
        t.onread?.apply(this, F);
      }), X("click", E, () => {
        t.onread(), location.assign("/");
      }), _(i, u);
    },
    $$slots: { default: !0 }
  }), Dt();
}
Bt(["click"]);
const ta = (
  /** @type {any} */
  globalThis.photosApp ?? null
), ss = [];
ta && addEventListener("photosback", () => {
  const n = ss.pop();
  ta.over(ss.length), n?.();
});
function Qg(n) {
  const t = () => n();
  return ss.push(t), ta.over(ss.length), () => {
    const a = ss.indexOf(t);
    a < 0 || (ss.splice(a, 1), ta.over(ss.length));
  };
}
function _o(n) {
  if (ta) return Qg(n);
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const $g = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function _l(n) {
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
  const o = no(s), l = o.indexOf(t);
  let i;
  if (n.key === "Home") i = o[0];
  else if (n.key === "End") i = o[o.length - 1];
  else {
    const [c, u] = $g[n.key] ?? [];
    if (!c) return;
    const d = t.closest("[data-row]");
    if (d && c === "x") i = no(d)[no(d).indexOf(t) + u];
    else if (d) {
      const g = no(d);
      i = o[o.indexOf(u > 0 ? g[g.length - 1] : g[0]) + u];
    } else if (c === (getComputedStyle(s).flexDirection === "row" ? "x" : "y"))
      i = o[l + u];
    else {
      const g = [...a.querySelectorAll("[data-col]")], h = g[g.indexOf(s) + u], w = h ? no(h) : [];
      i = w.find((k) => k.dataset.current === "true") ?? w[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function no(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function nl(n, { duration: t = 170 } = {}) {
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
var ep = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), tp = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Hi(n, t) {
  It(t, !0);
  let a = re(t, "items", 19, () => []), r = re(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ J(null), o = /* @__PURE__ */ J(0), l = /* @__PURE__ */ J(0);
  zt(() => {
    m(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), m(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), yn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), yn(() => _o(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = tp();
  Ot("pointerdown", bn, (d) => e(s) && !e(s).contains(d.target) && r()()), Ot("scroll", bn, () => r()()), Ot("blur", bn, () => r()()), Ot("keydown", bn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  bt(c, 21, a, (d) => d.label, (d, g) => {
    var h = ep(), w = f(h), k = f(w);
    I(() => C(k, e(g).label)), X("click", h, () => i(e(g))), _(d, h);
  }), Vn(c, (d) => m(s, d), () => e(s)), zn(c, (d) => On?.(d)), I(() => u = Xt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), X("keydown", c, function(...d) {
    _l?.apply(this, d);
  }), X("contextmenu", c, (d) => d.preventDefault()), Sa(1, c, () => nl, () => ({ duration: 140 })), Sa(2, c, () => nl, () => ({ duration: 90 })), _(n, c), Dt();
}
Bt(["keydown", "contextmenu", "click"]);
var np = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), ap = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function zl(n, t) {
  It(t, !0);
  let a = re(t, "no", 3, "Keep reviewing"), r = re(t, "lasting", 3, !1), s = /* @__PURE__ */ J(void 0);
  zt(() => {
    e(s).showModal(), e(s).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var o = ap(), l = f(o), i = f(l), c = f(i), u = v(i, 2);
  To(u, () => t.children);
  var d = v(u, 2), g = f(d);
  {
    var h = (p) => {
      var y = np(), S = f(y);
      I(() => C(S, a())), X("click", y, function(...T) {
        t.onno?.apply(this, T);
      }), _(p, y);
    };
    W(g, (p) => {
      a() && p(h);
    });
  }
  var w = v(g, 2);
  let k;
  var b = f(w);
  zn(o, (p) => On?.(p)), Vn(o, (p) => m(s, p), () => e(s)), I(() => {
    fe(o, "aria-label", t.title), C(c, t.title), k = Ve(w, 1, "menu svelte-boz1c", null, k, { go: !r(), lasting: r() }), C(b, t.yes);
  }), Ot("cancel", o, (p) => {
    p.preventDefault(), t.onno();
  }), X("click", o, (p) => p.target === e(s) && t.onno()), X("keydown", o, (p) => p.stopPropagation()), X("click", w, function(...p) {
    t.onyes?.apply(this, p);
  }), _(n, o), Dt();
}
Bt(["click", "keydown"]);
const $r = 236, rp = 300, Rs = 6, Uo = 8, fi = 12, sp = 42, Ac = 58, Od = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function Ld(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: zd(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function op(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = Rc(a, s, r, t)), s = [];
  }, l = Ld(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((g) => g.index ?? []));
    a.push({ day: i, top: r, height: Ac, indices: u }), r += Ac;
    for (const d of c) {
      const g = { unit: d, items: d.items, first: !0, last: !0 };
      if (es([g], t) < $r * 0.8) {
        o();
        const k = [[]];
        for (const p of d.items)
          es([{ unit: d, items: k.at(-1) }], t) <= $r && k.push([]), k.at(-1).push(p);
        const b = es([{ unit: d, items: k[0] }], t);
        k.forEach((p, y) => {
          const S = y === k.length - 1;
          r = Rc(a, [{ unit: d, items: p, first: !y, last: S }], r, t, b);
        });
        continue;
      }
      const h = es(s, t), w = es([...s, g], t);
      s.length && w < $r && $r / w > h / $r && o(), s.push(g), es(s, t) <= $r && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Ls = (n) => n.unit.items.length > 1;
function Cd(n, t) {
  return Ls(n) || Ls(t) ? fi : Rs;
}
function es(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Rs * (s.items.length - 1) + (Ls(s) ? Uo * 2 : 0), o && (a -= Cd(n[o - 1], s));
    for (const l of s.items) r += Od(l);
  }), r ? a / r : 1 / 0;
}
function Rc(n, t, a, r, s = 0) {
  const o = es(t, r), l = s ? Math.min(o, s) : o <= rp ? o : $r, i = Math.round(l), c = t.some(Ls), { first: u, last: d } = t[0], g = c && u ? sp : 0, h = d ? Uo : Rs;
  c && n.at(-1)?.panels?.length === 0 && (a += fi - Rs);
  const w = [], k = [];
  let b = 0;
  t.forEach((y, S) => {
    S && (b += Cd(t[S - 1], y));
    const T = Math.round(b);
    if (Ls(y) && (b += Uo), y.items.forEach((A, z) => {
      z && (b += Rs);
      const E = Math.round(b);
      b += Od(A) * l, w.push({ index: A.index, twin: A.twin, x: E, y: g, w: Math.round(b) - E, h: i });
    }), Ls(y)) {
      b += Uo;
      const { g: A, size: z } = y.unit, E = s ? r : Math.round(b) - T;
      k.push({ g: A, size: z, x: T, w: E, h: g + i + h, label: u, last: d });
    }
  });
  const p = g + i + (c ? h : 0);
  return n.push({ top: a, height: p, tiles: w, panels: k }), a + p + (c ? d ? fi : 0 : Rs);
}
function lp(n, t, a) {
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
function ip(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function Ol(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const Wo = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function Nd(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const cp = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Pc(n, t, a, r = Nd(t)) {
  const s = t.filter((l) => Wo[n].has(l, r, a)), o = Ld(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function up(n) {
  try {
    const t = atob(n), a = t.charCodeAt(0) | t.charCodeAt(1) << 8 | t.charCodeAt(2) << 16;
    if (t.length < 3) return null;
    const r = (a & 63) / 63, s = (a >> 6 & 63) / 31.5 - 1, o = (a >> 12 & 63) / 31.5 - 1, l = r - 2 / 3 * s, i = (3 * r - l + o) / 2;
    return [i, i - o, l].map((c) => Math.min(1, Math.max(0, c)));
  } catch {
    return null;
  }
}
function qi(n) {
  try {
    const t = Uint8Array.from(atob(n), (N) => N.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, g = r >> 15, h = Math.max(3, g ? c ? 5 : 7 : r & 7), w = Math.max(3, g ? r & 7 : c ? 5 : 7);
    let k = c ? 6 : 5, b = 0;
    const p = (N, q, B) => {
      const te = [];
      for (let le = 0; le < q; le++)
        for (let Q = le ? 0 : 1; Q * q < N * (q - le); Q++) {
          const se = t[k + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          te.push((se / 7.5 - 1) * B);
        }
      return te;
    }, y = p(h, w, i), S = p(3, 3, u * 1.25), T = p(3, 3, d * 1.25), A = h / w, z = Math.max(1, Math.round(A > 1 ? 32 : 32 * A)), E = Math.max(1, Math.round(A > 1 ? 32 / A : 32)), P = document.createElement("canvas");
    P.width = z, P.height = E;
    const F = P.getContext("2d", { willReadFrequently: !0 }), j = F.createImageData(z, E), O = [], D = [];
    for (let N = 0, q = 0; N < E; N++)
      for (let B = 0; B < z; B++, q += 4) {
        let te = s, le = o, Q = l;
        for (let K = 0; K < h; K++) O[K] = Math.cos(Math.PI / z * (B + 0.5) * K);
        for (let K = 0; K < w; K++) D[K] = Math.cos(Math.PI / E * (N + 0.5) * K);
        for (let K = 0, ee = 0; K < w; K++)
          for (let V = K ? 0 : 1; V * w < h * (w - K); V++, ee++)
            te += y[ee] * O[V] * D[K] * 2;
        for (let K = 0, ee = 0; K < 3; K++)
          for (let V = K ? 0 : 1; V < 3 - K; V++, ee++) {
            const be = O[V] * D[K] * 2;
            le += S[ee] * be, Q += T[ee] * be;
          }
        const se = te - 2 / 3 * le, ge = (3 * te - se + Q) / 2, G = ge - Q;
        j.data[q] = Math.max(0, Math.min(255, Math.round(255 * ge))), j.data[q + 1] = Math.max(0, Math.min(255, Math.round(255 * G))), j.data[q + 2] = Math.max(0, Math.min(255, Math.round(255 * se))), j.data[q + 3] = 255;
      }
    return F.putImageData(j, 0, 0), P.toDataURL();
  } catch {
    return null;
  }
}
var dp = /* @__PURE__ */ M("<span> </span>"), fp = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), vp = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function hp(n, t) {
  It(t, !0);
  const a = /* @__PURE__ */ U(() => [
    t.best && "Best",
    tl(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = vp();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  bt(c, 20, () => e(a), (w) => w, (w, k) => {
    var b = dp();
    let p;
    var y = f(b);
    I(
      (S) => {
        p = Ve(b, 1, "svelte-1q5l86f", null, p, S), C(y, k);
      },
      [
        () => ({ best: k === "Best", hint: k === tl(t.shot) })
      ]
    ), _(w, b);
  });
  var u = v(c, 2), d = f(u);
  {
    var g = (w) => {
      var k = hn("Discard");
      _(w, k);
    }, h = (w) => {
      var k = fp(), b = Ge(k), p = f(b);
      I(() => C(p, t.shot.old ? "Turned down before" : "Discarded")), _(w, k);
    };
    W(d, (w) => {
      t.kept ? w(g) : w(h, -1);
    });
  }
  I(
    (w, k) => {
      s = Ve(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), fe(r, "data-shot", t.shot.s), fe(r, "data-at", t.box.index), o = Xt(r, "", o, w), fe(l, "aria-label", t.shot.files[0]), fe(i, "src", k), fe(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
    },
    [
      () => ({
        left: `${t.box.x ?? ""}px`,
        top: `${t.box.y ?? ""}px`,
        width: `${t.box.w ?? ""}px`,
        height: `${t.box.h ?? ""}px`,
        "background-image": t.shot.th ? `url(${qi(t.shot.th)})` : null
      }),
      () => ii(t.shot)
    ]
  ), X("contextmenu", r, function(...w) {
    t.onmenu?.apply(this, w);
  }), X("click", l, function(...w) {
    t.onopen?.apply(this, w);
  }), X("click", u, function(...w) {
    t.onflip?.apply(this, w);
  }), _(n, r), Dt();
}
Bt(["contextmenu", "click"]);
var gp = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), pp = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), mp = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), wp = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), _p = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), bp = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), yp = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), xp = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), kp = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Sp(n, t) {
  It(t, !0);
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
  var h = kp(), w = f(h), k = f(w), b = f(k), p = v(k, 2), y = f(p), S = v(p, 2);
  {
    var T = (ce) => {
      var me = gp(), Je = f(me);
      I((et) => C(Je, et), [() => tl(e(r))]), _(ce, me);
    }, A = /* @__PURE__ */ U(() => tl(e(r)));
    W(S, (ce) => {
      e(A) && ce(T);
    });
  }
  var z = v(S, 4), E = f(z), P = v(z, 2);
  zn(P, (ce) => On?.(ce));
  var F = v(w, 2), j = f(F);
  zn(j, (ce) => On?.(ce));
  var O = v(j, 2);
  let D;
  var N = f(O);
  bt(N, 21, () => e(l), ({ item: ce, at: me }) => ce.s, (ce, me) => {
    let Je = () => e(me).item, et = () => e(me).at;
    const De = /* @__PURE__ */ U(() => u(Je()));
    var Oe = pp();
    let Ze, Te;
    I(
      (Ye, rt) => {
        fe(Oe, "src", Ye), Ze = Ve(Oe, 1, "svelte-nogjv9", null, Ze, { now: et() === t.index }), Te = Xt(Oe, "", Te, rt);
      },
      [
        () => Ig(Je()),
        () => ({
          width: `${e(De).w ?? ""}px`,
          height: `${e(De).h ?? ""}px`,
          "background-image": `url(${ii(Je()) ?? ""})`
        })
      ]
    ), _(ce, Oe);
  });
  var q = v(N, 2);
  {
    var B = (ce) => {
      var me = mp();
      _(ce, me);
    };
    W(q, (ce) => {
      e(s) && ce(B);
    });
  }
  var te = v(O, 2);
  {
    var le = (ce) => {
      const me = /* @__PURE__ */ U(() => u(e(s)));
      var Je = wp(), et = f(Je), De = f(et);
      let Oe;
      var Ze = v(et, 2), Te = f(Ze);
      I(
        (Ye) => {
          fe(De, "src", `/d/${e(s).s ?? ""}.webp?now`), Oe = Xt(De, "", Oe, {
            width: `${e(me).w ?? ""}px`,
            height: `${e(me).h ?? ""}px`
          }), C(Te, `Already in your library${Ye ?? ""}`);
        },
        [
          () => e(s).t ? `, ${ci(e(s).t.slice(0, 10))}` : ""
        ]
      ), _(ce, Je);
    };
    W(te, (ce) => {
      e(s) && ce(le);
    });
  }
  var Q = v(te, 2);
  zn(Q, (ce) => On?.(ce));
  var se = v(F, 2), ge = f(se);
  bt(ge, 21, () => e(o), ({ item: ce, at: me }) => ce.s, (ce, me) => {
    let Je = () => e(me).item, et = () => e(me).at;
    var De = _p();
    let Oe;
    var Ze = f(De);
    I(
      (Te) => {
        Oe = Ve(De, 1, "small svelte-nogjv9", null, Oe, {
          now: et() === t.index,
          out: !t.kept[Je().s],
          linked: et() > 0 && t.members[et() - 1].g === Je().g
        }), fe(De, "aria-label", Je().files[0]), fe(Ze, "src", Te);
      },
      [() => ii(Je())]
    ), X("click", De, () => t.ongo(et() - t.index)), _(ce, De);
  }), Vn(ge, (ce) => m(g, ce), () => e(g));
  var G = v(ge, 2), K = f(G);
  {
    var ee = (ce) => {
      var me = yp(), Je = f(me);
      {
        var et = (Oe) => {
          var Ze = bp(), Te = v(Ge(Ze));
          I(() => C(Te, ` of ${t.group.length ?? ""}`)), _(Oe, Ze);
        }, De = (Oe) => {
          var Ze = hn();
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
  var V = v(K, 2);
  let be;
  var ye = f(V), ue = v(V, 2), ve = f(ue), pe = v(ve), qe = f(pe), Z = v(ue, 2);
  {
    var we = (ce) => {
      var me = xp();
      X("click", me, function(...Je) {
        t.onbest?.apply(this, Je);
      }), _(ce, me);
    };
    W(Z, (ce) => {
      t.group.length > 1 && ce(we);
    });
  }
  zn(G, (ce) => On?.(ce)), Vn(h, (ce) => m(d, ce), () => e(d)), I(
    (ce, me, Je, et) => {
      fe(h, "aria-label", e(r).files[0]), C(b, ce), C(y, `${me ?? ""}${Je ?? ""} · ${et ?? ""}`), C(E, `${t.index + 1} of ${t.members.length ?? ""}`), j.disabled = t.index === 0, D = Ve(O, 1, "svelte-nogjv9", null, D, { out: !t.kept[e(r).s] }), Q.disabled = t.index === t.members.length - 1, be = Ve(V, 1, "state svelte-nogjv9", null, be, { gone: !t.kept[e(r).s] }), C(ye, t.kept[e(r).s] ? "Keeping" : "Discarded"), C(ve, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), C(qe, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => ci(zd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => aa(e(r).bytes)
    ]
  ), Ot("cancel", h, (ce) => {
    ce.preventDefault(), t.onclose();
  }), Ot("wheel", h, (ce) => ce.preventDefault()), X("click", P, function(...ce) {
    t.onclose?.apply(this, ce);
  }), X("click", j, () => t.ongo(-1)), Dr(N, "clientWidth", (ce) => m(i, ce)), Dr(N, "clientHeight", (ce) => m(c, ce)), X("click", Q, () => t.ongo(1)), X("click", ue, function(...ce) {
    t.onflip?.apply(this, ce);
  }), _(n, h), Dt();
}
Bt(["click"]);
var Mp = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Ep = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), Tp = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Ap = /* @__PURE__ */ M("<div><!></div>"), Rp = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Pp = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), zp = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Op = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), Lp = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), Cp = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), zc = /* @__PURE__ */ M("<li> </li>"), Np = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Ip = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Dp = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), jp = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Fp = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Bp = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Hp(n, t) {
  It(t, !0);
  let a = re(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ J([]), o = /* @__PURE__ */ J(Ht({})), l = /* @__PURE__ */ J(!1), i = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J("all"), u = /* @__PURE__ */ J([]), d = /* @__PURE__ */ J(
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
  ), y = /* @__PURE__ */ J(0), S = /* @__PURE__ */ J(0), T = /* @__PURE__ */ J(800), A = /* @__PURE__ */ J(56);
  const z = /* @__PURE__ */ U(() => Nd(e(s))), E = /* @__PURE__ */ U(() => new Set([...e(z).values()].filter((ie) => ie.length > 1).map((ie) => Ol(ie).s))), P = /* @__PURE__ */ U(() => op(e(u), e(y))), F = /* @__PURE__ */ U(() => e(P).rows.filter((ie) => ie.top + ie.height > e(S) - r && ie.top < e(S) + e(T) + r)), j = /* @__PURE__ */ U(() => {
    const ie = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ne of e(s))
      e(o)[ne.s] ? (ie.keeping += 1, ie.bytes += ne.bytes, ne.k === "video" && (ie.videos += 1)) : ne.old || (ie.discarding += 1);
    return ie;
  }), O = /* @__PURE__ */ U(() => di(e(j).keeping - e(j).videos, e(j).videos)), D = /* @__PURE__ */ U(() => Object.keys(Wo).map((ie) => [
    ie,
    e(s).reduce((ne, Ae) => ne + (Wo[ie].has(Ae, e(z), e(o)) ? 1 : 0), 0)
  ]));
  async function N() {
    try {
      m(s, cp((await Pa.shots()).shots)), m(o, Object.fromEntries(e(s).map((ie) => [ie.s, ie.keep])), !0), e(l) ? m(u, Pc(e(c), e(s), e(o))) : await le(B.view ?? e(c)), m(l, !0);
    } catch (ie) {
      m(i, ie.message, !0);
    }
  }
  const q = "photos.import.places";
  let B = {};
  const te = () => {
    e(l) && (B = {
      ...B,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(q, JSON.stringify(B)));
  };
  yn(() => {
    const ie = JSON.parse(sessionStorage.getItem(q) ?? "{}");
    ie.of === t.batch.created_at && (B = ie), N();
  });
  async function le(ie) {
    te();
    const ne = ie === e(c) && e(l) ? 0 : B[ie] ?? 0;
    m(c, ie, !0), m(u, Pc(ie, e(s), e(o), e(z))), m(d, 0), m(g, h = !1, !0), await Ir(), scrollTo(0, ne);
  }
  let Q = Promise.resolve();
  function se(ie) {
    for (const [ne, Ae] of ie) e(o)[ne] = Ae;
    Q = Q.then(async () => {
      try {
        for (const ne of [!0, !1]) {
          const Ae = ie.filter((je) => je[1] === ne).map((je) => je[0]);
          Ae.length && await Pa.choose(ne ? "keep" : "discard", Ae);
        }
        m(i, "");
      } catch (ne) {
        await N(), m(i, `That was not saved. ${ne.message}`);
      }
    });
  }
  function ge(ie) {
    const ne = ie.filter(([Ae, je]) => e(o)[Ae.s] !== je).map(([Ae, je]) => [Ae.s, je]);
    return ne.length ? (m(b, [
      ...e(b),
      ne.map(([Ae, je]) => [Ae, !je])
    ]), se(ne), !0) : !1;
  }
  function G() {
    const ie = e(b).at(-1);
    if (!ie) return;
    m(b, e(b).slice(0, -1)), se(ie);
    const ne = e(u).findIndex((Ae) => Ae.s === ie[0][0]);
    ne >= 0 && ye(ne);
  }
  const K = (ie, ne) => ge(e(z).get(ie).map((Ae) => [Ae, ne]));
  function ee(ie) {
    const ne = Ol(e(z).get(ie));
    ge(e(z).get(ie).map((Ae) => [Ae, Ae === ne])), e(w) && e(u).includes(ne) && ye(e(u).indexOf(ne));
  }
  function V(ie) {
    m(d, ie, !0), h = m(w, !0);
  }
  function be(ie) {
    const ne = [
      { label: "Open", run: () => V(e(u).indexOf(ie)) },
      {
        label: e(o)[ie.s] ? "Discard" : "Keep",
        run: () => ge([[ie, !e(o)[ie.s]]])
      }
    ];
    return e(z).get(ie.g).length < 2 ? ne : [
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
    m(d, Math.min(Math.max(ie, 0), e(u).length - 1), !0), m(g, h = !0, !0), e(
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
  function ve() {
    const ie = ue(e(d)), ne = ie && ie.top + e(A) + 30 - scrollY;
    return h && ie && ne + ie.height > e(A) && ne < innerHeight;
  }
  function pe(ie) {
    if (!ie.movementX && !ie.movementY) return;
    const ne = ie.target.closest("[data-shot]");
    ne && (m(d, Number(ne.dataset.at), !0), h = !0, m(g, !1));
  }
  function qe(ie) {
    if (e(k) || e(p) || !e(u).length || ie.altKey || ie.metaKey) return;
    const ne = ie.key.length === 1 ? ie.key.toLowerCase() : ie.key, Ae = e(u)[e(d)];
    if (ie.ctrlKey) {
      if (ne !== "z") return;
      G();
    } else if (ne === "Escape") m(w, !1);
    else if (ne === "?") m(k, "keys");
    else if (ne === "u") G();
    else {
      if ((ne === "Enter" || ne === " ") && ie.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (Z.has(ne)) {
        if (!e(w) && !ve()) ye(ce());
        else if (e(w) && (ne === "ArrowUp" || ne === "ArrowDown"))
          ye(ip(e(u), e(d), ne === "ArrowDown" ? 1 : -1));
        else if (ne.startsWith("Arrow")) ye(lp(e(P).rows, e(d), ne));
        else if (ne === "Enter" || ne === " ")
          m(w, !e(w)), m(g, !0);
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
    !e(w) && !ie.ctrlKey && ne.length === 1 && m(g, h, !0), ie.preventDefault();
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
    return di(ie.length - ne, ne);
  }
  function ce() {
    return e(P).rows.find((ne) => ne.tiles?.some((Ae) => Ae.index !== void 0) && ne.top >= scrollY)?.tiles.find((ne) => ne.index !== void 0).index ?? 0;
  }
  function me(ie) {
    const ne = e(z).get(ie.g), Ae = ne.filter((it) => e(o)[it.s]), je = ie.size < ne.length ? `${ie.size} of ${ne.length} alike` : `${ne.length} alike`;
    return {
      several: ne.length > 1,
      says: ne.length > 1 ? je : "Like one you have",
      twin: ne.length > 1 && ne.some((it) => it.twin) ? "and like one you have" : "",
      keeping: Ae.length < ne.length ? `keeping ${Ae.length ? ft(Ae.length) : "none"}` : "",
      best: Ae.length === 1 && Ae[0] === Ol(ne),
      all: Ae.length === ne.length,
      none: !Ae.length
    };
  }
  var Je = Bp();
  Ot("keydown", bn, qe), Ot("pagehide", bn, te);
  var et = Ge(Je);
  Ao(et, {
    wide: !0,
    get height() {
      return e(A);
    },
    set height(ie) {
      m(A, ie, !0);
    },
    children: (ie, ne) => {
      var Ae = na(), je = Ge(Ae);
      bt(je, 17, () => e(D), ([it, yt]) => it, (it, yt) => {
        var Be = /* @__PURE__ */ U(() => ds(e(yt), 2));
        let Le = () => e(Be)[0], ct = () => e(Be)[1];
        var ht = na(), kt = Ge(ht);
        {
          var gt = ($) => {
            var ke = Mp();
            let He;
            var tt = f(ke), pt = v(tt), mt = f(pt);
            I(
              (ut) => {
                He = Ve(ke, 1, "menu", null, He, { on: e(c) === Le() }), fe(ke, "aria-pressed", e(c) === Le()), C(tt, `${Wo[Le()].label ?? ""} `), C(mt, ut);
              },
              [() => ft(ct())]
            ), X("click", ke, () => le(Le())), _($, ke);
          };
          W(kt, ($) => {
            (ct() || Le() === "all" || Le() === e(c)) && $(gt);
          });
        }
        _(it, ht);
      }), _(ie, Ae);
    },
    $$slots: { default: !0 }
  });
  var De = v(et, 2);
  let Oe;
  var Ze = f(De);
  let Te;
  bt(Ze, 21, () => e(F), (ie) => ie.top, (ie, ne) => {
    var Ae = na(), je = Ge(Ae);
    {
      var it = (Be) => {
        var Le = Pp();
        let ct;
        var ht = f(Le);
        bt(ht, 17, () => e(ne).panels, (gt) => gt.x, (gt, $) => {
          var ke = Ap();
          let He, tt;
          var pt = f(ke);
          {
            var mt = (ut) => {
              const At = /* @__PURE__ */ U(() => me(e($)));
              var Ce = Tp(), vt = Ge(Ce), jt = f(vt), Pt = f(jt), xt = v(jt, 2);
              {
                var Gt = (Ne) => {
                  var Xe = hn();
                  I(($e) => C(Xe, $e), [
                    () => [e(At).twin, e(At).keeping].filter(Boolean).join(", ")
                  ]), _(Ne, Xe);
                };
                W(xt, (Ne) => {
                  e($).w > 480 && Ne(Gt);
                });
              }
              var Se = v(vt, 2);
              {
                var Ee = (Ne) => {
                  var Xe = Ep(), $e = Ge(Xe), at = v($e, 2), lt = v(at, 2);
                  I(() => {
                    $e.disabled = e(At).best, at.disabled = e(At).all, lt.disabled = e(At).none;
                  }), X("click", $e, () => ee(e($).g)), X("click", at, () => K(e($).g, !0)), X("click", lt, () => K(e($).g, !1)), _(Ne, Xe);
                };
                W(Se, (Ne) => {
                  e(At).several && Ne(Ee);
                });
              }
              I(() => C(Pt, e(At).says)), _(ut, Ce);
            };
            W(pt, (ut) => {
              e($).label && ut(mt);
            });
          }
          I(() => {
            He = Ve(ke, 1, "panel svelte-1bn1j5r", null, He, { first: e($).label, last: e($).last }), tt = Xt(ke, "", tt, {
              left: `${e($).x ?? ""}px`,
              width: `${e($).w ?? ""}px`,
              height: `${e($).h ?? ""}px`
            });
          }), _(gt, ke);
        });
        var kt = v(ht, 2);
        bt(kt, 17, () => e(ne).tiles, (gt) => gt.twin ? `twin ${gt.x}` : e(u)[gt.index].s, (gt, $) => {
          var ke = na(), He = Ge(ke);
          {
            var tt = (mt) => {
              var ut = Rp();
              let At;
              var Ce = f(ut);
              I(() => {
                At = Xt(ut, "", At, {
                  left: `${e($).x ?? ""}px`,
                  top: `${e($).y ?? ""}px`,
                  width: `${e($).w ?? ""}px`,
                  height: `${e($).h ?? ""}px`
                }), fe(Ce, "src", `/t/${e($).twin.s ?? ""}.webp?now`);
              }), _(mt, ut);
            }, pt = (mt) => {
              const ut = /* @__PURE__ */ U(() => e(u)[e($).index]);
              {
                let At = /* @__PURE__ */ U(() => e(E).has(e(ut).s)), Ce = /* @__PURE__ */ U(() => e(g) && e(d) === e($).index);
                hp(mt, {
                  get shot() {
                    return e(ut);
                  },
                  get box() {
                    return e($);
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
                  onopen: () => V(e($).index),
                  onflip: () => ge([[e(ut), !e(o)[e(ut).s]]]),
                  onmenu: (vt) => {
                    vt.preventDefault(), m(d, e($).index, !0), m(p, { x: vt.clientX, y: vt.clientY, shot: e(ut) });
                  }
                });
              }
            };
            W(He, (mt) => {
              e($).twin ? mt(tt) : mt(pt, -1);
            });
          }
          _(gt, ke);
        }), I(() => ct = Xt(Le, "", ct, {
          top: `${e(ne).top ?? ""}px`,
          height: `${e(ne).height ?? ""}px`
        })), _(Be, Le);
      }, yt = (Be) => {
        var Le = zp();
        let ct;
        var ht = f(Le), kt = v(ht), gt = f(kt);
        I(
          ($, ke) => {
            ct = Xt(Le, "", ct, { top: `${e(ne).top ?? ""}px` }), C(ht, `${$ ?? ""} `), C(gt, ke);
          },
          [
            () => ci(e(ne).day),
            () => we(e(ne).indices)
          ]
        ), _(Be, Le);
      };
      W(je, (Be) => {
        e(ne).tiles ? Be(it) : Be(yt, -1);
      });
    }
    _(ie, Ae);
  });
  var Ye = v(Ze, 2);
  {
    var rt = (ie) => {
      var ne = Op(), Ae = f(ne);
      I(() => C(Ae, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), _(ie, ne);
    };
    W(Ye, (ie) => {
      e(l) && !e(u).length && ie(rt);
    });
  }
  var wt = v(De, 2);
  {
    var Ie = (ie) => {
      var ne = Cp(), Ae = f(ne);
      {
        var je = (mt) => {
          var ut = Lp(), At = f(ut);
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
      var gt = f(ht), $ = v(yt, 2), ke = v($, 2), He = v(ke, 2), tt = v(He, 2), pt = f(tt);
      zn(it, (mt) => On?.(mt)), I(
        (mt, ut, At) => {
          Be = Xt(yt, "", Be, mt), C(ct, ut), kt = Ve(ht, 1, "svelte-1bn1j5r", null, kt, { some: e(j).discarding }), C(gt, At), He.disabled = !e(b).length, tt.disabled = !e(l), C(pt, e(O) ? `Add ${e(O)}` : "Finish");
        },
        [
          () => ({ "--digits": `${ft(e(s).length).length ?? ""}ch` }),
          () => ft(e(j).keeping),
          () => ft(e(j).discarding)
        ]
      ), X("click", $, () => m(k, "cancel")), X("click", ke, () => m(k, "keys")), X("click", He, G), X("click", tt, () => m(k, "add")), _(ie, ne);
    };
    W(wt, (ie) => {
      (e(l) || e(i)) && ie(Ie);
    });
  }
  var Qe = v(wt, 2);
  {
    var he = (ie) => {
      {
        let ne = /* @__PURE__ */ U(() => be(e(p).shot));
        Hi(ie, {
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
    W(Qe, (ie) => {
      e(p) && ie(he);
    });
  }
  var xe = v(Qe, 2);
  {
    var Re = (ie) => {
      const ne = /* @__PURE__ */ U(() => e(z).get(e(u)[e(d)].g));
      {
        let Ae = /* @__PURE__ */ U(() => e(E).has(e(u)[e(d)].s));
        Sp(ie, {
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
    W(xe, (ie) => {
      e(w) && e(u)[e(d)] && ie(Re);
    });
  }
  var Ue = v(xe, 2);
  {
    var nt = (ie) => {
      {
        let ne = /* @__PURE__ */ U(() => e(O) ? `Add ${e(O)}?` : "Finish without adding any?"), Ae = /* @__PURE__ */ U(() => e(O) ? `Add ${e(O)}` : "Finish");
        zl(ie, {
          get title() {
            return e(ne);
          },
          get yes() {
            return e(Ae);
          },
          onno: () => m(k, ""),
          onyes: async () => {
            m(k, ""), await Q, t.onadd();
          },
          children: (je, it) => {
            var yt = Np(), Be = f(yt);
            {
              var Le = (ke) => {
                var He = zc(), tt = f(He);
                I((pt) => C(tt, `${pt ?? ""} will be copied into the library.`), [() => aa(e(j).bytes)]), _(ke, He);
              };
              W(Be, (ke) => {
                e(O) && ke(Le);
              });
            }
            var ct = v(Be, 2);
            {
              var ht = (ke) => {
                var He = zc(), tt = f(He);
                I((pt) => C(tt, `The ${pt ?? ""} discarded will be remembered as turned down.`), [() => ft(e(j).discarding)]), _(ke, He);
              };
              W(ct, (ke) => {
                e(j).discarding && ke(ht);
              });
            }
            var kt = v(ct, 2), gt = v(f(kt)), $ = f(gt);
            I(
              (ke) => {
                fe(gt, "title", t.batch.source), C($, ke);
              },
              [() => wl(t.batch.source)]
            ), _(je, yt);
          },
          $$slots: { default: !0 }
        });
      }
    }, _t = (ie) => {
      zl(ie, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => m(k, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (ne, Ae) => {
          var je = Ip();
          _(ne, je);
        },
        $$slots: { default: !0 }
      });
    }, Mt = (ie) => {
      zl(ie, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => m(k, ""),
        onyes: () => m(k, ""),
        children: (ne, Ae) => {
          var je = Fp(), it = Ge(je);
          bt(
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
              var Le = /* @__PURE__ */ U(() => ds(Be, 2));
              let ct = () => e(Le)[0], ht = () => e(Le)[1];
              var kt = jp(), gt = Ge(kt);
              bt(gt, 20, () => ct().split(" "), (He) => He, (He, tt) => {
                var pt = Dp(), mt = f(pt);
                I(() => C(mt, tt)), _(He, pt);
              });
              var $ = v(gt, 2), ke = f($);
              I(() => C(ke, ht())), _(yt, kt);
            }
          ), _(ne, je);
        },
        $$slots: { default: !0 }
      });
    };
    W(Ue, (ie) => {
      e(k) === "add" ? ie(nt) : e(k) === "cancel" ? ie(_t, 1) : e(k) === "keys" && ie(Mt, 2);
    });
  }
  I(() => {
    Oe = Xt(De, "", Oe, { "padding-top": `${e(A) + 30}px` }), Te = Xt(Ze, "", Te, { height: `${e(P).height ?? ""}px` });
  }), uh("y", () => e(S), (ie) => m(S, ie, !0)), yd("innerHeight", (ie) => m(T, ie, !0)), X("pointermove", Ze, pe), Dr(Ze, "clientWidth", (ie) => m(y, ie)), _(n, Je), Dt();
}
Bt(["click", "pointermove"]);
var qp = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Up = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), Wp = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), Yp = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Kp(n, t) {
  It(t, !0);
  let a = re(t, "error", 3, ""), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // until the first answer
  ), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(""), i = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J(void 0);
  async function u() {
    m(s, (await Pa.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  yn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    m(o, !0), m(i, "");
    try {
      const h = (await Pa.pick()).path;
      h && (m(r, h, !0), await Ir(), e(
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
  Bi(n, {
    title: "Where are the new photos?",
    children: (h, w) => {
      var k = Yp(), b = v(Ge(k), 2);
      bt(
        b,
        17,
        () => e(s) ?? [],
        (O) => O.path,
        (O, D) => {
          var N = qp(), q = v(f(N), 2), B = f(q), te = f(B), le = v(B, 2), Q = f(le), se = v(q, 2), ge = f(se);
          I(
            (G, K) => {
              N.disabled = !!e(l), fe(N, "title", e(D).path), C(te, e(D).label || "Card"), C(Q, `${G ?? ""} · ${K ?? ""} on it`), C(ge, e(l) === e(D).path ? "Starting…" : "Find new photos");
            },
            [
              () => wl(e(D).path, 40),
              () => aa(e(D).used)
            ]
          ), X("click", N, () => g(e(D).path)), _(O, N);
        },
        (O) => {
          var D = Up(), N = f(D);
          I(() => C(N, e(s) ? "Put a card in and it will show up here." : "")), _(O, D);
        }
      );
      var p = v(b, 2), y = v(f(p), 2), S = f(y);
      vl(S, !0);
      var T = v(S, 2), A = f(T), z = v(T, 2);
      let E;
      var P = f(z);
      Vn(z, (O) => m(c, O), () => e(c));
      var F = v(p, 2);
      {
        var j = (O) => {
          var D = Wp(), N = f(D);
          I(() => C(N, e(i) || a())), _(O, D);
        };
        W(F, (O) => {
          (e(i) || a()) && O(j);
        });
      }
      I(
        (O, D) => {
          fe(S, "title", e(r)), T.disabled = e(o), C(A, e(o) ? "Choosing…" : "Choose…"), E = Ve(z, 1, "menu", null, E, O), z.disabled = D, C(P, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Ot("submit", p, (O) => {
        O.preventDefault(), g(e(r));
      }), ms(S, () => e(r), (O) => m(r, O)), X("click", T, d), _(h, k);
    },
    $$slots: { default: !0 }
  }), Dt();
}
Bt(["click"]);
var Gp = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Vp = /* @__PURE__ */ $n('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), Xp = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), Jp = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), Zp = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), Qp = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), $p = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), e1 = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), t1 = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), n1 = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function a1(n, t) {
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
  ], s = /* @__PURE__ */ U(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ U(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ U(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ U(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ U(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (k) => e(c) ? aa(k) : ft(k), d = /* @__PURE__ */ U(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), g = /* @__PURE__ */ U(() => e(d) > 0.05 ? jg(e(l).left) : ""), h = /* @__PURE__ */ U(() => r.filter(([k]) => k === "new" || t.batch?.counts[k])), w = /* @__PURE__ */ U(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let k = /* @__PURE__ */ U(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Bi(n, {
      get title() {
        return e(k);
      },
      children: (b, p) => {
        var y = n1(), S = Ge(y), T = f(S), A = v(S, 2);
        {
          var z = (E) => {
            var P = t1(), F = Ge(P);
            wo(F, () => e(i), (G) => {
              var K = Gp();
              let ee;
              var V = f(K);
              let be;
              I(
                (ye) => {
                  ee = Ve(K, 1, "track svelte-1p70u5a", null, ee, { unknown: t.running && !e(d) }), fe(K, "aria-label", a[e(o)[e(i)]]), fe(K, "aria-valuenow", ye), be = Xt(V, "", be, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), _(G, K);
            });
            var j = v(F, 2), O = f(j), D = f(O), N = v(O, 2), q = f(N), B = v(j, 2);
            bt(B, 22, () => e(o), (G) => G, (G, K, ee) => {
              var V = Xp();
              let be;
              var ye = f(V), ue = f(ye);
              {
                var ve = (qe) => {
                  var Z = Vp();
                  _(qe, Z);
                };
                W(ue, (qe) => {
                  e(ee) < e(i) && qe(ve);
                });
              }
              var pe = v(ye);
              I(() => {
                fe(V, "aria-current", e(ee) === e(i) ? "step" : void 0), be = Ve(V, 1, "svelte-1p70u5a", null, be, {
                  done: e(ee) < e(i),
                  now: e(ee) === e(i),
                  still: !t.running
                }), C(pe, ` ${a[K] ?? ""}`);
              }), _(G, V);
            });
            var te = v(B, 2);
            {
              var le = (G) => {
                var K = Zp(), ee = f(K), V = f(ee), be = f(V), ye = v(V), ue = f(ye), ve = v(ee, 2);
                bt(ve, 17, () => e(h), ([pe, qe]) => pe, (pe, qe) => {
                  var Z = /* @__PURE__ */ U(() => ds(e(qe), 2));
                  let we = () => e(Z)[0], ce = () => e(Z)[1];
                  var me = Jp(), Je = f(me), et = f(Je), De = v(Je), Oe = f(De);
                  I(
                    (Ze) => {
                      Ve(me, 1, gl(we()), "svelte-1p70u5a"), C(et, Ze), C(Oe, ce());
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
                    () => t.batch?.files ? `, ${aa(t.batch.bytes)}` : ""
                  ]
                ), _(G, K);
              };
              W(te, (G) => {
                e(s) || G(le);
              });
            }
            var Q = v(te, 2);
            {
              var se = (G) => {
                var K = Qp(), ee = v(f(K), 2);
                X("click", ee, function(...V) {
                  t.onstop?.apply(this, V);
                }), _(G, K);
              }, ge = (G) => {
                var K = e1(), ee = f(K);
                let V;
                var be = f(ee), ye = v(ee, 2);
                {
                  var ue = (pe) => {
                    var qe = $p();
                    X("click", qe, function(...Z) {
                      t.oncancel?.apply(this, Z);
                    }), _(pe, qe);
                  };
                  W(ye, (pe) => {
                    e(s) || pe(ue);
                  });
                }
                var ve = v(ye, 2);
                I(
                  (pe) => {
                    V = Ve(ee, 1, "svelte-1p70u5a", null, V, pe), C(be, e(w));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(w)) })
                  ]
                ), X("click", ve, function(...pe) {
                  t.oncontinue?.apply(this, pe);
                }), _(G, K);
              };
              W(Q, (G) => {
                t.running ? G(se) : G(ge, -1);
              });
            }
            I(
              (G) => {
                C(D, `${G ?? ""} `), C(q, t.running ? e(g) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), _(E, P);
          };
          W(A, (E) => {
            t.running !== "drop" && E(z);
          });
        }
        I(
          (E) => {
            fe(S, "title", t.batch?.source), C(T, `${E ?? ""} `);
          },
          [
            () => t.batch ? wl(t.batch.source, 72) : ""
          ]
        ), _(b, y);
      },
      $$slots: { default: !0 }
    });
  }
  Dt();
}
Bt(["click"]);
var r1 = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), s1 = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), o1 = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function l1(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ J(Ht(localStorage.getItem(s)));
  const l = /* @__PURE__ */ U(() => e(a)?.batch ?? null), i = /* @__PURE__ */ U(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      m(a, await Pa.status(), !0), m(r, "");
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
  }), yn(() => {
    let b = 0;
    const p = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), b = setTimeout(p, e(a)?.running ? 600 : 5e3);
    };
    return p(), () => clearTimeout(b);
  });
  function d() {
    m(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var g = na(), h = Ge(g);
  {
    var w = (b) => {
      {
        let p = /* @__PURE__ */ U(() => e(a).error || e(r));
        Hp(b, {
          get batch() {
            return e(l);
          },
          onadd: () => u(Pa.add),
          oncancel: () => u(Pa.drop),
          get error() {
            return e(p);
          }
        });
      }
    }, k = (b) => {
      var p = o1(), y = Ge(p);
      Ao(y, {});
      var S = v(y, 2), T = f(S);
      {
        var A = (j) => {
          var O = r1(), D = f(O);
          I(() => C(D, e(r) || "Loading…")), _(j, O);
        }, z = (j) => {
          var O = s1();
          _(j, O);
        }, E = (j) => {
          {
            let O = /* @__PURE__ */ U(() => e(r) || e(a).error);
            Kp(j, {
              onscan: (D) => u(() => Pa.scan(D)),
              get error() {
                return e(O);
              }
            });
          }
        }, P = (j) => {
          Zg(j, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, F = (j) => {
          {
            let O = /* @__PURE__ */ U(() => e(i) === "start" ? null : e(l)), D = /* @__PURE__ */ U(() => e(r) || e(a).error);
            a1(j, {
              get batch() {
                return e(O);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(D);
              },
              onstop: () => u(Pa.stop),
              oncontinue: () => u(() => e(i) === "adding" ? Pa.add() : Pa.scan()),
              oncancel: () => u(Pa.drop)
            });
          }
        };
        W(T, (j) => {
          e(a) === null ? j(A) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? j(E, 2) : e(i) === "done" && !e(a).running ? j(P, 3) : j(F, -1) : j(z, 1);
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
class i1 {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Wu(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const c1 = /\(.+\)/, u1 = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class d1 extends i1 {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = c1.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => u1.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Dv(s, "change", o)
    );
  }
}
const qs = "G:\\photos", Oc = [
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
function Id(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = qs.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Ui(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function f1(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const Lc = { width: "wide", height: "tall", long_edge: "on the long side" };
function al(n) {
  const { column: t, op: a, value: r } = n;
  if (t in Lc)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${Lc[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function v1(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function Dd(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && v1(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Co = (n, t = Qt, a = Qt, r = Qt, s = Qt) => {
  var o = h1(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  I(
    (w, k) => {
      Ve(l, 1, gl(t()), "svelte-1vgp6n7"), C(i, a()), C(d, w), C(h, k);
    },
    [
      () => r() === void 0 ? "…" : ft(r()),
      () => r() === void 0 ? "" : aa(s())
    ]
  ), _(n, o);
};
var h1 = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), g1 = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function p1(n, t) {
  It(t, !0);
  let a = re(t, "counts", 3, null), r = re(t, "files", 3, null), s = re(t, "filesAt", 3, null), o = re(t, "stale", 3, !1), l = re(t, "busy", 3, !1);
  const i = /* @__PURE__ */ U(() => r() === "loading");
  var c = g1(), u = f(c);
  let d;
  var g = v(f(u), 2), h = f(g);
  Co(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var w = v(h, 2);
  Co(w, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var k = v(u, 2), b = v(f(k), 2), p = f(b);
  let y;
  var S = f(p);
  Co(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var T = v(S, 2);
  Co(T, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var A = v(p, 2), z = f(A), E = v(b, 2);
  let P;
  var F = f(E);
  {
    var j = (q) => {
      var B = hn("This can take half a minute.");
      _(q, B);
    }, O = (q) => {
      var B = hn("Rules changed since this count. Recounting can take half a minute.");
      _(q, B);
    }, D = (q) => {
      var B = hn();
      I(() => C(B, `Saved rules only, counted at ${s() ?? ""}.`)), _(q, B);
    }, N = (q) => {
      var B = hn("Not counted yet.");
      _(q, B);
    };
    W(F, (q) => {
      e(i) ? q(j) : o() ? q(O, 1) : r() ? q(D, 2) : q(N, -1);
    });
  }
  I(() => {
    d = Ve(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), y = Ve(p, 1, "svelte-1vgp6n7", null, y, { outdated: o() || e(i) }), A.disabled = e(i), C(z, e(i) ? "Counting…" : "Recount"), P = Ve(E, 1, "svelte-1vgp6n7", null, P, { stale: o() });
  }), X("click", A, function(...q) {
    t.onfiles?.apply(this, q);
  }), _(n, c), Dt();
}
Bt(["click"]);
function jd(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function m1(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function w1(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Fd(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Cc = "";
var _1 = /* @__PURE__ */ M('<span class="badge"> </span>'), b1 = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), y1 = /* @__PURE__ */ M('<button class="link">Name people</button>'), x1 = /* @__PURE__ */ M('<button class="link">Share</button>'), k1 = /* @__PURE__ */ M('<button class="link">Clear</button>'), S1 = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), M1 = /* @__PURE__ */ M('<span class="n"> </span>'), E1 = /* @__PURE__ */ M('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), T1 = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), A1 = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), R1 = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Bd(n, t) {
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
  }, i = (A) => {
    const [z, E] = [
      l[a()[A - 1]?.name],
      l[a()[A].name]
    ];
    return z !== void 0 && E !== void 0 && z !== E;
  };
  let c = /* @__PURE__ */ J(Ht(Cc)), u = /* @__PURE__ */ J("");
  const d = (A) => r()[A] ?? [], g = /* @__PURE__ */ U(() => a().find((A) => A.name === e(c)) ?? a().find((A) => d(A.name).length > 0) ?? a().find(({ one: A, options: z }) => !A && z.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ U(() => e(u).trim().toLowerCase().split(/\s+/)), w = /* @__PURE__ */ U(() => (e(g)?.options ?? []).filter((A) => e(h).every((z) => A.label.toLowerCase().includes(z))));
  function k(A) {
    m(c, Cc = A, !0), m(u, "");
  }
  function b(A) {
    A.key !== "Escape" || !e(u) || (A.preventDefault(), A.stopPropagation(), m(u, ""));
  }
  var p = R1(), y = f(p);
  bt(y, 23, a, (A) => A.name, (A, z, E, P) => {
    const F = /* @__PURE__ */ U(() => d(e(z).name).length);
    var j = b1();
    let O;
    var D = f(j), N = f(D), q = v(D, 2);
    {
      var B = (te) => {
        var le = _1(), Q = f(le);
        I(() => C(Q, e(F))), _(te, le);
      };
      W(q, (te) => {
        e(F) && te(B);
      });
    }
    I(
      (te) => {
        O = Ve(j, 1, "item kind svelte-19tg5h7", null, O, te), fe(j, "aria-selected", e(z) === e(g)), fe(j, "data-current", e(z) === e(g)), C(N, e(z).title);
      },
      [
        () => ({
          here: e(z) === e(g),
          starts: i(e(E))
        })
      ]
    ), X("click", j, () => k(e(z).name)), _(A, j);
  });
  var S = v(y, 2);
  {
    var T = (A) => {
      var z = A1(), E = f(z), P = f(E), F = f(P), j = v(P, 2);
      {
        var O = (se) => {
          var ge = y1();
          X("click", ge, () => location.assign("/people")), _(se, ge);
        }, D = (se) => {
          var ge = x1();
          X("click", ge, () => location.assign("/accounts")), _(se, ge);
        };
        W(j, (se) => {
          e(g).name === "person" && !wn ? se(O) : e(g).name === "person" && cs && se(D, 1);
        });
      }
      var N = v(j, 2);
      {
        var q = (se) => {
          var ge = k1();
          X("click", ge, () => s()(e(g).name, [])), _(se, ge);
        }, B = /* @__PURE__ */ U(() => d(e(g).name).length);
        W(N, (se) => {
          e(B) && se(q);
        });
      }
      var te = v(E, 2);
      {
        var le = (se) => {
          var ge = S1();
          I(() => fe(ge, "aria-label", `Search ${e(g).title ?? ""}`)), X("keydown", ge, b), ms(ge, () => e(u), (G) => m(u, G)), _(se, ge);
        };
        W(te, (se) => {
          e(g).options.length > o && se(le);
        });
      }
      var Q = v(te, 2);
      bt(
        Q,
        21,
        () => e(w),
        (se) => se.value,
        (se, ge) => {
          const G = /* @__PURE__ */ U(() => m1(e(g), r(), e(ge).value));
          var K = E1();
          let ee;
          var V = f(K), be = v(V, 2), ye = f(be), ue = v(be, 2);
          {
            var ve = (pe) => {
              var qe = M1(), Z = f(qe);
              I((we) => C(Z, we), [() => ft(e(ge).count)]), _(pe, qe);
            };
            W(ue, (pe) => {
              e(ge).count !== null && pe(ve);
            });
          }
          I(() => {
            ee = Ve(K, 1, "item", null, ee, { on: e(G) }), fe(K, "role", e(g).one ? "radio" : "checkbox"), fe(K, "aria-checked", e(G)), fe(K, "title", e(ge).label), Ve(V, 1, gl(e(g).one ? "tickmark" : "box")), C(ye, e(ge).label);
          }), X("click", K, () => s()(e(g).name, w1(e(g), r(), e(ge).value))), _(se, K);
        },
        (se) => {
          var ge = T1(), G = f(ge);
          I((K) => C(G, K), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), _(se, ge);
        }
      ), I(() => {
        fe(z, "aria-label", e(g).title), C(F, e(g).title), fe(Q, "role", e(g).one ? "radiogroup" : null), fe(Q, "aria-label", e(g).one ? e(g).title : null);
      }), _(A, z);
    };
    W(S, (A) => {
      e(g) && A(T);
    });
  }
  _(n, p), Dt();
}
Bt(["click", "keydown"]);
const Hd = "photolib.mix";
function P1(n, t) {
  return n[t.name] ?? t.start;
}
function z1(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function qd(n) {
  return Object.keys(n).length > 0;
}
function Nc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function Ic(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function O1(n, t = Math.random) {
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
    const n = JSON.parse(localStorage.getItem(Hd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function C1(n) {
  try {
    localStorage.setItem(Hd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var N1 = /* @__PURE__ */ M('<button class="link">Reset</button>'), I1 = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), D1 = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), j1 = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Ud(n, t) {
  It(t, !0);
  let a = re(t, "groups", 19, () => []), r = re(t, "mix", 19, () => ({})), s = re(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ J(Ht({ ...r() }));
  const l = Ad((y) => s()(y), 220);
  vh(() => l.now(ec(e(o))));
  const i = /* @__PURE__ */ U(() => a().flatMap((y) => y.sliders));
  function c(y, S) {
    m(o, z1(e(o), y, S), !0), l(ec(e(o)));
  }
  function u(y) {
    m(o, y, !0), l.now(y);
  }
  var d = j1(), g = f(d), h = v(f(g), 2), w = v(h, 2);
  {
    var k = (y) => {
      var S = N1();
      X("click", S, () => u({})), _(y, S);
    }, b = /* @__PURE__ */ U(() => qd(e(o)));
    W(w, (y) => {
      e(b) && y(k);
    });
  }
  var p = v(g, 2);
  bt(p, 21, a, (y) => y.title, (y, S) => {
    var T = D1(), A = f(T), z = f(A), E = v(A, 2);
    bt(E, 17, () => e(S).sliders, (P) => P.name, (P, F) => {
      const j = /* @__PURE__ */ U(() => P1(e(o), e(F)));
      var O = I1();
      let D;
      var N = f(O), q = f(N), B = v(N, 2);
      let te;
      var le = f(B);
      I(
        (Q) => {
          fe(O, "title", e(F).about), D = Ve(O, 1, "svelte-1t49skv", null, D, { moved: e(F).name in e(o) }), C(q, e(F).label), te = Xt(B, "", te, { "--at": (e(j) + 100) / 200 }), gr(le, e(j)), fe(le, "aria-label", e(F).label), fe(le, "aria-valuetext", Q);
        },
        [
          () => e(j) === 0 ? "Not counted" : `${Math.abs(e(j))}% ${e(j) < 0 ? "less" : "more"}`
        ]
      ), X("input", le, (Q) => c(e(F), Q.currentTarget.valueAsNumber)), X("dblclick", le, () => c(e(F), e(F).start)), _(P, O);
    }), I(() => C(z, e(S).title)), _(y, T);
  }), X("click", h, () => u(O1(e(i)))), _(n, d), Dt();
}
Bt(["click", "input", "dblclick"]);
var F1 = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ao(n, t) {
  It(t, !0);
  let a = re(t, "left", 3, 0), r = /* @__PURE__ */ J(null);
  yn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = F1();
  let o;
  var l = f(s);
  To(l, () => t.children), Vn(s, (i) => m(r, i), () => e(r)), zn(s, (i) => On?.(i)), I(() => {
    fe(s, "aria-label", t.label), o = Xt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), X("keydown", s, function(...i) {
    _l?.apply(this, i);
  }), Sa(1, s, () => nl, () => ({ duration: 180 })), Sa(2, s, () => nl, () => ({ duration: 110 })), _(n, s), Dt();
}
Bt(["keydown"]);
var B1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), H1 = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), q1 = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), U1 = /* @__PURE__ */ M("<!> <!>", 1), W1 = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), Y1 = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Wd(n, t) {
  It(t, !0);
  let a = re(t, "offered", 3, null), r = re(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = re(t, "none", 3, !1), o = re(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ U(() => a()?.levels ?? []), i = /* @__PURE__ */ U(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ J(null);
  function u(T) {
    const A = { ...t.stacking, ...T };
    r().photos > 0 ? m(c, A, !0) : o()(A);
  }
  function d(T) {
    T !== e(i) && u({ level: T === a().default ? null : T });
  }
  var g = Y1(), h = f(g), w = v(f(h), 2);
  let k;
  var b = v(h, 2);
  {
    var p = (T) => {
      var A = U1(), z = Ge(A);
      {
        var E = (j) => {
          var O = H1(), D = v(f(O), 2);
          bt(D, 21, () => e(l), (B) => B.value, (B, te) => {
            var le = B1();
            let Q;
            var se = f(le);
            I(() => {
              Q = Ve(le, 1, "segment", null, Q, { on: e(te).value === e(i) }), fe(le, "aria-checked", e(te).value === e(i)), C(se, e(te).label);
            }), X("click", le, () => d(e(te).value)), _(B, le);
          });
          var N = v(D, 2), q = f(N);
          I((B) => C(q, B), [
            () => e(l).find((B) => B.value === e(i))?.hint ?? ""
          ]), _(j, O);
        };
        W(z, (j) => {
          e(l).length && j(E);
        });
      }
      var P = v(z, 2);
      {
        var F = (j) => {
          var O = q1();
          _(j, O);
        };
        W(P, (j) => {
          s() && j(F);
        });
      }
      _(T, A);
    };
    W(b, (T) => {
      t.stacking.on && T(p);
    });
  }
  var y = v(b, 2);
  {
    var S = (T) => {
      var A = W1(), z = f(A), E = f(z), P = v(z, 2), F = f(P), j = v(F, 2);
      I(
        (O) => C(E, `This clears your selection of ${O ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => ft(r().photos)]
      ), X("click", F, () => m(c, null)), X("click", j, () => {
        const O = e(c);
        m(c, null), o()(O);
      }), _(T, A);
    };
    W(y, (T) => {
      e(c) && T(S);
    });
  }
  I(() => {
    fe(h, "aria-checked", t.stacking.on), k = Ve(w, 1, "switch", null, k, { on: t.stacking.on });
  }), X("click", h, () => u({ on: !t.stacking.on })), _(n, g), Dt();
}
Bt(["click"]);
var K1 = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), G1 = /* @__PURE__ */ M('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), V1 = /* @__PURE__ */ M('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Yd(n, t) {
  It(t, !0);
  let a = re(t, "disabled", 3, !1);
  var r = V1(), s = v(f(r), 2);
  bt(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = G1(), c = f(i);
    {
      var u = (k) => {
        var b = K1();
        I(() => fe(b, "src", `/f/${e(l).face ?? ""}`)), _(k, b);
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
    ), X("click", i, () => t.onnot(e(l))), _(o, i);
  }), _(n, r), Dt();
}
Bt(["click"]);
var X1 = /* @__PURE__ */ M('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function J1(n, t) {
  It(t, !0);
  let a = re(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ J(null);
  const o = /* @__PURE__ */ U(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  yn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = X1();
  let i;
  var c = f(l);
  Yd(c, {
    get people() {
      return t.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return t.onnot;
    }
  }), Vn(l, (u) => m(s, u), () => e(s)), zn(l, (u) => On?.(u)), I(() => i = Xt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), X("keydown", l, function(...u) {
    _l?.apply(this, u);
  }), Sa(1, l, () => Hs, () => ({ duration: 160 })), Sa(2, l, () => Hs, () => ({ duration: 100 })), _(n, l), Dt();
}
Bt(["keydown"]);
const Nn = 4, Gs = 220, Kd = 380, rl = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Dc = 384, Z1 = 0.9;
function Q1(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= Dc ? !1 : Math.max(t, a) * r >= Dc * Z1;
}
const $1 = 3;
function Gd(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (rl[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function bl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Wi = 28, vi = 34, em = 24, sl = 28, Vd = 14, jc = 6, tm = 2, nm = 0.375, am = 0.95, rm = 2e-3, sm = 0.01, om = 0.12, lm = 960, im = 0.02, cm = 800, um = 640, dm = 1.5, fm = 3, vm = [1, 0.9, 0.8, 0.7], Xd = 76, Fc = 48, Kn = (n) => n.t ?? 0;
function hi(n, t, a) {
  return t === 0 || Kn(n[t]) !== Kn(n[t - 1]) ? !0 : Fr(n, t, a) !== Fr(n, t - 1, a);
}
const Yi = 8;
function Fr(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Yi && s < n.length && Kn(n[s]) === Kn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Bc = 2 ** 20;
function hm(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && Kn(n[t]) !== Kn(n[t - 1]);
  let d = s && t > 0 && !u ? Fr(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const w = Math.round(bl(n[h]) * Bc) / Bc, k = s ? Fr(n, h, s) : d;
    l[h - t + 1] = l[h - t] + w, i[h - t + 1] = i[h - t] + w * Gd(r, n[h]), c[h - t + 1] = c[h - t] + (k === d ? 0 : 1), d = k;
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
      const k = g(h + 1, w), b = o ? (sl + Nn) * g(h, w) + Vd * k : (Wi - Nn) * k;
      return (a - Nn * (w - h - 1) - b + i[w - t] - i[h - t]) / (l[w - t] - l[h - t]);
    }
  };
}
function gm(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let b = n, p; b < t; b = p) {
    for (p = b + 1; p < t && !l(p); ) p++;
    (s || !l(b) || o(b, p) < a * am) && u.fill(1, b - n, p - n);
  }
  const d = (b) => b === n || b === t || l(b) || u[b - n] === 1, g = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), w = new Uint8Array(c + 1);
  g[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const p = b === t ? r : l(b), y = u[b - 1 - n];
    for (let S = b - 1; S >= n && !(u[S - n] !== y || y && !s && i(S + 1, b)); S--) {
      if (!d(S)) continue;
      const T = o(S, b);
      let A = Math.log(T / a) ** 2;
      if (T < a && A >= g[b - n]) break;
      let z = 0;
      if (T > a) {
        const P = rm + (p ? sm : om) * (1 - a / T);
        b === t && !r ? A = 0 : !s && P < A && ([A, z] = [P, 1]);
      }
      s && !l(S) && i(S + 1, b) && (A += im);
      const E = g[S - n] + A;
      E < g[b - n] && (g[b - n] = E, h[b - n] = S, w[b - n] = z);
    }
  }
  const k = [];
  for (let b = t; b > n; b = k[0].from) {
    const p = h[b - n];
    k.unshift({ from: p, to: b, height: o(p, b), short: w[b - n] === 1 });
  }
  return k;
}
function pm(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Yi, d = hm(n, t, a, o, l, i), g = a <= um && c >= Kd, h = g ? a * dm : c / (1 + nm * c / a), w = g ? a * fm : cm, k = a <= lm;
  let b = t, p = t;
  for (; b < u; ) {
    for (; p < u && d.wide(b, p) * h < a * jc; ) p++;
    const y = d.wide(b, p) * h < a * jc;
    if (y && !r) break;
    const S = gm(b, p, h, y, k, d);
    y || (S.length = Math.max(1, S.length - tm));
    for (const T of S) {
      const A = T.short || T.height > w;
      s(T.from, T.to, Math.round(A ? h : T.height), A), b = T.to;
    }
  }
  return b;
}
function Yo(n, t, a, r, s, o, l = null, i = !1, c = Gs) {
  for (; ; ) {
    const u = a < t.length ? Kn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Kn(t[d]) === u; ) d++;
    const g = d < t.length, h = g ? t.slice(0, d) : t;
    if (a = mm(n, h, a, r, g || s, o, l, i, c * vm[u]), !g) return a;
  }
}
function mm(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + Nn : 0;
  return pm(t, a, r, s, (h, w, k, b = !1) => {
    const p = [];
    for (let A = h; l && A < w; A++) {
      if (!hi(t, A, l)) continue;
      const z = Fr(t, A, l), P = A === 0 || Kn(t[A]) !== Kn(t[A - 1]) ? void 0 : Fr(t, A - 1, l);
      p.push({ at: A, day: z, month: P === void 0 || z?.slice(0, 7) !== P?.slice(0, 7) });
    }
    const y = Kn(t[h]), S = y > 0 && (h === 0 || Kn(t[h - 1]) !== y), T = (p.length && !i ? vi + (h > 0 && !S ? em : 0) : 0) + (S ? Xd : 0);
    n.push({ top: d + T, height: k, from: h, to: w, lead: T, loose: b, days: p, beside: i, part: S ? y : 0 }), d += T + k + Nn;
  }, o, l, i, c);
}
function _r(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += sl + Nn + (l > n.from ? Vd : 0) : l > n.from && (o += Wi - Nn));
    const i = Gd(r, t[l]), c = Math.round(bl(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Nn;
  }
  return s;
}
function Ll(n, t, a, r) {
  const s = wm(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + Xd - Fc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: Fc }, ...s];
}
function wm(n, t, a, r) {
  if (!n.days.length) return [];
  const s = _r(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - Nn - sl;
    return { ...o, beside: !0, leads: l === 0, x: i, w: sl, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - Wi / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - vi, height: vi };
  });
}
function _m(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function co(n, t) {
  return rl[n] ? _m(t, rl[n].steps.length) : [];
}
function Ki(n, t, a, r) {
  const { steps: s, lean: o } = rl[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, g = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: g(i), open: g(i + $1 * (u + 1) / t) };
  });
}
function Cl(n, t, a, r, s) {
  const o = Zn(n, r.top, r.bottom);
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
function Zn(n, t, a) {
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
const Us = [95, 125, 165, Gs, 290, Kd], Gi = Us.flatMap((n, t) => t ? [Math.round(Math.sqrt(Us[t - 1] * n)), n] : [n]);
function Cs(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Gi.reduce((a, r) => t(r) < t(a) ? r : a);
}
const bo = Us[0], Vi = Us[Us.length - 1], Jd = "photos.zoom";
function ho(n, t, a = Us) {
  const r = Cs(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function Zd(n) {
  return 100 * Math.log(n / bo) / Math.log(Vi / bo);
}
function Qd(n) {
  return Math.round(bo * (Vi / bo) ** (n / 100));
}
function bm() {
  const n = Number(localStorage.getItem(Jd));
  return n >= bo && n <= Vi ? n : Gs;
}
function ym(n) {
  return localStorage.setItem(Jd, String(n)), n;
}
var xm = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), km = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Hc(n, t) {
  It(t, !0);
  const a = (g, h = Qt, w = Qt, k = Qt, b = Qt, p = Qt, y = Qt, S = Qt, T = Qt) => {
    const A = /* @__PURE__ */ U(() => ho(t.size, h()));
    var z = xm(), E = f(z), P = f(E);
    I(() => {
      fe(z, "title", k()), fe(z, "aria-label", w()), fe(z, "aria-disabled", e(A) === null), fe(P, "x", b()), fe(P, "y", p()), fe(P, "width", y()), fe(P, "height", S()), fe(P, "rx", T());
    }), X("click", z, () => e(A) !== null && t.onzoom(e(A))), _(g, z);
  }, r = /* @__PURE__ */ U(() => Zd(t.size));
  function s(g) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!h) return;
    g.preventDefault();
    const w = ho(t.size, h, Gi);
    w !== null && t.onzoom(w);
  }
  var o = km(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), I(
    (g) => {
      c = Xt(i, "", c, { "--at": e(r) / 100 }), fe(u, "aria-valuetext", `${g ?? ""} pixels tall`), gr(u, e(r));
    },
    [() => Cs(t.size)]
  ), X("keydown", u, s), X("input", u, (g) => t.onzoom(Qd(g.currentTarget.valueAsNumber))), _(n, o), Dt();
}
Bt(["click", "keydown", "input"]);
var Sm = /* @__PURE__ */ M('<span class="badge"> </span>'), Mm = /* @__PURE__ */ M("Filters<!>", 1), Em = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), Tm = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Am = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Rm = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Pm = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), zm = /* @__PURE__ */ M("<div><!> <!></div>"), Om = /* @__PURE__ */ M('<button class="menu on viewing svelte-zne36e" title="Back to Accounts"><span class="svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Lm = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), Cm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Nm = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Im = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Dm = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), jm = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Accounts</span></button>', 1), Fm = /* @__PURE__ */ M('<!> <button class="item" data-item=""><span class="name"> </span></button>', 1), Bm = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), Hm = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), qm = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Um = /* @__PURE__ */ M("<button>Stack these</button>"), Wm = /* @__PURE__ */ M('<button class="menu go"> </button>'), Ym = /* @__PURE__ */ M('<span class="in svelte-zne36e"> </span>'), Km = /* @__PURE__ */ M('<button><span class="name svelte-zne36e"> </span> <!></button>'), Gm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), Vm = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), Xm = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), Jm = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), Zm = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function Qm(n, t) {
  It(t, !0);
  const a = (Ce, vt = Qt, jt) => {
    let Pt = /* @__PURE__ */ xo(() => xi(jt?.(), !1));
    var xt = Em();
    let Gt;
    var Se = f(xt);
    {
      var Ee = (at) => {
        var lt = hn();
        I(() => C(lt, e(qe))), _(at, lt);
      }, Ne = (at) => {
        var lt = hn("Style");
        _(at, lt);
      }, Xe = (at) => {
        var lt = Mm(), qt = v(Ge(lt));
        {
          var Ut = (Et) => {
            var Tt = Sm(), Rt = f(Tt);
            I(() => C(Rt, e(Z))), _(Et, Tt);
          };
          W(qt, (Et) => {
            e(Z) && Et(Ut);
          });
        }
        _(at, lt);
      }, $e = (at) => {
        var lt = hn();
        I(() => C(lt, i().on ? "Stacks" : "Stacks off")), _(at, lt);
      };
      W(Se, (at) => {
        vt() === "sort" ? at(Ee) : vt() === "mix" ? at(Ne, 1) : vt() === "filters" ? at(Xe, 2) : at($e, -1);
      });
    }
    I(() => {
      Gt = Ve(xt, 1, "menu svelte-zne36e", null, Gt, { open: e(K) === vt(), on: e(Pt) }), fe(xt, "aria-expanded", e(K) === vt());
    }), X("click", xt, (at) => Ze(vt(), at)), _(Ce, xt);
  };
  let r = re(t, "facets", 3, null), s = re(t, "filters", 19, () => ({})), o = re(t, "sort", 3, "newest"), l = re(t, "dates", 3, null), i = re(t, "stacking", 19, () => ({ on: !1, level: null })), c = re(t, "total", 3, null), u = re(t, "tiles", 3, null), d = re(t, "stacked", 3, null), g = re(t, "loading", 3, !1), h = re(t, "day", 3, null), w = re(t, "selecting", 3, !1), k = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = re(t, "onfilter", 3, () => {
  }), p = re(t, "onsort", 3, () => {
  }), y = re(t, "mixes", 3, null), S = re(t, "mix", 19, () => ({})), T = re(t, "onmix", 3, () => {
  }), A = re(t, "ondates", 3, () => {
  }), z = re(t, "onstack", 3, () => {
  }), E = re(t, "onzoom", 3, () => {
  }), P = re(t, "onclear", 3, () => {
  }), F = re(t, "onday", 3, () => {
  }), j = re(t, "onleaveday", 3, () => {
  }), O = re(t, "onselecting", 3, () => {
  }), D = re(t, "oncopy", 3, () => {
  }), N = re(t, "ondeselect", 3, () => {
  }), q = re(t, "onstackthese", 3, null), B = re(t, "ontakeout", 3, null), te = re(t, "seeingOut", 3, !1), le = re(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), Q = re(t, "onnot", 3, () => {
  }), se = re(t, "fixing", 3, !1), ge = re(t, "ontriage", 3, () => {
  }), G = re(t, "onsignout", 3, null), K = /* @__PURE__ */ J(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), ee = /* @__PURE__ */ J(null), V = /* @__PURE__ */ J(0), be = /* @__PURE__ */ J(null);
  const ye = /* @__PURE__ */ U(() => u() ?? c()), ue = /* @__PURE__ */ U(() => i().on ? d() ?? 0 : 0), ve = /* @__PURE__ */ U(() => jd(r(), s())), pe = /* @__PURE__ */ U(() => r()?.sorts ?? []), qe = /* @__PURE__ */ U(() => e(pe).find((Ce) => Ce.value === o())?.label ?? o()), Z = /* @__PURE__ */ U(() => Object.values(s()).reduce((Ce, vt) => Ce + vt.length, 0)), we = /* @__PURE__ */ U(() => Fd(e(ve), s()));
  function ce(Ce) {
    b()(Ce.dimension, s()[Ce.dimension].filter((vt) => vt !== Ce.value));
  }
  let me = /* @__PURE__ */ J(!1);
  const Je = /* @__PURE__ */ U(() => e(K) === "filters" ? e(me) : e(we).length > 0), et = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, De = /* @__PURE__ */ U(() => Math.min(et[e(K)] ?? 0, e(V))), Oe = /* @__PURE__ */ U(() => Math.max(0, Math.min((e(be)?.offsetLeft ?? 0) - 13, e(V) - e(De))));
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
  function wt(Ce) {
    const { left: vt, width: jt } = Ce.currentTarget.getBoundingClientRect();
    m(rt, vt + jt / 2), Ze("who", Ce);
  }
  function Ie(Ce) {
    m(K, ""), Q()(Ce);
  }
  function Qe(Ce) {
    e(K) && !Ce.target.closest(".popover, [aria-haspopup]") && m(K, "");
  }
  function he(Ce) {
    e(K) && !Ce.target.closest(".popover, [aria-haspopup]") && m(K, "");
  }
  zt(() => {
    h()?.day, m(K, "");
  }), yn(() => {
    const Ce = new ResizeObserver(([vt]) => {
      const jt = Math.round(vt.borderBoxSize?.[0]?.blockSize ?? vt.contentRect.height);
      document.documentElement.style.setProperty("--header-h", jt + "px");
    });
    return Ce.observe(e(ee)), () => {
      Ce.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var xe = Zm();
  Ot("keydown", bn, Ye), Ot("pointerdown", bn, Qe), Ot("focusin", bn, he);
  var Re = Ge(xe), Ue = f(Re), nt = f(Ue);
  let _t;
  var Mt = f(nt), ie = f(Mt), ne = f(ie), Ae = v(ie, 2), je = f(Ae), it = v(Ae, 2);
  {
    var yt = (Ce) => {
      var vt = Tm(), jt = v(Ge(vt), 2), Pt = f(jt), xt = v(jt, 2), Gt = f(xt);
      I(
        (Se) => {
          C(Pt, Se), C(Gt, e(ue) === 1 ? "stack" : "stacks");
        },
        [() => ft(e(ue))]
      ), _(Ce, vt);
    };
    W(it, (Ce) => {
      e(ue) && Ce(yt);
    });
  }
  zn(nt, (Ce) => On?.(Ce));
  var Be = v(Ue, 2), Le = f(Be);
  let ct;
  var ht = f(Le);
  {
    var kt = (Ce) => {
      var vt = Am(), jt = Ge(vt), Pt = f(jt), xt = v(jt, 2), Gt = f(xt), Se = v(Gt, 2), Ee = f(Se), Ne = v(Se, 2), Xe = v(xt, 2), $e = f(Xe);
      a($e, () => "stacks", () => !i().on);
      var at = v($e, 2);
      Hc(at, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return E();
        }
      });
      var lt = v(at, 2);
      si(lt, {}), I(
        (qt, Ut, Et) => {
          fe(Gt, "title", qt), Gt.disabled = !h().previous, C(Ee, Ut), fe(Ne, "title", Et), Ne.disabled = !h().next;
        },
        [
          () => h().previous ? wr(h().previous) : "No earlier photos",
          () => wr(h().day),
          () => h().next ? wr(h().next) : "No later photos"
        ]
      ), X("click", Pt, () => j()()), X("click", Gt, () => F()(h().previous)), X("click", Ne, () => F()(h().next)), _(Ce, vt);
    }, gt = (Ce) => {
      var vt = Lm(), jt = Ge(vt), Pt = f(jt);
      a(Pt, () => "sort");
      var xt = v(Pt, 2);
      {
        var Gt = (Jt) => {
          {
            let dn = /* @__PURE__ */ U(() => qd(S()));
            a(Jt, () => "mix", () => e(dn));
          }
        };
        W(xt, (Jt) => {
          y() && Jt(Gt);
        });
      }
      var Se = v(xt, 2);
      a(Se, () => "filters", () => e(Z) > 0);
      var Ee = v(Se, 2);
      a(Ee, () => "stacks", () => !i().on);
      var Ne = v(Ee, 2);
      let Xe;
      var $e = v(Ne, 2);
      {
        var at = (Jt) => {
          var dn = zm();
          let gn;
          var En = f(dn);
          bt(En, 17, () => e(we), (on) => on.dimension + " " + on.value, (on, Ln) => {
            var nn = Rm(), Zt = f(nn), $t = f(Zt);
            I(() => {
              fe(nn, "title", `${e(Ln).title ?? ""}: ${e(Ln).label ?? ""}`), fe(nn, "aria-label", `Remove ${e(Ln).title ?? ""}: ${e(Ln).label ?? ""}`), C($t, e(Ln).label);
            }), X("click", nn, () => ce(e(Ln))), _(on, nn);
          });
          var In = v(En, 2);
          {
            var sn = (on) => {
              var Ln = Pm();
              X("click", Ln, () => P()()), _(on, Ln);
            };
            W(In, (on) => {
              e(we).length > 1 && on(sn);
            });
          }
          I(() => gn = Ve(dn, 1, "chips svelte-zne36e", null, gn, { waiting: !e(Je) })), _(Jt, dn);
        };
        W($e, (Jt) => {
          (e(we).length || e(Je)) && Jt(at);
        });
      }
      var lt = v(jt, 2), qt = f(lt);
      {
        var Ut = (Jt) => {
          var dn = Om(), gn = f(dn), En = f(gn);
          I(() => C(En, `Viewing as ${$a ?? ""}`)), X("click", dn, () => G()()), _(Jt, dn);
        };
        W(qt, (Jt) => {
          $a && Jt(Ut);
        });
      }
      var Et = v(qt, 2);
      Hc(Et, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return E();
        }
      });
      var Tt = v(Et, 2);
      si(Tt, {});
      var Rt = v(Tt, 2);
      let Lt;
      I(() => {
        Xe = Ve(Ne, 1, "menu svelte-zne36e", null, Xe, { on: w() }), fe(Ne, "aria-checked", w()), Lt = Ve(Rt, 1, "menu round svelte-zne36e", null, Lt, { open: e(K) === "more" }), fe(Rt, "aria-expanded", e(K) === "more");
      }), X("click", Ne, () => O()(!w())), X("click", Rt, (Jt) => Ze("more", Jt)), _(Ce, vt);
    };
    W(ht, (Ce) => {
      h() ? Ce(kt) : Ce(gt, -1);
    });
  }
  zn(Le, (Ce) => On?.(Ce));
  var $ = v(Le, 2);
  {
    var ke = (Ce) => {
      ao(Ce, {
        label: "Sort",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(De);
        },
        children: (vt, jt) => {
          var Pt = Dm(), xt = Ge(Pt);
          bt(xt, 23, () => e(pe), (Ee) => Ee.value, (Ee, Ne, Xe) => {
            var $e = Cm();
            let at;
            var lt = f($e), qt = f(lt);
            I(() => {
              at = Ve($e, 1, "item svelte-zne36e", null, at, {
                pair: e(Xe) > 0 && e(Xe) % 2 === 0,
                on: e(Ne).value === o()
              }), fe($e, "aria-checked", e(Ne).value === o()), fe($e, "data-current", e(Ne).value === o()), C(qt, e(Ne).label);
            }), X("click", $e, () => {
              p()(e(Ne).value), Te();
            }), _(Ee, $e);
          });
          var Gt = v(xt, 2);
          {
            var Se = (Ee) => {
              var Ne = Im(), Xe = v(f(Ne), 2);
              bt(Xe, 21, () => Fi, ($e) => $e.value, ($e, at) => {
                var lt = Nm();
                let qt;
                var Ut = f(lt);
                I(() => {
                  qt = Ve(lt, 1, "segment", null, qt, { on: e(at).value === l() }), fe(lt, "aria-checked", e(at).value === l()), C(Ut, e(at).label);
                }), X("click", lt, () => A()(e(at).value)), _($e, lt);
              }), _(Ee, Ne);
            };
            W(Gt, (Ee) => {
              l() !== null && Ee(Se);
            });
          }
          _(vt, Pt);
        },
        $$slots: { default: !0 }
      });
    }, He = (Ce) => {
      ao(Ce, {
        label: "Style",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(De);
        },
        children: (vt, jt) => {
          Ud(vt, {
            get groups() {
              return y();
            },
            get mix() {
              return S();
            },
            get onmix() {
              return T();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, tt = (Ce) => {
      ao(Ce, {
        label: "Filters",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(De);
        },
        children: (vt, jt) => {
          Bd(vt, {
            get dimensions() {
              return e(ve);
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
      ao(Ce, {
        label: "Stacks",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(De);
        },
        children: (vt, jt) => {
          {
            let Pt = /* @__PURE__ */ U(() => r()?.stacking), xt = /* @__PURE__ */ U(() => !g() && c() !== null && c() === u());
            Wd(vt, {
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
                return z();
              }
            });
          }
        },
        $$slots: { default: !0 }
      });
    }, mt = (Ce) => {
      ao(Ce, {
        label: "More",
        get left() {
          return e(Oe);
        },
        get width() {
          return e(De);
        },
        children: (vt, jt) => {
          var Pt = Hm(), xt = f(Pt);
          {
            var Gt = (Ee) => {
              var Ne = Fm(), Xe = Ge(Ne);
              {
                var $e = (Ut) => {
                  var Et = jm(), Tt = Ge(Et), Rt = v(Tt, 2);
                  X("click", Tt, () => location.assign("/people")), X("click", Rt, () => location.assign("/accounts")), _(Ut, Et);
                };
                W(Xe, (Ut) => {
                  cs && Ut($e);
                });
              }
              var at = v(Xe, 2), lt = f(at), qt = f(lt);
              I(() => C(qt, $a ? "Stop viewing" : "Sign out")), X("click", at, () => G()()), _(Ee, Ne);
            }, Se = (Ee) => {
              var Ne = Bm(), Xe = Ge(Ne), $e = v(Xe, 2), at = v($e, 2), lt = v(at, 2);
              X("click", Xe, () => location.assign("/add")), X("click", $e, () => location.assign("/people")), X("click", at, () => ge()()), X("click", lt, () => location.assign("/out")), _(Ee, Ne);
            };
            W(xt, (Ee) => {
              G() ? Ee(Gt) : Ee(Se, -1);
            });
          }
          _(vt, Pt);
        },
        $$slots: { default: !0 }
      });
    };
    W($, (Ce) => {
      e(K) === "sort" ? Ce(ke) : e(K) === "mix" && y() ? Ce(He, 1) : e(K) === "filters" ? Ce(tt, 2) : e(K) === "stacks" ? Ce(pt, 3) : e(K) === "more" && Ce(mt, 4);
    });
  }
  Vn(Re, (Ce) => m(ee, Ce), () => e(ee));
  var ut = v(Re, 2);
  {
    var At = (Ce) => {
      var vt = Jm(), jt = Ge(vt), Pt = f(jt);
      {
        var xt = (Ne) => {
          var Xe = Vm(), $e = Ge(Xe), at = f($e), lt = f(at), qt = v(at, 2), Ut = f(qt), Et = v(qt, 2);
          {
            var Tt = (nn) => {
              var Zt = qm(), $t = v(Ge(Zt), 2), ra = f($t), sa = v($t, 2), xn = f(sa);
              I(
                (da) => {
                  C(ra, da), C(xn, k().stacks === 1 ? "stack" : "stacks");
                },
                [() => ft(k().stacks)]
              ), _(nn, Zt);
            };
            W(Et, (nn) => {
              k().stacks && nn(Tt);
            });
          }
          var Rt = v($e, 2);
          {
            var Lt = (nn) => {
              var Zt = Um();
              let $t;
              I(() => {
                $t = Ve(Zt, 1, "menu", null, $t, { go: !le().theirs }), Zt.disabled = se();
              }), X("click", Zt, () => q()()), _(nn, Zt);
            };
            W(Rt, (nn) => {
              q() && nn(Lt);
            });
          }
          var Jt = v(Rt, 2);
          {
            var dn = (nn) => {
              var Zt = Wm(), $t = f(Zt);
              I(() => {
                Zt.disabled = se(), C($t, te() ? "Put back" : "Take out");
              }), X("click", Zt, () => B()()), _(nn, Zt);
            };
            W(Jt, (nn) => {
              B() && nn(dn);
            });
          }
          var gn = v(Jt, 2);
          {
            var En = (nn) => {
              const Zt = /* @__PURE__ */ U(() => {
                const { name: Xn, photos: Fe } = le().one;
                return { name: Xn, photos: Fe };
              });
              var $t = Km();
              let ra;
              var sa = f($t), xn = f(sa), da = v(sa, 2);
              {
                var rr = (Xn) => {
                  var Fe = Ym(), _a = f(Fe);
                  I((Br) => C(_a, `in ${Br ?? ""}`), [() => ft(e(Zt).photos)]), _(Xn, Fe);
                };
                W(da, (Xn) => {
                  e(Zt).photos < k().photos && Xn(rr);
                });
              }
              I(() => {
                ra = Ve($t, 1, "menu not svelte-zne36e", null, ra, { go: le().theirs }), $t.disabled = se(), fe($t, "title", `${e(Zt).name ?? ""} is in none of the selected photos`), C(xn, `Not ${e(Zt).name ?? ""}`);
              }), X("click", $t, () => Ie(le().one)), _(nn, $t);
            };
            W(gn, (nn) => {
              le().one && nn(En);
            });
          }
          var In = v(gn, 2);
          {
            var sn = (nn) => {
              var Zt = Gm();
              let $t;
              var ra = f(Zt);
              {
                var sa = (xn) => {
                  var da = hn("Wrong person");
                  _(xn, da);
                };
                W(ra, (xn) => {
                  le().one || xn(sa);
                });
              }
              I(() => {
                $t = Ve(Zt, 1, "menu svelte-zne36e", null, $t, { round: le().one, open: e(K) === "who" }), Zt.disabled = se(), fe(Zt, "aria-label", le().one ? "Somebody else who is not in these" : null), fe(Zt, "aria-expanded", e(K) === "who");
              }), X("click", Zt, wt), _(nn, Zt);
            };
            W(In, (nn) => {
              le().all.length > 1 && nn(sn);
            });
          }
          var on = v(In, 2), Ln = v(on, 2);
          I(
            (nn) => {
              C(lt, nn), C(Ut, k().photos === 1 ? "photo" : "photos");
            },
            [() => ft(k().photos)]
          ), X("click", on, () => D()()), X("click", Ln, () => N()()), _(Ne, Xe);
        }, Gt = (Ne) => {
          var Xe = Xm(), $e = v(Ge(Xe), 2);
          X("click", $e, () => O()(!1)), _(Ne, Xe);
        };
        W(Pt, (Ne) => {
          k().photos ? Ne(xt) : Ne(Gt, -1);
        });
      }
      zn(jt, (Ne) => On?.(Ne));
      var Se = v(jt, 2);
      {
        var Ee = (Ne) => {
          J1(Ne, {
            get x() {
              return e(rt);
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
      Sa(1, jt, () => Hs, () => ({ duration: 180 })), Sa(2, jt, () => Hs, () => ({ duration: 120 })), _(Ce, vt);
    };
    W(ut, (Ce) => {
      w() && !h() && Ce(At);
    });
  }
  I(
    (Ce) => {
      _t = Ve(nt, 1, "glass lifts tally svelte-zne36e", null, _t, { paired: i().on, loading: g() }), fe(nt, "aria-busy", g()), C(ne, Ce), C(je, e(ye) === 1 ? "photo" : "photos"), ct = Ve(Le, 1, "glass lifts bar svelte-zne36e", null, ct, { chipped: e(Je) });
    },
    [() => e(ye) === null ? "…" : ft(e(ye))]
  ), Dr(Be, "clientWidth", (Ce) => m(V, Ce)), _(n, xe), Dt();
}
Bt(["click"]);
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
var t0 = /* @__PURE__ */ $n('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function us(n, t) {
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
  I(() => fe(s, "d", a[t.name])), _(n, r);
}
var n0 = /* @__PURE__ */ M('<span class="n"> </span>'), a0 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), r0 = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), s0 = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), o0 = /* @__PURE__ */ M('<button class="item own svelte-1rx2grp" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span></button>'), l0 = /* @__PURE__ */ M('<p class="quiet svelte-1rx2grp"> </p>'), i0 = /* @__PURE__ */ M('<button class="item own svelte-1rx2grp" data-item=""><span class="name">Get the Android app<small class="svelte-1rx2grp"> </small></span></button>'), c0 = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <!> <!> <p class="quiet svelte-1rx2grp"> </p></div>');
function u0(n, t) {
  It(t, !0), yn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [pl]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ U(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((A) => {
      const [z, E] = a[A.edge] ?? [`Up to ${A.edge} pixels`, "To zoom in further"];
      return { ...A, name: z, hint: E };
    })
  ]), s = /* @__PURE__ */ U(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ U(() => `${aa(t.keeping.done)} of ${aa(t.keeping.total)}`), l = /* @__PURE__ */ U(() => t.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ U(() => ({
    working: t.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    sealing: `Encrypting the photos already here: ${e(o)}. ${e(l)}`,
    wifi: `${t.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: t.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? ""), c = /* @__PURE__ */ U(() => t.keeping.updating === "failed" ? "That did not work. Try again" : t.keeping.byItself ? `Installs version ${t.keeping.app}, then open it again` : `Downloads version ${t.keeping.app} in your browser`);
  var u = c0(), d = f(u);
  bt(d, 21, () => e(r), (A) => A.edge, (A, z) => {
    var E = a0();
    let P;
    var F = f(E), j = f(F), O = v(j), D = f(O), N = v(F, 2);
    {
      var q = (B) => {
        var te = n0(), le = f(te);
        I((Q) => C(le, Q), [() => aa(e(z).bytes)]), _(B, te);
      };
      W(N, (B) => {
        e(z).bytes && B(q);
      });
    }
    I(() => {
      P = Ve(E, 1, "item svelte-1rx2grp", null, P, { on: e(z).edge === t.keeping.level }), fe(E, "aria-checked", e(z).edge === t.keeping.level), C(j, e(z).name), C(D, e(z).hint);
    }), X("click", E, () => e(z).edge !== t.keeping.level && t.onkeep(e(z).edge)), _(A, E);
  });
  var g = v(d, 2);
  {
    var h = (A) => {
      var z = s0(), E = f(z);
      {
        var P = (O) => {
          var D = r0(), N = f(D);
          let q;
          I(() => q = Xt(N, "", q, { width: `${e(s) * 100}%` })), _(O, D);
        };
        W(E, (O) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && O(P);
        });
      }
      var F = v(E, 2), j = f(F);
      I(() => C(j, e(i))), _(A, z);
    };
    W(g, (A) => {
      t.keeping.level && e(i) && A(h);
    });
  }
  var w = v(g, 2);
  {
    var k = (A) => {
      var z = o0(), E = f(z), P = f(E), F = v(P), j = f(F);
      I(() => {
        z.disabled = t.keeping.updating === "working", C(P, t.keeping.updating === "working" ? "Updating…" : "Update this app"), C(j, e(c));
      }), X("click", z, () => t.onupdate()), _(A, z);
    };
    W(w, (A) => {
      t.keeping.app && t.keeping.closed && A(k);
    });
  }
  var b = v(w, 2);
  {
    var p = (A) => {
      var z = l0(), E = f(z);
      I(() => C(E, `This app is up to date, at version ${t.keeping.latest ?? ""}.`)), _(A, z);
    }, y = (A) => {
      var z = i0(), E = f(z), P = v(f(E)), F = f(P);
      I(() => {
        z.disabled = t.keeping.updating === "working", C(F, t.keeping.updating === "failed" ? e(c) : "It brings photos in with the app closed");
      }), X("click", z, () => t.onupdate()), _(A, z);
    };
    W(b, (A) => {
      t.keeping.latest ? A(p) : t.keeping.app && !t.keeping.closed && A(y, 1);
    });
  }
  var S = v(b, 2), T = f(S);
  I(() => C(T, `${t.keeping.sealed ? "Kept photos are encrypted, and open" : "Kept photos open"} without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.`)), _(n, u), Dt();
}
Bt(["click"]);
var d0 = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function Qr(n, t) {
  It(t, !0);
  let a = re(t, "slim", 3, !1), r = /* @__PURE__ */ J(null);
  yn(() => e(r).focus({ preventScroll: !0 }));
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
  var o = d0();
  let l;
  var i = f(o);
  To(i, () => t.children), Vn(o, (c) => m(r, c), () => e(r)), zn(o, (c) => On?.(c)), I(() => {
    l = Ve(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), fe(o, "aria-label", t.label);
  }), X("keydown", o, function(...c) {
    _l?.apply(this, c);
  }), Sa(1, o, () => s, () => ({ duration: 240 })), Sa(2, o, () => s, () => ({ duration: 120 })), _(n, o), Dt();
}
Bt(["keydown"]);
var f0 = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function v0(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(!1);
  const r = /* @__PURE__ */ U(() => Zd(t.size) / 100);
  function s(b) {
    const p = ho(t.size, b);
    p !== null && t.onzoom(p);
  }
  function o(b) {
    const p = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    p && (b.preventDefault(), b.stopPropagation(), s(p));
  }
  var l = f0();
  let i, c;
  var u = f(l), d = f(u);
  us(d, { name: "smaller" });
  var g = v(u, 2), h = v(f(g), 4), w = v(g, 2), k = f(w);
  us(k, { name: "larger" }), I(
    (b, p) => {
      i = Ve(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Xt(l, "", c, { "--at": e(r) }), u.disabled = b, fe(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), gr(h, e(r) * 100), w.disabled = p;
    },
    [
      () => ho(t.size, -1) === null,
      () => ho(t.size, 1) === null
    ]
  ), X("click", u, () => s(-1)), X("input", h, (b) => t.onzoom(Qd(b.currentTarget.valueAsNumber))), X("keydown", h, o), X("pointerdown", h, () => m(a, !0)), X("pointerup", h, () => m(a, !1)), Ot("pointercancel", h, () => m(a, !1)), X("change", h, () => m(a, !1)), X("click", w, () => s(1)), _(n, l), Dt();
}
Bt([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const xs = (n, t = Qt, a = Qt, r = Qt, s) => {
  let o = /* @__PURE__ */ xo(() => xi(s?.(), !1));
  var l = p0(), i = f(l);
  us(i, {
    get name() {
      return t();
    }
  }), I(() => {
    fe(l, "aria-label", a()), l.disabled = e(o);
  }), X("click", l, function(...c) {
    r()?.apply(this, c);
  }), _(n, l);
}, qc = (n, t = Qt, a = Qt, r = Qt, s = Qt) => {
  var o = _0();
  bt(o, 21, a, (l) => l.value, (l, i) => {
    var c = w0();
    let u;
    var d = f(c);
    I(() => {
      u = Ve(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), fe(c, "aria-checked", e(i).value === r()), C(d, e(i).label);
    }), X("click", c, () => s()(e(i).value)), _(l, c);
  }), I(() => fe(o, "aria-label", t())), _(n, o);
};
var h0 = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), g0 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), p0 = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), m0 = /* @__PURE__ */ M("<!> <!> <!>", 1), w0 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), _0 = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), b0 = /* @__PURE__ */ M('<button aria-label="People"><!></button>'), y0 = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), x0 = /* @__PURE__ */ M('<button><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd"> </span></span></button>'), k0 = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), S0 = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), M0 = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), E0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), T0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), A0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), R0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), P0 = /* @__PURE__ */ M('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), z0 = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), O0 = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), L0 = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), C0 = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), N0 = /* @__PURE__ */ M('<button class="clear svelte-cmxzsd">Accounts</button>'), I0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), D0 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), j0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), F0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), B0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), H0 = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), q0 = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), U0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), W0 = /* @__PURE__ */ M('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function Y0(n, t) {
  It(t, !0);
  const a = (Se, Ee = Qt, Ne = Qt, Xe = Qt, $e) => {
    let at = /* @__PURE__ */ xo(() => xi($e?.(), 0));
    var lt = g0();
    let qt;
    var Ut = f(lt);
    us(Ut, {
      get name() {
        return Ne();
      }
    });
    var Et = v(Ut, 2);
    {
      var Tt = (Rt) => {
        var Lt = h0(), Jt = f(Lt);
        I(() => C(Jt, e(at))), _(Rt, Lt);
      };
      W(Et, (Rt) => {
        e(at) && Rt(Tt);
      });
    }
    I(() => {
      qt = Ve(lt, 1, "tool svelte-cmxzsd", null, qt, { on: e(ye) === Ee() }), fe(lt, "aria-label", Xe()), fe(lt, "aria-expanded", e(ye) === Ee());
    }), X("click", lt, (Rt) => Ie(Ee(), Rt)), _(Se, lt);
  }, r = (Se) => {
    var Ee = m0(), Ne = Ge(Ee);
    a(Ne, () => "stacks", () => "stacks", () => "Stacks");
    var Xe = v(Ne, 2);
    a(Xe, () => "zoom", () => "zoom", () => "Zoom");
    var $e = v(Xe, 2);
    xs($e, () => e(qe) === "dark" ? "sun" : "moon", () => e(qe) === "dark" ? "White background" : "Black background", () => () => m(qe, Ni(e(qe) === "dark" ? "light" : "dark"), !0)), _(Se, Ee);
  };
  let s = re(t, "facets", 3, null), o = re(t, "filters", 19, () => ({})), l = re(t, "sort", 3, "newest"), i = re(t, "dates", 3, null), c = re(t, "stacking", 19, () => ({ on: !1, level: null })), u = re(t, "total", 3, null), d = re(t, "tiles", 3, null), g = re(t, "stacked", 3, null), h = re(t, "loading", 3, !1), w = re(t, "day", 3, null), k = re(t, "selecting", 3, !1), b = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), p = re(t, "onfilter", 3, () => {
  }), y = re(t, "onsort", 3, () => {
  }), S = re(t, "mixes", 3, null), T = re(t, "mix", 19, () => ({})), A = re(t, "onmix", 3, () => {
  }), z = re(t, "ondates", 3, () => {
  }), E = re(t, "onstack", 3, () => {
  }), P = re(t, "onzoom", 3, () => {
  }), F = re(t, "onclear", 3, () => {
  }), j = re(t, "onday", 3, () => {
  }), O = re(t, "onleaveday", 3, () => {
  }), D = re(t, "onselecting", 3, () => {
  }), N = re(t, "oncopy", 3, () => {
  }), q = re(t, "onstackthese", 3, null), B = re(t, "ontakeout", 3, null), te = re(t, "seeingOut", 3, !1), le = re(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), Q = re(t, "onnot", 3, () => {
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
  }), V = re(t, "onlookkeep", 3, () => {
  }), be = re(
    t,
    "onupdate",
    3,
    () => {
    }
    // or to do it now
  ), ye = /* @__PURE__ */ J(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), ue = /* @__PURE__ */ J(0), ve = null, pe = /* @__PURE__ */ J(null), qe = /* @__PURE__ */ J(Ht(Ci())), Z = /* @__PURE__ */ J(
    !1
    // the corner's icon has opened into its words
  );
  const we = /* @__PURE__ */ U(() => d() ?? u()), ce = /* @__PURE__ */ U(() => c().on ? g() ?? 0 : 0), me = /* @__PURE__ */ U(() => jd(s(), o())), Je = /* @__PURE__ */ U(() => Fd(e(me), o())), et = /* @__PURE__ */ U(() => k() && !w()), De = (Se, Ee) => `${ft(Se)} ${Se === 1 ? Ee : Ee + "s"}`, Oe = {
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
  ])), Ye = /* @__PURE__ */ U(() => e(Te).find(({ ways: Se }) => Se.some((Ee) => Ee.value === l()))), rt = /* @__PURE__ */ U(() => e(Ze).find((Se) => Se.value === l())?.label ?? "");
  function wt(Se) {
    p()(Se.dimension, o()[Se.dimension].filter((Ee) => Ee !== Se.value));
  }
  function Ie(Se, Ee) {
    ve = Ee.currentTarget;
    const { left: Ne, width: Xe } = ve.getBoundingClientRect();
    m(ue, Ne + Xe / 2), m(ye, e(ye) === Se ? "" : Se, !0);
  }
  zt(() => e(ye) ? _o(() => m(ye, "")) : void 0), zt(() => e(et) && !e(ye) ? _o(() => D()(!1)) : void 0);
  function Qe(Se) {
    Se.key !== "Escape" || !e(ye) || (m(ye, ""), ve?.focus({ preventScroll: !0 }));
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
  yn(() => {
    const Se = document.documentElement.style, Ee = new ResizeObserver(() => Se.setProperty("--header-h", `calc(${e(pe).offsetHeight}px - var(--header-top))`));
    Ee.observe(e(pe));
    for (const [Ne, Xe] of Object.entries(Re)) Se.setProperty(Ne, Xe);
    return () => {
      Ee.disconnect();
      for (const Ne in Re) Se.removeProperty(Ne);
    };
  });
  var Ue = W0();
  Ot("keydown", bn, Qe), Ot("click", bn, xe, !0);
  var nt = Ge(Ue);
  let _t;
  var Mt = f(nt);
  let ie;
  var ne = f(Mt), Ae = v(Mt, 2), je = f(Ae), it = v(Ae, 2);
  {
    var yt = (Se) => {
      var Ee = b0();
      let Ne;
      var Xe = f(Ee);
      us(Xe, { name: "person" }), I(() => Ne = Ve(Ee, 1, "corner svelte-cmxzsd", null, Ne, { away: e(Z), beside: K() })), X("click", Ee, () => G()()), _(Se, Ee);
    };
    W(it, (Se) => {
      G() && !w() && Se(yt);
    });
  }
  var Be = v(it, 2);
  {
    var Le = (Se) => {
      var Ee = y0();
      let Ne;
      var Xe = f(Ee);
      us(Xe, { name: "keep" }), I(() => {
        Ne = Ve(Ee, 1, "corner svelte-cmxzsd", null, Ne, { away: e(Z) }), fe(Ee, "aria-expanded", e(ye) === "keep");
      }), X("click", Ee, ($e) => Ie("keep", $e)), _(Se, Ee);
    };
    W(Be, (Se) => {
      K() && !w() && Se(Le);
    });
  }
  var ct = v(Be, 2);
  {
    var ht = (Se) => {
      var Ee = x0();
      let Ne;
      var Xe = f(Ee);
      us(Xe, { name: "out" });
      var $e = v(Xe), at = f($e), lt = f(at);
      I(() => {
        Ne = Ve(Ee, 1, "out svelte-cmxzsd", null, Ne, { open: e(Z) }), fe(Ee, "aria-label", $a ? "Stop viewing" : "Sign out"), fe(Ee, "aria-expanded", e(Z)), C(lt, $a ? "Stop viewing" : "Sign out");
      }), X("click", Ee, he), _(Se, Ee);
    };
    W(ct, (Se) => {
      ge() && !w() && Se(ht);
    });
  }
  var kt = v(ct, 2);
  {
    var gt = (Se) => {
      var Ee = S0();
      bt(Ee, 21, () => e(Je), (Ne) => Ne.dimension + " " + Ne.value, (Ne, Xe) => {
        var $e = k0(), at = f($e), lt = f(at);
        I(() => {
          fe($e, "aria-label", `Remove ${e(Xe).title ?? ""}: ${e(Xe).label ?? ""}`), C(lt, e(Xe).label);
        }), X("click", $e, () => wt(e(Xe))), _(Ne, $e);
      }), _(Se, Ee);
    };
    W(kt, (Se) => {
      e(Je).length && !w() && Se(gt);
    });
  }
  Vn(nt, (Se) => m(pe, Se), () => e(pe));
  var $ = v(nt, 2);
  let ke;
  var He = f($);
  {
    var tt = (Se) => {
      var Ee = z0(), Ne = Ge(Ee);
      xs(Ne, () => "close", () => "Stop selecting", () => () => D()(!1));
      var Xe = v(Ne, 2), $e = f(Xe);
      {
        var at = (Et) => {
          var Tt = E0(), Rt = Ge(Tt), Lt = f(Rt), Jt = v(Rt, 2);
          {
            var dn = (gn) => {
              var En = M0(), In = f(En);
              I((sn) => C(In, sn), [() => De(b().stacks, "stack")]), _(gn, En);
            };
            W(Jt, (gn) => {
              b().stacks && gn(dn);
            });
          }
          I((gn) => C(Lt, gn), [() => De(b().photos, "photo")]), _(Et, Tt);
        }, lt = (Et) => {
          var Tt = T0();
          _(Et, Tt);
        };
        W($e, (Et) => {
          b().photos ? Et(at) : Et(lt, -1);
        });
      }
      var qt = v(Xe, 2);
      {
        var Ut = (Et) => {
          var Tt = P0(), Rt = Ge(Tt);
          {
            var Lt = (sn) => {
              a(sn, () => "who", () => "person", () => "Who is not in these photos");
            };
            W(Rt, (sn) => {
              le().all.length && sn(Lt);
            });
          }
          var Jt = v(Rt, 2), dn = v(Jt, 2);
          {
            var gn = (sn) => {
              var on = A0();
              I(() => on.disabled = se()), X("click", on, () => q()()), _(sn, on);
            };
            W(dn, (sn) => {
              q() && sn(gn);
            });
          }
          var En = v(dn, 2);
          {
            var In = (sn) => {
              var on = R0(), Ln = f(on);
              I(() => {
                on.disabled = se(), C(Ln, te() ? "Put back" : "Take out");
              }), X("click", on, () => B()()), _(sn, on);
            };
            W(En, (sn) => {
              B() && sn(In);
            });
          }
          X("click", Jt, () => N()()), _(Et, Tt);
        };
        W(qt, (Et) => {
          b().photos && Et(Ut);
        });
      }
      _(Se, Ee);
    }, pt = (Se) => {
      var Ee = O0(), Ne = Ge(Ee);
      xs(Ne, () => "close", () => "Back to all photos", () => () => O()());
      var Xe = v(Ne, 2);
      xs(Xe, () => "back", () => "Previous day", () => () => j()(w().previous), () => !w().previous);
      var $e = v(Xe, 2);
      xs($e, () => "next", () => "Next day", () => () => j()(w().next), () => !w().next);
      var at = v($e, 2);
      r(at), _(Se, Ee);
    }, mt = (Se) => {
      var Ee = L0(), Ne = Ge(Ee);
      a(Ne, () => "filters", () => "filter", () => "Filters", () => e(Je).length);
      var Xe = v(Ne, 2);
      a(Xe, () => "sort", () => "sort", () => "Sort");
      var $e = v(Xe, 2);
      {
        var at = (Ut) => {
          a(Ut, () => "mix", () => "mix", () => "Style");
        };
        W($e, (Ut) => {
          S() && Ut(at);
        });
      }
      var lt = v($e, 2);
      r(lt);
      var qt = v(lt, 2);
      xs(qt, () => "select", () => "Select", () => () => D()(!0)), _(Se, Ee);
    };
    W(He, (Se) => {
      e(et) ? Se(tt) : w() ? Se(pt, 1) : Se(mt, -1);
    });
  }
  zn($, (Se) => On?.(Se));
  var ut = v($, 2);
  {
    var At = (Se) => {
      Qr(Se, {
        label: "Filters",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          var Xe = I0(), $e = Ge(Xe), at = v(f($e), 2);
          {
            var lt = (Tt) => {
              var Rt = C0(), Lt = Ge(Rt), Jt = f(Lt), dn = v(Lt, 2);
              I((gn) => C(Jt, gn), [
                () => e(we) === null ? "" : De(e(we), "photo")
              ]), X("click", dn, () => F()()), _(Tt, Rt);
            }, qt = (Tt) => {
              var Rt = N0();
              X("click", Rt, () => location.assign("/accounts")), _(Tt, Rt);
            };
            W(at, (Tt) => {
              e(Je).length ? Tt(lt) : cs && Tt(qt, 1);
            });
          }
          var Ut = v($e, 2), Et = f(Ut);
          Bd(Et, {
            get dimensions() {
              return e(me);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return p();
            }
          }), _(Ee, Xe);
        },
        $$slots: { default: !0 }
      });
    }, Ce = (Se) => {
      Qr(Se, {
        label: "Sort",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          var Xe = B0(), $e = v(Ge(Xe), 2), at = f($e);
          bt(at, 21, () => e(Te), (Tt) => Tt.name, (Tt, Rt) => {
            var Lt = D0();
            let Jt;
            var dn = f(Lt), gn = f(dn);
            I(() => {
              Jt = Ve(Lt, 1, "item svelte-cmxzsd", null, Jt, { on: e(Rt) === e(Ye) }), fe(Lt, "aria-checked", e(Rt) === e(Ye)), C(gn, e(Rt).name);
            }), X("click", Lt, () => e(Rt) !== e(Ye) && y()(e(Rt).ways[0].value)), _(Tt, Lt);
          });
          var lt = v(at, 2);
          {
            var qt = (Tt) => {
              var Rt = j0(), Lt = f(Rt);
              qc(Lt, () => "Order", () => e(Ye).ways, l, y), _(Tt, Rt);
            };
            W(lt, (Tt) => {
              e(Ye) && Tt(qt);
            });
          }
          var Ut = v(lt, 2);
          {
            var Et = (Tt) => {
              var Rt = F0(), Lt = v(f(Rt), 2);
              qc(Lt, () => "Dates", () => Fi, i, z), Sa(3, Rt, () => e0, () => ({ duration: 200 })), _(Tt, Rt);
            };
            W(Ut, (Tt) => {
              i() !== null && Tt(Et);
            });
          }
          _(Ee, Xe);
        },
        $$slots: { default: !0 }
      });
    }, vt = (Se) => {
      Qr(Se, {
        label: "Style",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          var Xe = H0(), $e = f(Xe);
          Ud($e, {
            get groups() {
              return S();
            },
            get mix() {
              return T();
            },
            get onmix() {
              return A();
            }
          }), _(Ee, Xe);
        },
        $$slots: { default: !0 }
      });
    }, jt = (Se) => {
      Qr(Se, {
        label: "Stacks",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          var Xe = q0(), $e = f(Xe);
          {
            let at = /* @__PURE__ */ U(() => s()?.stacking), lt = /* @__PURE__ */ U(() => !h() && u() !== null && u() === d());
            Wd($e, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(at);
              },
              get selected() {
                return b();
              },
              get none() {
                return e(lt);
              },
              get onstack() {
                return E();
              }
            });
          }
          _(Ee, Xe);
        },
        $$slots: { default: !0 }
      });
    }, Pt = (Se) => {
      Qr(Se, {
        label: "Keep on this phone",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          var Xe = U0(), $e = v(Ge(Xe), 2);
          u0($e, {
            get keeping() {
              return K();
            },
            get onkeep() {
              return ee();
            },
            get onlook() {
              return V();
            },
            get onupdate() {
              return be();
            }
          }), _(Ee, Xe);
        },
        $$slots: { default: !0 }
      });
    }, xt = (Se) => {
      Qr(Se, {
        label: "Who is not in these photos",
        get from() {
          return e(ue);
        },
        children: (Ee, Ne) => {
          Yd(Ee, {
            get people() {
              return le().all;
            },
            get disabled() {
              return se();
            },
            onnot: (Xe) => {
              m(ye, ""), Q()(Xe);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, Gt = (Se) => {
      Qr(Se, {
        label: "Zoom",
        get from() {
          return e(ue);
        },
        slim: !0,
        children: (Ee, Ne) => {
          v0(Ee, {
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
    W(ut, (Se) => {
      e(ye) === "filters" ? Se(At) : e(ye) === "sort" ? Se(Ce, 1) : e(ye) === "mix" && S() ? Se(vt, 2) : e(ye) === "stacks" ? Se(jt, 3) : e(ye) === "keep" && K() ? Se(Pt, 4) : e(ye) === "who" && le().all.length ? Se(xt, 5) : e(ye) === "zoom" && Se(Gt, 6);
    });
  }
  I(
    (Se, Ee) => {
      _t = Ve(nt, 1, "title svelte-cmxzsd", null, _t, { three: G() && K() && !w() }), fe(Mt, "aria-busy", h()), ie = Ve(Mt, 1, "svelte-cmxzsd", null, ie, { loading: h() }), C(ne, Se), C(je, Ee), ke = Ve($, 1, "glass pill svelte-cmxzsd", null, ke, { picking: e(et) });
    },
    [
      () => w() ? wr(w().day, "short") : e(we) === null ? "Photos" : De(e(we), "photo"),
      () => [
        $a && `Viewing as ${$a}`,
        w() ? e(we) !== null && De(e(we), "photo") : e(rt),
        e(ce) > 0 && De(e(ce), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), _(n, Ue), Dt();
}
Bt(["click"]);
const go = 12, $d = (n, t, a) => ({ name: "AES-GCM", iv: n, additionalData: new TextEncoder().encode(`${t}/${a}`) });
async function K0(n, t, a, r) {
  const s = crypto.getRandomValues(new Uint8Array(go)), o = new Uint8Array(await crypto.subtle.encrypt($d(s, t, a), n, r)), l = new Uint8Array(go + o.length);
  return l.set(s), l.set(o, go), l;
}
async function G0(n, t, a, r) {
  return crypto.subtle.decrypt($d(new Uint8Array(r, 0, go), t, a), n, new Uint8Array(r, go));
}
const Xi = "index.json", V0 = /^(sealed|pictures)-(\d+|full)$/, yl = () => navigator.storage.getDirectory(), Ji = (n, t) => `${t ? "pictures" : "sealed"}-${Ro(n)}`;
async function Zi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (
    const a of
    /** @type {any} */
    (await yl()).keys()
  ) {
    const [, r, s] = V0.exec(a) ?? [];
    n.includes(r) && t.add(Md(s));
  }
  return [...t];
}
const ef = () => Zi(["sealed", "pictures"]), tf = () => Zi(["pictures"]);
async function gi(n, { create: t = !1, plain: a = !1 } = {}) {
  const r = await (await yl()).getDirectoryHandle(Ji(n, a), { create: t });
  let s = [];
  try {
    s = JSON.parse(await (await (await r.getFileHandle(Xi)).getFile()).text());
  } catch (o) {
    if (o.name !== "NotFoundError" && !(o instanceof SyntaxError)) throw o;
  }
  return { folder: r, packs: s };
}
async function nf(n) {
  (await tf()).includes(n) && await (await yl()).removeEntry(Ji(n, !0), { recursive: !0 });
}
async function af(n) {
  await nf(n), (await Zi(["sealed"])).includes(n) && await (await yl()).removeEntry(Ji(n, !1), { recursive: !0 });
}
class Ps extends Error {
}
async function rf(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new Ps("could not be written", { cause: r });
  }
}
let X0 = 0;
async function sf(n, t, a, r) {
  const s = await Promise.all(r.map(({ s: l, bytes: i }) => K0(t, Ro(a), l, i))), o = `${Date.now().toString(36)}-${X0++}`;
  try {
    await rf(n, o, new Blob(s));
  } catch (l) {
    throw await n.removeEntry(o).catch(() => {
    }), l;
  }
  return { name: o, ids: r.map(({ s: l }) => l), sizes: s.map((l) => l.length) };
}
async function J0(n, { name: t, ids: a, sizes: r }) {
  const s = new Uint8Array(await (await (await n.getFileHandle(t)).getFile()).arrayBuffer());
  let o = 0;
  const l = a.map((i, c) => ({ s: i, bytes: s.subarray(o, o += r[c]) }));
  return o === s.length ? l : null;
}
async function Z0(n, t, a, r) {
  const s = r.length > 1 ? [r[0], r[r.length - 1]] : r;
  for (const { name: o, ids: l, sizes: i } of s) {
    const c = await (await (await n.getFileHandle(o)).getFile()).slice(0, i[0]).arrayBuffer();
    if (await G0(t, Ro(a), l[0], c).then(() => !0, () => !1)) return !0;
  }
  return !s.length;
}
const of = (n, t) => rf(n, Xi, JSON.stringify(t));
async function pi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Xi && t.add(a);
  return t;
}
async function Ko(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const Q0 = {
  goesOn: !0,
  can: () => !0,
  app: () => ta.version?.() ?? 1,
  // which the first does not say
  update: () => ta.update?.(),
  byItself: () => (ta.version?.() ?? 1) > 5,
  // version 5 asks for it where it no longer is
  level: () => Md(ta.level()),
  choose: (n) => ta.keep(Ro(n)),
  lock: () => ta.lock(),
  /** A later one sees to this itself. The first shows what it kept for the owner to whoever is signed in. */
  signedIn(n) {
    !ta.version && n && this.level() && ta.keep("0");
  },
  /** It says how far it is with `photosapp`, as `{state, done, total}`, and `{updating}` of `update`. */
  follow(n) {
    window.addEventListener("photosapp", (t) => n(
      /** @type {CustomEvent} */
      t.detail
    )), n(JSON.parse(ta.told()));
  },
  async settle() {
    ta.sync();
    for (const n of await ef()) await af(n);
    return null;
  }
};
function $0(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const lf = "photos.keep", ew = 4, cf = 3e3, uf = 3e7, Nl = () => Math.max(0, Number(localStorage.getItem(lf)) || 0), ol = () => navigator.serviceWorker.controller?.postMessage({ kept: !0 });
async function mi({ folder: n, packs: t }) {
  await of(n, t), ol();
}
async function tw({ edge: n, size: t, list: a }, r, s) {
  const o = await fetch(`/many/${Ro(n)}/${a.join(",")}`, { signal: s });
  if (!o.ok) throw new Error(`/many ${o.status}`);
  const l = new Uint8Array(await o.arrayBuffer()), i = $0(l);
  if (i.length !== a.length) throw new Error("/many was cut short");
  const c = i.flatMap((u, d) => u ? [{ s: a[d], bytes: l.subarray(...u) }] : []);
  !c.length || s.aborted || t.packs.push(await sf(t.folder, r, n, c));
}
const Il = (n) => n.reduce((t, a) => t + a, 0);
async function df(n, t) {
  const a = new AbortController(), r = AbortSignal.any([n, a.signal]);
  let s = null;
  const o = (l) => {
    s ??= l, a.abort();
  };
  return await Promise.all(Array.from({ length: ew }, () => t(r).catch(o))), s;
}
async function nw(n, t, a) {
  const r = [];
  for (const i of await tf()) {
    const { folder: c, packs: u } = await gi(i, { plain: !0 }), d = await pi(c);
    r.push({ edge: i, folder: c, packs: u.filter(({ name: g }) => d.has(g)) });
  }
  if (!r.length) return;
  const s = Il(r.flatMap(({ packs: i }) => i.flatMap(({ sizes: c }) => c)));
  let o = 0;
  a({ state: "sealing", done: o, total: s });
  const l = s > uf ? await ff() : null;
  try {
    for (const { edge: i, folder: c, packs: u } of r) {
      const d = await gi(i, { create: !0 }), g = await pi(d.folder);
      d.packs = d.packs.filter(({ name: S }) => g.delete(S)), await Ko(d.folder, g);
      const h = new Set(d.packs.flatMap(({ ids: S }) => S)), w = [];
      let k = performance.now();
      const b = async () => {
        for (let S = !1; ; S = !0) {
          const T = w.splice(0);
          try {
            await mi(d), await Ko(c, T.map(({ pack: A }) => A.name));
          } catch (A) {
            const z = T.pop();
            if (!(A instanceof Ps) || !z) throw A;
            if (w.unshift(...T), u.push(z.pack), o -= Il(z.pack.sizes), !z.sealed) continue;
            d.packs.splice(d.packs.indexOf(z.sealed), 1), await Ko(d.folder, [z.sealed.name]);
            continue;
          }
          if (S && !T.length) throw new Ps("no room for a pack and the index");
          return T.length;
        }
      };
      let p = Promise.resolve(0);
      const y = () => (k = performance.now(), p = p.catch(() => 0).then(b));
      for (; ; ) {
        const S = await df(t, async (A) => {
          for (let z; !A.aborted && (z = u.shift()); ) {
            try {
              const E = z.ids.every((F) => h.has(F)) ? null : await J0(c, z), P = E && await sf(d.folder, n, i, E);
              P && d.packs.push(P), w.push({ pack: z, sealed: P });
            } catch (E) {
              throw u.push(z), E;
            }
            o += Il(z.sizes), a({ done: o }), performance.now() - k > cf && await y();
          }
        }), T = await y();
        if (t.aborted) return;
        if (!S && !u.length) break;
        if (S && !(S instanceof Ps)) throw S;
        if (!T) throw S ?? new Ps("no room for the index");
      }
      await nf(i);
    }
  } finally {
    l?.release().catch(() => {
    });
  }
  ol();
}
async function ff() {
  try {
    return await navigator.wakeLock?.request("screen");
  } catch {
    return null;
  }
}
const aw = {
  goesOn: !1,
  needsKey: !0,
  can: () => "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}),
  level: Nl,
  app: () => /Android/.test(navigator.userAgent) ? 0 : 1 / 0,
  choose(n) {
    localStorage.setItem(lf, String(n)), n && navigator.storage?.persist?.();
  },
  async settle({ signal: n, key: t, read: a, show: r, again: s, wifi: o }) {
    const l = Nl();
    for (const g of await ef()) g > l && await af(g);
    if (ol(), !l)
      return r({ state: "", done: 0, total: 0 }), null;
    if (!t) throw new Error("no key");
    if (await nw(t, n, r), n.aborted) return null;
    const i = await a(n), c = [];
    let u = 0, d = 0;
    for (const { edge: g, bytes: h, photos: w } of i) {
      if (g > l || !w.length) continue;
      const { folder: k, packs: b } = await gi(g, { create: !0 }), p = await pi(k);
      let y = b.filter(({ name: E }) => p.has(E));
      await Z0(k, t, g, y) || (y = []);
      const { good: S, missing: T } = Hh(w, y);
      for (const { name: E } of S) p.delete(E);
      await Ko(k, p), S.length < b.length && await of(k, S);
      const A = { folder: k, packs: S }, z = h / w.length;
      d += h, u += z * (w.length - T.length);
      for (const E of Bh(T, Fh(g))) c.push({ size: A, edge: g, list: E, each: z });
    }
    return ol(), n.aborted || (r({ done: u, total: d, state: c.length ? "working" : "kept" }), !c.length) ? null : async (g) => {
      const h = new Set(c.map(({ size: k }) => k)), w = d - u > uf ? await ff() : null;
      try {
        await g();
        let k = performance.now();
        const b = await df(n, async (p) => {
          for (let y; !p.aborted && (y = c.shift()); ) {
            if (o(), Nl() !== l) return void s();
            await tw(y, t, p), u += y.each * y.list.length, p.aborted || r({ done: u }), !(performance.now() - k < cf) && (k = performance.now(), await mi(y.size));
          }
        });
        for (const p of h) await mi(p).catch(() => {
        });
        if (b) throw b;
      } finally {
        w?.release().catch(() => {
        });
      }
      n.aborted || r({ state: "kept", done: d });
    };
  }
}, Sn = ta ? Q0 : aw, No = "photos.keep.views", rw = 3e4, sw = 5 * 6e4, ow = () => "serviceWorker" in navigator && "caches" in window && Sn.can();
class Dl extends Error {
}
function lw({ onState: n, onSaid: t, views: a }) {
  const r = { level: Sn.level(), offers: null, app: 0, latest: 0, updating: "", byItself: !1, state: "", done: 0, total: 0, closed: Sn.goesOn, sealed: !Sn.goesOn || Sn.app() > 2 };
  let s = new AbortController(), o = Promise.resolve(), l = null, i = 0, c = 0, u = !1, d = 0;
  const g = (D) => {
    Object.assign(r, D), n({ ...r });
  }, h = Sn.follow ? () => {
  } : g, w = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), k = () => {
    if (w()) throw new Dl();
  }, b = () => navigator.serviceWorker.controller;
  function p() {
    return new Promise((D) => {
      const { port1: N, port2: q } = new MessageChannel();
      N.onmessage = ({ data: B }) => D(B), b().postMessage({ ask: "check", key: !!(Sn.needsKey && Sn.level()) }, [q]);
    });
  }
  async function y() {
    if (!b()) return;
    i = Date.now();
    const D = await p();
    if (t(D), !D.signedOut) {
      if (Sn.signedIn?.(D.who), !D.offline)
        return l = D.key ?? null, z(D.mark);
      i = 0, Sn.level() && r.state !== "kept" && h({ state: "offline" });
    }
  }
  async function S(D) {
    const N = await fetch("/api/pictures", { signal: D });
    if (!N.ok) throw new Error(`/api/pictures ${N.status}`);
    const q = await N.json(), B = qh(q);
    return d = q.app?.version ?? 0, g({ offers: Uh(B) }), T(), B;
  }
  function T() {
    if (!d) return;
    const D = d > Sn.app();
    g({
      app: D ? d : 0,
      latest: D || !Sn.update ? 0 : Sn.app(),
      byItself: Sn.byItself?.() ?? !1
    });
  }
  async function A() {
    T();
    const D = await fetch("/api/mark", { cache: "no-store" });
    D.ok && (d = (await D.json()).app ?? d, T());
  }
  function z(D = null) {
    s.abort(), s = new AbortController(), clearTimeout(c);
    const { signal: N } = s;
    u = !1;
    const q = () => navigator.locks.request("keep", { signal: N }, () => E(N, D));
    return o = o.then(q).catch((B) => {
      if (N.aborted) return;
      const te = B instanceof Ps;
      u = B instanceof Dl, h({ state: te ? "full" : u ? "wifi" : "offline" }), !te && !u && (c = setTimeout(() => z(D), rw));
    }), o;
  }
  async function E(D, N) {
    if (D.aborted) return;
    const q = Sn.level();
    g({ level: q });
    const B = await Sn.settle({ signal: D, key: l, read: S, show: h, again: () => z(), wifi: k });
    if (!q || D.aborted) return;
    if (w()) {
      if (B) throw new Dl();
      u = await F(N);
      return;
    }
    const te = () => j(D, N);
    await (B ? B(te) : te());
  }
  const P = (D) => `${D} ${JSON.stringify(a().map((N) => N(null)))}`, F = async (D) => !!D && (localStorage.getItem(No) !== P(D) || !await caches.has(Ih(D)));
  async function j(D, N) {
    if (!await F(N)) return;
    localStorage.removeItem(No);
    const q = P(N);
    for (const B of a())
      for (let te = null; ; ) {
        k();
        const le = await fetch(B(te), { signal: D, priority: "low", headers: { [Dh]: "1" } });
        if (!le.ok) throw new Error(`the lists ${le.status}`);
        if (te = (await le.json()).next, !te) break;
      }
    localStorage.setItem(No, q);
  }
  const O = () => {
    document.hidden || navigator.onLine && (u || r.state === "offline" || r.state === "wifi" || Date.now() - i > sw) && y();
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(D) {
      Sn.follow ? Sn.follow(g) : g({}), navigator.serviceWorker.addEventListener("message", ({ data: N }) => N.news ? y() : t(N)), document.addEventListener("visibilitychange", O), window.addEventListener("online", O), navigator.connection?.addEventListener?.("change", O), navigator.serviceWorker.addEventListener("controllerchange", () => i && y()), D && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, b() || await new Promise((N) => navigator.serviceWorker.addEventListener("controllerchange", N, { once: !0 })), await y();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => (r.offers ? A() : S()).catch(() => {
    }),
    /** Gets the app there is, or a later one. The browser is given a link that needs no sign-in, as it may leave the
     * download to something that has none. The app opens it outside, where it is of another address than the page. */
    async update() {
      if (g({ updating: "working" }), Sn.byItself?.()) return Sn.update();
      try {
        const D = await fetch("/api/app", { cache: "no-store" });
        if (!D.ok) throw new Error(`/api/app ${D.status}`);
        const { path: N, outside: q } = await D.json();
        location.assign(`${Sn.goesOn ? q : ""}${N}`), g({ updating: "" });
      } catch {
        g({ updating: "failed" });
      }
    },
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(D) {
      return Sn.choose(D), localStorage.removeItem(No), g({ level: D }), h({ state: D ? "working" : "" }), b() && D ? y() : z();
    },
    /** After a sign-out that did not go through. */
    resume: y,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), l = null, navigator.onLine && Sn.lock?.(), Sn.level() > 0 && !!b();
    }
  };
}
const iw = [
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
], Uc = "That photo is no longer in the library.", Wc = "The file for that photo is not where it should be.", cw = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Uc,
  "/api/reveal 404": Uc,
  "/api/reveal 403": Wc,
  "/api/reveal 409": Wc
};
function uw(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = iw.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: cw[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function dw(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function fw(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (E) => Math.sqrt(E) * 120, easing: l = dw } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var g = vw(n), h = n.clientWidth / a.width / g, w = n.clientHeight / a.height / g, k = t.left + t.width * u, b = t.top + t.height * d, p = a.left + a.width * u, y = a.top + a.height * d, S = (k - p) * h, T = (b - y) * w, A = t.width / a.width, z = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + T * T)) : o,
    easing: l,
    css: (E, P) => {
      var F = P * S, j = P * T, O = E + P * A, D = E + P * z;
      return `transform: ${c} translate(${F}px, ${j}px) scale(${O}, ${D});`;
    }
  };
}
function vw(n) {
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
const hw = 0.92;
async function gw(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * hw : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const pw = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, mw = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, ww = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var _w = /* @__PURE__ */ $n('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), bw = /* @__PURE__ */ $n('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), yw = /* @__PURE__ */ $n('<path d="M9 5.6v4M9 12.1v.1"></path>'), xw = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), kw = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), Sw = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function Mw(n, t) {
  It(t, !0);
  let a = re(t, "state", 3, null), r = re(
    t,
    "share",
    3,
    null
    // of it that is here, or null where nobody says
  ), s = re(t, "pixels", 3, 0), o = re(t, "shown", 3, !1), l = re(t, "corner", 19, () => ({ x: 0, y: 0 })), i = re(t, "pinch", 3, 1);
  const c = 2 * Math.PI * 7, u = /* @__PURE__ */ U(() => a() === "full" || a() === "most"), d = /* @__PURE__ */ U(() => ({
    loading: "Loading full size",
    full: "Full size",
    most: "Largest available",
    failed: "Full size didn't load"
  })[a()] ?? "");
  var g = Sw();
  let h;
  var w = f(g);
  let k;
  var b = f(w);
  {
    var p = (y) => {
      var S = kw(), T = Ge(S);
      let A;
      var z = v(f(T));
      {
        var E = (te) => {
          var le = _w();
          fe(le, "stroke-dasharray", c);
          let Q;
          I(() => Q = Xt(le, "", Q, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), _(te, le);
        };
        W(z, (te) => {
          a() !== "failed" && te(E);
        });
      }
      var P = v(z);
      {
        var F = (te) => {
          var le = bw();
          _(te, le);
        };
        W(P, (te) => {
          e(u) && te(F);
        });
      }
      var j = v(P);
      {
        var O = (te) => {
          var le = yw();
          _(te, le);
        };
        W(j, (te) => {
          a() === "failed" && te(O);
        });
      }
      var D = v(T, 2), N = f(D), q = v(D, 2);
      {
        var B = (te) => {
          var le = xw(), Q = f(le);
          I((se) => C(Q, se), [() => mw(s())]), _(te, le);
        };
        W(q, (te) => {
          a() === "full" && te(B);
        });
      }
      I(() => {
        A = Ve(T, 0, "svelte-90l7ri", null, A, { spins: a() === "loading" && r() === null }), C(N, e(d));
      }), _(y, S);
    };
    W(b, (y) => {
      o() && y(p);
    });
  }
  zn(w, (y) => On?.(y)), I(() => {
    h = Xt(g, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), k = Ve(w, 1, "glass detail svelte-90l7ri", null, k, { shown: o(), here: e(u) });
  }), _(n, g), Dt();
}
function Ew(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function Tw(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function Aw(n) {
  return { action: "remove", photos: [n.s] };
}
function Rw(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function Pw(n) {
  return n?.endsWith("-alone") ?? !1;
}
const zw = 25;
function Yc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = bl(o) * a;
    s + Nn + l > t && (r.push([]), s = -Nn), r.at(-1).push(l), s += Nn + l;
  }
  return r;
}
function Kc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(bl)));
  const o = (d) => {
    const g = Yc(n, t, d).length;
    return g * d + Nn * (g - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < zw && r < s; d++) {
    const g = (r + s) / 2;
    o(g) ? r = g : s = g;
  }
  const l = Yc(n, t, r), i = (d) => d.reduce((g, h) => g + h, 0) + Nn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - Nn * (l.length - 1)) / 2;
  return l.flatMap((d, g) => {
    let h = c;
    return d.map((w) => {
      const k = {
        x: Math.round(h),
        y: Math.round(u + g * (r + Nn)),
        w: Math.round(w),
        h: Math.round(r)
      };
      return h += w + Nn, k;
    });
  });
}
function Gc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function Ow(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const ts = { scale: 1, x: 0, y: 0 }, Lw = 8, Cw = 2, Nw = 2e-3, Iw = 0.01, Dw = 33, jw = (n, t, a) => Math.max(Lw, Cw * t / (Math.max(n.w, n.h, 1) * a)), Fw = 2.5, Bw = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? Dw : 1) * (a && Math.abs(n) < 50 ? Iw : Nw));
function Vc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function uo(n, t, a, r, s) {
  return n.scale <= 1 ? ts : {
    scale: n.scale,
    x: Vc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Vc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function Hw(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return uo({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const qw = 8, Uw = 300, Ww = 40, Yw = 60;
function Kw({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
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
      if (Math.hypot(p - l.x, y - l.y) < qw) return;
      i = !0, o = d(), c.at = S;
      return;
    }
    const T = d(), [A, z] = [T.x - o.x, T.y - o.y];
    if (s.size > 1) n(T.gap / o.gap, o, A, z);
    else {
      const E = Math.max(1, S - c.at);
      c = { x: c.x * 0.3 + A / E * 0.7, y: c.y * 0.3 + z / E * 0.7, at: S }, t(A, z);
    }
    o = T;
  }
  function w({ pointerId: b, clientX: p, clientY: y, timeStamp: S }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: S };
      return;
    }
    if (i) {
      S - c.at < Yw && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const T = u !== null && S - u.at < Uw && Math.hypot(p - u.x, y - u.y) < Ww;
    u = T ? null : { x: p, y, at: S }, r({ x: p, y }, T);
  }
  function k({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: g, move: h, up: w, cancel: k, moved: () => i };
}
const jl = (n) => {
  var t = Gw();
  _(n, t);
};
var Gw = /* @__PURE__ */ $n('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), Vw = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), Xw = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), Jw = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), Zw = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), Qw = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), $w = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), e_ = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), t_ = /* @__PURE__ */ M("<div><!> <!></div>"), n_ = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), a_ = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), r_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), s_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), o_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), l_ = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), i_ = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function c_(n, t) {
  It(t, !0);
  const a = (ae, ze = Qt, We = Qt, St = Qt) => {
    var Ft = Xw(), Vt = Ge(Ft), fn = v(Vt, 2);
    let Bn;
    var lr = v(fn, 2);
    {
      var Jr = (ha) => {
        var pn = Vw();
        I(() => fe(pn, "src", e(Je))), Ot("load", pn, (Mn) => {
          const Hn = (
            /** @type {HTMLImageElement} */
            Mn.currentTarget
          );
          Hn.classList.add("loaded"), m(Z, Math.max(Hn.naturalWidth, Hn.naturalHeight), !0), m(me, pw(Hn.naturalWidth, Hn.naturalHeight, Td));
        }), Ot("error", pn, He), _(ha, pn);
      };
      W(lr, (ha) => {
        ze().id === e(ce) && e(Je) && e(et) === e(ce) && ha(Jr);
      });
    }
    I(
      (ha, pn, Mn) => {
        fe(Vt, "src", ha), fe(Vt, "decoding", wn && !St() ? "async" : "sync"), fe(fn, "src", pn), fe(fn, "decoding", e(G) >= 0 ? "sync" : "async"), Bn = Ve(fn, 1, "svelte-5g1i2z", null, Bn, Mn);
      },
      [
        () => As(ze().s),
        () => el(ze().s, Math.max(We().w, We().h) * devicePixelRatio),
        () => ({ loaded: e(te).has(ze().id) })
      ]
    ), Ot("load", fn, () => m(te, new Set(e(te)).add(ze().id), !0)), _(ae, Ft);
  };
  let r = re(t, "frames", 19, () => []), s = re(t, "cover", 3, null), o = re(t, "origin", 3, null), l = re(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = re(t, "caption", 3, async () => null), c = re(t, "onsameday", 3, null), u = re(t, "name", 3, null), d = re(t, "onfix", 3, () => {
  }), g = re(t, "fixing", 3, !1), h = re(t, "still", 3, !1), w = re(t, "back", 3, !1), k = re(t, "forward", 3, !1), b = re(t, "onstep", 3, () => {
  }), p = re(t, "onreveal", 3, null), y = re(t, "ontakeout", 3, null), S = re(t, "seeingOut", 3, !1), T = re(t, "onclose", 3, () => {
  }), A = /* @__PURE__ */ J(Ht(document.documentElement.clientWidth)), z = /* @__PURE__ */ J(Ht(document.documentElement.clientHeight));
  const E = 84, P = 44, F = /* @__PURE__ */ U(() => e(A) < 640), j = /* @__PURE__ */ U(() => e(F) ? 64 : 28), O = /* @__PURE__ */ U(() => e(F) ? 12 : 72), D = /* @__PURE__ */ U(() => r().length > 1), N = /* @__PURE__ */ U(() => e(D) ? `${r().length} photos in this stack` : "One photo"), q = /* @__PURE__ */ U(() => r().findIndex((ae) => ae.id === s()));
  let B = /* @__PURE__ */ J(null), te = /* @__PURE__ */ J(Ht(/* @__PURE__ */ new Set()));
  const le = /* @__PURE__ */ U(() => Math.max(0, e(A) - e(O) * 2)), Q = /* @__PURE__ */ U(() => Math.max(0, e(z) - e(j) - E)), se = /* @__PURE__ */ U(() => Kc(r(), e(le), e(Q)));
  let ge = /* @__PURE__ */ J(null);
  const G = /* @__PURE__ */ U(() => Ow(r(), e(ge))), K = /* @__PURE__ */ U(() => e(se).map((ae, ze) => ze === e(G) ? Kc([r()[ze]], e(le), e(Q))[0] : ae)), ee = /* @__PURE__ */ U(() => e(G) >= 0 ? `${e(G) + 1} of ${r().length}` : `${r().length} photos`), V = /* @__PURE__ */ U(() => r()[e(G) >= 0 ? e(G) : Math.max(0, e(q))]), be = 200, ye = 500, ue = /* @__PURE__ */ U(() => e(D) ? e(G) : 0);
  let ve = /* @__PURE__ */ J(ts), pe = /* @__PURE__ */ J(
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
  const De = /* @__PURE__ */ U(() => ({ w: e(A), h: e(z) })), Oe = (ae) => ({
    ...e(K)[ae],
    x: e(K)[ae].x + e(O),
    y: e(K)[ae].y + e(j)
  });
  function Ze(ae) {
    e(ue) < 0 || e(Lt) || (ae.preventDefault(), !e(we) && (Ee(), Tt(), Te(Bw(ae), { x: ae.clientX, y: ae.clientY })));
  }
  function Te(ae, ze) {
    const We = Oe(e(ue)), St = jw(We, e(Le) === e(ce) ? e(Z) : 0, devicePixelRatio);
    m(ve, Hw(e(ve), ae, ze, We, e(De), St)), e(Le) === e(ce) && e(me).state === "failed" && performance.now() - ke > gt && Ti($);
  }
  const Ye = 300, rt = 300;
  let wt = 1, Ie = null, Qe = !1, he = 0, xe = 0, Re = 0, Ue = !1, nt = !1, _t = /* @__PURE__ */ J(
    !1
    // a double tap's change of size is seen to happen
  );
  const Mt = Kw({
    onpinch(ae, ze, We, St) {
      if (e(Lt) || e(pe) > 1.01) return;
      if (e(ue) >= 0) {
        const fn = Oe(e(ue)), Bn = Ie && {
          x: fn.x + fn.w / 2 + e(ve).x + Ie.x * fn.w * e(ve).scale,
          y: fn.y + fn.h / 2 + e(ve).y + Ie.y * fn.h * e(ve).scale
        };
        Te(ae, Bn ?? ze), m(ve, uo(e(ve), We, St, fn, e(De)));
        return;
      }
      if (wt *= ae, wt < 1.06) return;
      const Ft = ct(ze), Vt = Oe(Ft);
      Ie = {
        x: (ze.x - Vt.x) / Vt.w - 0.5,
        y: (ze.y - Vt.y) / Vt.h - 0.5
      }, $e(Ft, !1);
    },
    onpan(ae, ze) {
      e(ue) >= 0 && e(pe) <= 1.01 && m(ve, uo(e(ve), ae, ze, Oe(e(ue)), e(De)));
    },
    onthrow(ae, ze) {
      if (e(ue) < 0 || e(ve).scale <= 1 || jt()) return;
      let We = performance.now();
      const St = (Ft) => {
        const Vt = Math.min(Math.max(Ft - We, 0), 32);
        if (We = Ft, Re = 0, e(ue) < 0 || e(Lt)) return;
        const fn = e(ve);
        if (m(ve, uo(e(ve), ae * Vt, ze * Vt, Oe(e(ue)), e(De))), Vt && e(
          ve
          // at its edge
        ).x === fn.x && e(ve).y === fn.y) return;
        const Bn = Math.exp(-Vt / rt);
        [ae, ze] = [ae * Bn, ze * Bn], Math.hypot(ae, ze) > 0.03 && (Re = requestAnimationFrame(St));
      };
      Re = requestAnimationFrame(St);
    },
    ontap(ae, ze) {
      if (Qe) return sn();
      !ze || e(ue) < 0 || e(Lt) || e(pe) > 1.01 || (he = performance.now() + Ye, Ee(), m(_t, !jt()), e(ve).scale > 1 ? m(ve, ts) : Te(Fw, ae));
    }
  });
  function ie() {
    cancelAnimationFrame(Re), Re = 0, clearTimeout(xe);
  }
  function ne(ae) {
    ae.target.closest(".lane, .actions, .tools") || (Ue = Re !== 0, ie(), m(_t, !1), wt = 1, Ie = null, Qe = !ae.target.closest(".frame"), Mt.down(ae));
  }
  function Ae(ae) {
    if (ae.pointerType !== "touch") return Be();
    Mt.up(ae), (Mt.moved() || Ue) && (he = performance.now() + Ye);
  }
  function je(ae, ze) {
    performance.now() < he || (ae !== e(G) ? $e(ae, ze.detail === 0) : nt && ze.detail !== 0 ? (clearTimeout(xe), xe = setTimeout(() => e(G) >= 0 && !e(Lt) && at(), Ye)) : at());
  }
  function it(ae) {
    e(ve).scale <= 1 || m(we, { x: ae.clientX, y: ae.clientY, gone: !1 }, !0);
  }
  function yt(ae) {
    if (!e(we)) return;
    const [ze, We] = [ae.clientX - e(we).x, ae.clientY - e(we).y];
    !e(we).gone && Math.hypot(ze, We) < 4 || (m(ve, uo(e(ve), ze, We, Oe(e(ue)), e(De))), m(we, { x: ae.clientX, y: ae.clientY, gone: !0 }, !0));
  }
  function Be() {
    if (e(we)?.gone) {
      const ae = (ze) => ze.stopPropagation();
      window.addEventListener("click", ae, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", ae, { capture: !0 }));
    }
    m(we, null);
  }
  const Le = /* @__PURE__ */ U(() => r()[e(ue)]?.id);
  zt(() => {
    e(Le), m(ve, ts), m(we, null), m(_t, !1), ie(), _n(() => e(me).state) === "loading" && m(ce, null);
  });
  function ct({ x: ae, y: ze }) {
    const We = (St) => {
      const Ft = Oe(St);
      return Math.hypot(Ft.x + Ft.w / 2 - ae, Ft.y + Ft.h / 2 - ze);
    };
    return r().reduce((St, Ft, Vt) => We(Vt) < We(St) ? Vt : St, 0);
  }
  const ht = () => !wn || ww(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), kt = /* @__PURE__ */ U(() => {
    const ae = e(ve).scale * e(pe);
    if (e(Lt) || ae <= 1.01 && (e(ue) < 0 || !ht())) return null;
    const { x: ze, y: We } = e(qe), St = window.visualViewport, Ft = e(ue) < 0 ? ct({ x: ze + St.width / 2, y: We + St.height / 2 }) : e(ue);
    return e(K)[Ft] && Kh(Math.max(e(K)[Ft].w, e(K)[Ft].h) * devicePixelRatio * ae) ? r()[Ft].id : null;
  });
  zt(() => {
    const ae = e(kt) ?? (e(ue) >= 0 && !e(Lt) && ht() ? e(Le) : null);
    if (!ae) return;
    const ze = setTimeout(() => m(ce, ae, !0), e(kt) ? be : ye);
    return () => clearTimeout(ze);
  }), zt(() => {
    e(kt) && m(et, e(kt), !0);
  });
  const gt = 1e3;
  let $ = /* @__PURE__ */ J(0), ke = 0;
  function He() {
    ke = performance.now(), m(me, { state: "failed" });
  }
  zt(() => {
    e($);
    const ae = e(ce), ze = _n(() => r().find((Ft) => Ft.id === ae)?.s);
    if (m(Z, 0), m(me, { state: null }), !ze) return;
    const We = new AbortController();
    let St = null;
    return m(me, { state: "loading", share: null }), gw(Gh(ze), (Ft) => !We.signal.aborted && m(me, { state: "loading", share: Ft }), We.signal).then((Ft) => {
      We.signal.aborted || (Ft ? m(Je, St = URL.createObjectURL(Ft), !0) : m(me, { state: "most" }));
    }).catch(() => We.signal.aborted || He()), () => {
      We.abort(), m(Je, null), St && URL.revokeObjectURL(St);
    };
  }), yn(() => {
    const ae = window.visualViewport, ze = () => {
      e(pe) !== ae.scale && Tt(), m(pe, ae.scale, !0), m(qe, { x: ae.offsetLeft, y: ae.offsetTop });
    };
    ze();
    for (const We of ["resize", "scroll"]) ae.addEventListener(We, ze);
    return () => {
      for (const We of ["resize", "scroll"]) ae.removeEventListener(We, ze);
    };
  });
  function tt(ae, ze, We) {
    const St = ae.id === s() || We === e(G) ? o() : l().get(ae.id);
    return St ? Gc(
      {
        x: St.left - e(O),
        y: St.top - e(mt) - e(j),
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
  const At = /* @__PURE__ */ U(() => e(V)?.id);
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
  let Pt = /* @__PURE__ */ J(null), xt = null, Gt = 0;
  const Se = (ae) => e(B)?.querySelectorAll(".frame")[ae];
  function Ee() {
    xt?.cancel(), xt = null, m(Pt, null);
  }
  async function Ne(ae, ze) {
    const We = e(B).querySelector(".frames").getBoundingClientRect(), St = Se(ae).getBoundingClientRect();
    if (Ee(), m(ge, ze, !0), jt() || (m(Pt, r()[ae].id, !0), await Ir(), !e(
      B
      // closed meanwhile
    ))) return;
    const Ft = {
      x: St.left - We.left,
      y: St.top - We.top,
      w: St.width,
      h: St.height
    }, Vt = Se(ae)?.animate({ transform: [Gc(Ft, e(K)[ae]) ?? "none", "none"] }, {
      duration: Ce,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Vt) return Ee();
    xt = Vt, Vt.onfinish = () => xt === Vt && Ee();
  }
  let Xe = !1;
  function $e(ae, ze) {
    e(Lt) || (Xe = ze, Ne(ae, { id: r()[ae].id, at: ae }), e(B).focus({ preventScroll: !0 }));
  }
  async function at() {
    const ae = e(G);
    m(ve, ts), await Ne(ae, null), Xe && e(B) && Se(ae)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function lt(ae) {
    const ze = e(G) + ae;
    ze < 0 || ze >= r().length || (Ee(), m(ge, { id: r()[ze].id, at: ze }, !0));
  }
  zt(() => {
    e(G), r().length < 2 && m(ge, null), Ir().then(() => {
      document.activeElement === document.body && e(B)?.focus({ preventScroll: !0 });
    });
  });
  const qt = 1600;
  let Ut = /* @__PURE__ */ J(!1), Et = 0;
  function Tt() {
    m(Ut, !1), clearTimeout(Et), Et = setTimeout(() => m(Ut, !0), qt);
  }
  const Rt = 220;
  let Lt = /* @__PURE__ */ J(!1), Jt = 0;
  const dn = 2400, gn = /* @__PURE__ */ U(() => e(me).state !== null && e(me).state !== "loading");
  let En = /* @__PURE__ */ J(!1);
  zt(() => {
    if (!e(gn)) return;
    m(En, !0);
    const ae = setTimeout(() => m(En, !1), dn);
    return () => {
      clearTimeout(ae), m(En, !1);
    };
  });
  const In = /* @__PURE__ */ U(() => e(me).state !== null && e(ve).scale * e(pe) > 1.01 && !e(Lt) && (e(ue) < 0 || e(Le) === e(ce)) && (!e(gn) || e(En) || !e(Ut)));
  function sn() {
    e(Lt) || (Ee(), m(ve, ts), m(mt, window.scrollY - pt), m(Lt, !0), Jt = setTimeout(T(), Rt));
  }
  function on(ae, ze = !1) {
    if (e(Lt)) return;
    if (e(G) < 0) {
      b()(ae, ze);
      return;
    }
    const We = performance.now();
    ze && We - Gt < vt || (Gt = We, lt(ae));
  }
  function Ln(ae) {
    const ze = [...e(B).querySelectorAll("button:not(:disabled)")].filter((Ft) => Ft.checkVisibility({ visibilityProperty: !0 })), We = ze.indexOf(document.activeElement), St = We >= 0 || document.activeElement === e(B);
    (ae.shiftKey ? We > 0 : St && We < ze.length - 1) || (ae.preventDefault(), ze.at(ae.shiftKey ? -1 : 0)?.focus());
  }
  function nn(ae) {
    if (!(ae.altKey || ae.ctrlKey || ae.metaKey)) {
      if (ae.key === "Tab") {
        Ln(ae);
        return;
      }
      if (ae.key === "Escape") {
        e(ve).scale > 1 ? m(ve, ts) : e(G) >= 0 && !e(Lt) ? at() : sn();
        return;
      }
      if ((ae.key === "Enter" || ae.key === " ") && ae.target === e(B)) {
        if (ae.preventDefault(), ae.repeat || !e(D)) return;
        e(G) >= 0 ? at() : $e(Math.max(0, e(q)), !1);
        return;
      }
      ae.key !== "ArrowLeft" && ae.key !== "ArrowRight" || (ae.preventDefault(), on(ae.key === "ArrowLeft" ? -1 : 1, ae.repeat));
    }
  }
  function Zt(ae) {
    if (!(ae.button !== 0 || !e(B).contains(ae.target))) {
      if (nt = ae.pointerType === "touch", nt) return ne(ae);
      ae.target.closest(".frame.near") && it(ae), ae.target.closest(".frame, .lane, .actions") || sn();
    }
  }
  yn(() => _o(sn)), zt(() => e(G) >= 0 ? _o(() => !e(Lt) && at()) : void 0), yn(() => (e(B)?.focus(), Tt(), () => {
    xt?.cancel(), ie(), clearTimeout(Et), clearTimeout(Jt);
  }));
  var $t = i_();
  Ot("keydown", bn, nn), Ot("pointerdown", bn, Zt), Ot("pointermove", bn, (ae) => (Tt(), ae.pointerType === "touch" ? Mt.move(ae) : yt(ae))), Ot("pointerup", bn, Ae), Ot("pointercancel", bn, (ae) => (Mt.cancel(ae), Be()));
  let ra, sa;
  var xn = f($t);
  let da, rr;
  bt(xn, 31, r, (ae) => ae.id, (ae, ze, We) => {
    var St = t_();
    let Ft, Vt;
    var fn = f(St);
    {
      var Bn = (pn) => {
        var Mn = Jw(), Hn = f(Mn);
        a(Hn, () => e(ze), () => e(K)[e(We)], () => e(We) === e(q)), I(() => fe(Mn, "aria-label", e(We) === e(G) ? "Back to the whole stack" : `Enlarge photo ${e(We) + 1} of ${r().length}${e(We) === e(q) ? ", the cover" : ""}`)), X("click", Mn, (ir) => je(e(We), ir)), _(pn, Mn);
      }, lr = (pn) => {
        var Mn = Zw(), Hn = f(Mn);
        a(Hn, () => e(ze), () => e(K)[e(We)], () => !0), _(pn, Mn);
      };
      W(fn, (pn) => {
        e(D) ? pn(Bn) : pn(lr, -1);
      });
    }
    var Jr = v(fn, 2);
    {
      var ha = (pn) => {
        var Mn = e_();
        let Hn;
        var ir = f(Mn);
        {
          var Zr = (Ea) => {
            var x = Qw(), R = f(x);
            jl(R), _(Ea, x);
          }, Xs = (Ea) => {
            var x = $w(), R = f(x);
            jl(R), X("click", x, () => d()("cover", e(ze))), _(Ea, x);
          };
          W(ir, (Ea) => {
            e(We) === e(q) ? Ea(Zr) : Ea(Xs, -1);
          });
        }
        var Tr = v(ir, 2);
        I(() => Hn = Ve(Mn, 1, "tools svelte-5g1i2z", null, Hn, {
          small: e(K)[e(We)].w < 264,
          tiny: e(K)[e(We)].w < 130
        })), X("click", Tr, () => d()("remove", e(ze))), _(pn, Mn);
      };
      W(Jr, (pn) => {
        e(D) && u() && pn(ha);
      });
    }
    I(
      (pn, Mn) => {
        Ft = Ve(St, 1, "frame svelte-5g1i2z", null, Ft, pn), Vt = Xt(St, "", Vt, Mn);
      },
      [
        () => ({
          cover: e(We) === e(q),
          large: e(We) === e(G),
          top: e(ze).id === e(Pt),
          near: e(We) === e(ue) && e(ve).scale > 1,
          eased: e(We) === e(ue) && e(_t),
          held: e(We) === e(ue) && e(we) !== null,
          flies: e(We) === e(q) || l().has(e(ze).id) || e(Lt) && e(We) === e(G)
        }),
        () => ({
          left: `${e(K)[e(We)].x ?? ""}px`,
          top: `${e(K)[e(We)].y ?? ""}px`,
          width: `${e(K)[e(We)].w ?? ""}px`,
          height: `${e(K)[e(We)].h ?? ""}px`,
          "--flight": tt(e(ze), e(K)[e(We)], e(We)),
          scale: e(We) === e(ue) && e(ve).scale > 1 ? e(ve).scale : null,
          translate: e(We) === e(ue) && e(ve).scale > 1 ? `${e(ve).x}px ${e(ve).y}px` : null
        })
      ]
    ), $v(St, () => fw, () => ({ duration: e(G) >= 0 || jt() ? 0 : 220 })), _(ae, St);
  });
  var Xn = v(xn, 2);
  let Fe;
  var _a = f(Xn);
  {
    var Br = (ae) => {
      var ze = n_(), We = f(ze);
      I(() => C(We, e(ee))), _(ae, ze);
    };
    W(_a, (ae) => {
      e(D) && ae(Br);
    });
  }
  var Hr = v(_a, 2), Sr = f(Hr), fa = v(Hr, 2);
  {
    var qr = (ae) => {
      var ze = a_(), We = Ge(ze);
      let St;
      var Ft = f(We);
      jl(Ft);
      var Vt = v(Ft, 1, !0), fn = v(We, 2), Bn = f(fn);
      I(() => {
        St = Ve(We, 1, "crown svelte-5g1i2z", null, St, { on: e(G) === e(q) }), fe(We, "aria-disabled", e(G) === e(q)), C(Vt, e(G) === e(q) ? "Cover" : "Make cover"), C(Bn, e(F) ? "Take out" : "Take out of stack");
      }), X("click", We, () => e(G) !== e(q) && d()("cover", e(V))), X("click", fn, () => d()("remove", e(V))), _(ae, ze);
    }, Mr = (ae) => {
      var ze = r_(), We = v(f(ze)), St = f(We);
      I(
        (Ft) => {
          ze.disabled = !e(ut)?.day, C(St, Ft);
        },
        [() => e(ut)?.day ? ft(e(ut).count) : ""]
      ), X("click", ze, () => c()(s())), _(ae, ze);
    };
    W(fa, (ae) => {
      e(G) >= 0 && u() ? ae(qr) : c() && ae(Mr, 1);
    });
  }
  var sr = v(fa, 2);
  {
    var _s = (ae) => {
      var ze = s_();
      I(() => fe(ze, "title", e(D) && e(G) < 0 ? "Show the cover in its folder" : null)), X("click", ze, () => p()(e(V))), _(ae, ze);
    };
    W(sr, (ae) => {
      p() && !(e(F) && e(G) >= 0) && ae(_s);
    });
  }
  var Ur = v(sr, 2);
  {
    var Wr = (ae) => {
      var ze = o_(), We = f(ze);
      I(() => C(We, S() ? "Put back" : "Take out")), X("click", ze, () => y()(e(V))), _(ae, ze);
    };
    W(Ur, (ae) => {
      y() && (!e(D) || e(G) >= 0) && ae(Wr);
    });
  }
  var or = v(Ur, 2);
  {
    var Yr = (ae) => {
      var ze = l_(), We = f(ze);
      I(() => C(We, e(D) ? "Reset stack" : "Put back in stack")), X("click", ze, () => d()("reset")), _(ae, ze);
    }, Vs = /* @__PURE__ */ U(() => e(G) < 0 && u() && (e(D) || Pw(u())));
    W(or, (ae) => {
      e(Vs) && ae(Yr);
    });
  }
  zn(Xn, (ae) => On?.(ae));
  var Kr = v(Xn, 2);
  Mw(Kr, fh(() => e(me), {
    get shown() {
      return e(In);
    },
    get corner() {
      return e(qe);
    },
    get pinch() {
      return e(pe);
    }
  }));
  var Ya = v(Kr, 2);
  let Ma, Gr;
  var va = f(Ya);
  zn(va, (ae) => On?.(ae));
  var Er = v(Ya, 2);
  let Vr, Xr;
  var an = f(Er);
  zn(an, (ae) => On?.(ae));
  var Da = v(Er, 2);
  let ea;
  var Ka = f(Da);
  zn(Ka, (ae) => On?.(ae)), Vn($t, (ae) => m(B, ae), () => e(B)), I(
    (ae) => {
      ra = Ve($t, 1, "glass pane svelte-5g1i2z", null, ra, {
        resting: e(Ut),
        leaving: e(Lt),
        still: h(),
        fixing: g()
      }), fe($t, "aria-label", e(N)), sa = Xt($t, "", sa, {
        "--leave": "220ms",
        "touch-action": e(pe) > 1.01 ? "auto" : "none"
      }), da = Ve(xn, 1, "frames svelte-5g1i2z", null, da, { one: e(G) >= 0, moving: e(Pt) !== null }), rr = Xt(xn, "", rr, { inset: `${e(j) ?? ""}px ${e(O) ?? ""}px 84px` }), Fe = Ve(Xn, 1, "glass actions svelte-5g1i2z", null, Fe, { narrow: e(F) }), C(Sr, ae), Ma = Ve(Ya, 1, "lane svelte-5g1i2z", null, Ma, { narrow: e(F) }), Gr = Xt(Ya, "", Gr, {
        width: "44px",
        left: `${(e(F) ? e(O) : (e(O) - P) / 2) ?? ""}px`
      }), fe(va, "title", `${e(G) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), fe(va, "aria-label", e(G) >= 0 ? "Previous in this stack" : "Previous"), va.disabled = e(G) >= 0 ? e(G) === 0 : !w(), Vr = Ve(Er, 1, "lane svelte-5g1i2z", null, Vr, { narrow: e(F) }), Xr = Xt(Er, "", Xr, {
        width: "44px",
        right: `${(e(F) ? e(O) : (e(O) - P) / 2) ?? ""}px`
      }), fe(an, "title", `${e(G) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), fe(an, "aria-label", e(G) >= 0 ? "Next in this stack" : "Next"), an.disabled = e(G) >= 0 ? e(G) === r().length - 1 : !k(), ea = Xt(Da, "", ea, {
        width: "44px",
        right: `${(e(F) ? e(O) : (e(O) - P) / 2) ?? ""}px`
      }), fe(Ka, "title", e(G) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(ut)?.day ? wr(e(ut).day, e(F) ? "short" : "long") : ""
    ]
  ), Ot("wheel", $t, Ze), X("click", va, () => on(-1)), X("click", an, () => on(1)), X("click", Ka, sn), Dr($t, "clientWidth", (ae) => m(A, ae)), Dr($t, "clientHeight", (ae) => m(z, ae)), _(n, $t), Dt();
}
Bt(["click"]);
var u_ = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), d_ = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), f_ = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), v_ = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function h_(n, t) {
  It(t, !0);
  let a = /* @__PURE__ */ J(null), r = /* @__PURE__ */ J(!1), s = /* @__PURE__ */ J(null);
  async function o() {
    m(r, !0), m(s, null);
    try {
      m(a, await Wt.probe(), !0);
    } catch (h) {
      m(s, String(h), !0);
    } finally {
      m(r, !1);
    }
  }
  var l = v_(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var w = u_(), k = f(w);
      I(() => C(k, e(s))), _(h, w);
    }, g = (h) => {
      var w = na(), k = Ge(w);
      {
        var b = (y) => {
          var S = d_(), T = f(S);
          I(
            (A) => C(T, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${A ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), _(y, S);
        }, p = (y) => {
          var S = f_(), T = f(S), A = f(T), z = v(T, 2), E = f(z);
          I(
            (P) => {
              C(A, P), C(E, e(a).command);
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
  }), X("click", i, o), _(n, l), Dt();
}
Bt(["click"]);
var g_ = /* @__PURE__ */ M("<button> </button>"), p_ = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), m_ = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), w_ = /* @__PURE__ */ $n('<path d="m3 8.5 3.2 3L13 4.5"></path>'), __ = /* @__PURE__ */ $n('<path d="m4 4 8 8M12 4l-8 8"></path>'), b_ = /* @__PURE__ */ $n('<circle cx="8" cy="8"></circle>'), y_ = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), x_ = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), k_ = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), S_ = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function M_(n, t) {
  It(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(!1), o = /* @__PURE__ */ J(null), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null);
  const c = /* @__PURE__ */ U(() => e(r)?.state === "running"), u = /* @__PURE__ */ U(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ U(() => e(r)?.steps.find((V) => V.state === "failed"));
  zt(() => {
    e(l) && (e(s) && !e(l).open ? e(l).showModal() : !e(s) && e(l).open && e(l).close());
  });
  async function g() {
    try {
      const V = await Wt.rebuildStatus();
      m(r, V, !0), m(o, null), V.state === "done" && V.started_at !== e(i) && (m(i, V.started_at, !0), t.oncomplete?.());
    } catch (V) {
      m(o, String(V), !0);
    }
  }
  yn(() => {
    g();
  }), zt(() => {
    if (!e(c)) return;
    const V = setInterval(g, 700);
    return () => clearInterval(V);
  });
  async function h() {
    m(s, !0), m(o, null);
    try {
      m(r, await Wt.rebuild(), !0);
    } catch (V) {
      m(o, String(V), !0);
    }
  }
  var w = S_(), k = Ge(w), b = f(k), p = f(b), y = v(b, 2);
  {
    var S = (V) => {
      var be = g_();
      let ye;
      var ue = f(be);
      I(() => {
        ye = Ve(be, 1, "link svelte-1xjbga", null, ye, { bad: e(r).state === "failed" }), C(ue, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), X("click", be, () => m(s, !0)), _(V, be);
    };
    W(y, (V) => {
      e(r) && e(r).state !== "idle" && V(S);
    });
  }
  var T = v(k, 2), A = f(T), z = f(A), E = f(z), P = v(z, 2);
  {
    var F = (V) => {
      var be = p_(), ye = f(be);
      I(() => C(ye, e(o))), _(V, be);
    };
    W(P, (V) => {
      e(o) && V(F);
    });
  }
  var j = v(P, 2), O = f(j);
  {
    var D = (V) => {
      var be = hn();
      I(() => C(be, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), _(V, be);
    }, N = (V) => {
      var be = hn("The grid now matches your rules.");
      _(V, be);
    }, q = (V) => {
      var be = hn("This can take a few minutes. You can close this and it carries on.");
      _(V, be);
    };
    W(O, (V) => {
      e(r)?.state === "failed" ? V(D) : e(r)?.state === "done" ? V(N, 1) : e(c) && V(q, 2);
    });
  }
  var B = v(j, 2);
  {
    var te = (V) => {
      var be = m_(), ye = f(be);
      I(() => C(ye, e(r).error)), _(V, be);
    };
    W(B, (V) => {
      e(r)?.state === "failed" && V(te);
    });
  }
  var le = v(B, 2);
  bt(le, 21, () => e(r)?.steps ?? [], Ba, (V, be) => {
    var ye = x_(), ue = f(ye), ve = f(ue), pe = f(ve);
    {
      var qe = (Ye) => {
        var rt = w_();
        _(Ye, rt);
      }, Z = (Ye) => {
        var rt = __();
        _(Ye, rt);
      }, we = (Ye) => {
        var rt = b_();
        I(() => fe(rt, "r", e(be).state === "running" ? 4 : 2)), _(Ye, rt);
      };
      W(pe, (Ye) => {
        e(be).state === "done" ? Ye(qe) : e(be).state === "failed" ? Ye(Z, 1) : Ye(we, -1);
      });
    }
    var ce = v(ue, 2), me = f(ce), Je = v(me), et = f(Je), De = v(ce, 2), Oe = f(De), Ze = v(De, 2);
    {
      var Te = (Ye) => {
        var rt = y_(), wt = v(f(rt), 2), Ie = f(wt);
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
      Ve(ye, 1, gl(e(be).state), "svelte-1xjbga"), C(me, a[e(be).name] ?? e(be).name), C(et, `, ${e(be).state ?? ""}`), C(Oe, e(be).seconds === null ? "" : e(be).seconds + " s");
    }), _(V, ye);
  });
  var Q = v(le, 2);
  {
    var se = (V) => {
      var be = k_(), ye = v(f(be), 6), ue = f(ye);
      I(() => C(ue, `python -m photolib.restore_state ${e(u) ?? ""}`)), _(V, be);
    };
    W(Q, (V) => {
      e(u) && V(se);
    });
  }
  var ge = v(Q, 2), G = f(ge), K = f(G), ee = v(G, 2);
  vl(ee, !0), Vn(T, (V) => m(l, V), () => e(l)), I(() => {
    b.disabled = e(c), C(p, e(c) ? "Applying…" : "Apply to grid"), C(E, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), C(K, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), X("click", b, h), Ot("close", T, () => m(s, !1)), X("click", T, (V) => V.target === e(l) && m(s, !1)), X("click", ee, () => m(s, !1)), _(n, w), Dt();
}
Bt(["click"]);
var E_ = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), Xc = /* @__PURE__ */ M("<option> </option>"), T_ = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), A_ = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function R_(n, t) {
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), g = /* @__PURE__ */ U(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ U(() => !!a() && a().op !== "is null"), w = /* @__PURE__ */ U(() => (a()?.decision ?? "exclude") === "exclude"), k = /* @__PURE__ */ U(() => {
    if (!s())
      return o() ? "Counting…" : e(w) ? "Excludes these files." : "Keeps these files.";
    const A = s().candidate_excluded_paths - s().excluded_paths, z = aa(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!A) return "Changes nothing with your current rules.";
    const E = `${ft(Math.abs(A))} ${Math.abs(A) === 1 ? "file" : "files"} (${z})`;
    return A > 0 ? `Excludes ${E} more.` : `Brings back ${E}.`;
  });
  function b(A, z) {
    const E = { ...a(), [A]: z };
    if (A === "column") {
      const P = i[z] ?? ["="];
      P.includes(E.op) || (E.op = P[0]), E.value = d.has(z) ? 0 : "";
    }
    A === "op" && z === "is null" && (E.value = null), A === "value" && d.has(E.column) && (E.value = Number(z) || 0), t.onedit(E);
  }
  var p = na(), y = Ge(p);
  {
    var S = (A) => {
      var z = E_(), E = f(z), P = f(E), F = v(E, 2);
      I((j) => C(P, `Showing ${j ?? ""}.`), [() => al(a()).toLowerCase()]), X("click", F, function(...j) {
        t.onclear?.apply(this, j);
      }), _(A, z);
    }, T = (A) => {
      var z = A_(), E = f(z), P = f(E), F = f(P);
      F.value = F.__value = "exclude";
      var j = v(F);
      j.value = j.__value = "include";
      var O;
      Lo(P);
      var D = v(P, 2);
      bt(D, 21, () => l, Ba, (Z, we) => {
        var ce = Xc(), me = f(ce), Je = {};
        I(() => {
          C(me, c[e(we)]), Je !== (Je = e(we)) && (ce.value = (ce.__value = e(we)) ?? "");
        }), _(Z, ce);
      });
      var N;
      Lo(D);
      var q = v(D, 2);
      bt(q, 21, () => e(g), Ba, (Z, we) => {
        var ce = Xc(), me = f(ce), Je = {};
        I(() => {
          C(me, u[e(we)]), Je !== (Je = e(we)) && (ce.value = (ce.__value = e(we)) ?? "");
        }), _(Z, ce);
      });
      var B;
      Lo(q);
      var te = v(q, 2);
      {
        var le = (Z) => {
          var we = T_();
          I(() => gr(we, a().value ?? "")), X("input", we, (ce) => b("value", ce.currentTarget.value)), _(Z, we);
        };
        W(te, (Z) => {
          e(h) && Z(le);
        });
      }
      var Q = v(te, 2), se = f(Q);
      se.value = se.__value = "end";
      var ge = v(se);
      ge.value = ge.__value = "0";
      var G;
      Lo(Q);
      var K = v(E, 2), ee = f(K), V = f(ee), be = f(V), ye = v(V, 2), ue = f(ye), ve = v(ee, 2), pe = f(ve), qe = v(ve, 2);
      I(
        (Z, we, ce) => {
          O !== (O = a().decision ?? "exclude") && (P.value = (P.__value = a().decision ?? "exclude") ?? "", lo(P, a().decision ?? "exclude")), N !== (N = a().column) && (D.value = (D.__value = a().column) ?? "", lo(D, a().column)), B !== (B = a().op) && (q.value = (q.__value = a().op) ?? "", lo(q, a().op)), G !== (G = Z) && (Q.value = (Q.__value = Z) ?? "", lo(Q, Z)), C(be, e(k)), fe(ye, "title", we), C(ue, ce), ve.disabled = r(), C(pe, r() ? "Saving…" : e(w) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => f1(a()),
          () => al(a())
        ]
      ), X("change", P, (Z) => b("decision", Z.currentTarget.value)), X("change", D, (Z) => b("column", Z.currentTarget.value)), X("change", q, (Z) => b("op", Z.currentTarget.value)), X("change", Q, (Z) => b("at", Z.currentTarget.value)), X("click", ve, function(...Z) {
        t.onconfirm?.apply(this, Z);
      }), X("click", qe, function(...Z) {
        t.onclear?.apply(this, Z);
      }), _(A, z);
    };
    W(y, (A) => {
      a() && t.screen.rule === !1 ? A(S) : a() && A(T, 1);
    });
  }
  _(n, p), Dt();
}
Bt(["click", "change", "input"]);
var P_ = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), z_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), O_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), L_ = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function C_(n, t) {
  It(t, !0);
  let a = re(t, "rules", 19, () => []), r = re(t, "unmatched", 3, null), s = re(t, "busy", 3, !1);
  var o = L_(), l = f(o), i = v(f(l));
  {
    var c = (b) => {
      var p = P_(), y = f(p);
      I(() => C(y, a().length)), _(b, p);
    };
    W(i, (b) => {
      a().length && b(c);
    });
  }
  var u = v(l, 2), d = f(u), g = v(u, 2), h = f(g);
  bt(h, 19, a, (b) => b.id, (b, p, y) => {
    var S = z_(), T = f(S), A = f(T), z = v(T, 2), E = f(z), P = v(z, 2);
    let F;
    var j = f(P), O = v(P, 2), D = f(O), N = v(O, 2), q = f(N), B = v(q, 2), te = v(B, 2);
    I(
      (le, Q, se) => {
        C(A, e(y) + 1), fe(z, "title", e(p).predicate), C(E, le), F = Ve(P, 1, "dec svelte-aof9c2", null, F, { exclude: e(p).decision === "exclude" }), C(j, e(p).decision === "exclude" ? "Exclude" : "Keep"), C(D, `${Q ?? ""} files · ${se ?? ""}`), q.disabled = s() || e(y) === 0, fe(q, "aria-label", `Move rule ${e(y) + 1} up`), B.disabled = s() || e(y) === a().length - 1, fe(B, "aria-label", `Move rule ${e(y) + 1} down`), te.disabled = s(), fe(te, "aria-label", `Delete rule ${e(y) + 1}`);
      },
      [
        () => al(e(p).term),
        () => ft(e(p).paths),
        () => aa(e(p).bytes)
      ]
    ), X("click", q, () => t.onmove(e(p), e(y) - 1)), X("click", B, () => t.onmove(e(p), e(y) + 1)), X("click", te, () => t.ondelete(e(p))), _(b, S);
  });
  var w = v(h, 2);
  {
    var k = (b) => {
      var p = O_(), y = v(f(p), 6), S = f(y);
      I((T, A) => C(S, `${T ?? ""} files · ${A ?? ""}`), [
        () => ft(r().paths),
        () => aa(r().bytes)
      ]), _(b, p);
    };
    W(w, (b) => {
      r() && b(k);
    });
  }
  I(() => C(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), _(n, o), Dt();
}
Bt(["click"]);
function ll(n) {
  return n.k ?? n.s;
}
function ks(n) {
  const t = n.m ?? [n];
  return {
    key: ll(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function N_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || I_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function I_(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function Jc(n, t) {
  const a = n.filter((r) => r.key !== t.key);
  return a.length === n.length ? [...n, t] : a;
}
function Fl(n, t, a) {
  if (!a) {
    const s = new Set(t.map((o) => o.key));
    return n.filter((o) => !s.has(o.key));
  }
  const r = new Set(n.map((s) => s.key));
  return [...n, ...t.filter((s) => !r.has(s.key))];
}
function D_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function j_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${vf(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function vf(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function F_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return j_(n) + `
` + a;
}
function B_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => Kn(n[u.from]) !== Kn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, g, h, w = null, k = !1, b = Gs) {
      (!(d === r && g === s && w === o && k === l && b === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = g, o = w, l = k, i = b), n = u, !(r <= 0) && (a = Yo(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = Zn(t, u, u);
      if (!d) return;
      const g = t[d[0]];
      return c(g) ? null : Fr(n, g.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => t[hf(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = Zn(t, u, u);
      if (!d) return -1;
      const g = t[d[0]];
      return (g.top < u ? t[d[0] + 1] ?? g : g).from;
    },
    step: (u, d, g, h) => H_({ rows: t, items: n, width: r, look: s }, u, d, g, h)
  };
}
function hf(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function H_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = hf(n, s);
  let g;
  if (o === "ArrowUp") g = d - 1;
  else if (o === "ArrowDown") g = d + 1;
  else if (o === "PageUp") g = Math.min(d - 1, p(n[d].top - l));
  else if (o === "PageDown") g = Math.max(d + 1, p(n[d].top + l));
  else return null;
  const h = _r(n[d], t, a, r)[s - n[d].from], w = i ?? h.x + h.w / 2;
  if (g < 0 || g >= n.length) return { at: s, goal: w };
  const k = (y) => Math.max(y.x - w, w - y.x - y.w, 0);
  return { at: _r(n[g], t, a, r).reduce(
    (y, S) => k(S) < k(y) ? S : y
  ).index, goal: w };
  function p(y) {
    return Zn(n, y, y)[0];
  }
}
function q_(n, t, a, r = null) {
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
      const T = Number(S.day.slice(5, 7)) - 1, A = l ? 11 - T : T;
      p.slots[A] = { ...S, y: w + c + A * y, tall: y };
    }
    return w += p.tall, p;
  }), pitch: c, named: d, newest: l };
}
function Bl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var U_ = /* @__PURE__ */ M("<b> </b>"), W_ = /* @__PURE__ */ M("<div><span> </span> <!></div>"), Y_ = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function K_(n, t) {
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
  const g = /* @__PURE__ */ U(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ U(() => q_(a(), e(g), e(l), e(d))), w = /* @__PURE__ */ U(() => e(h).rungs), k = /* @__PURE__ */ U(() => e(i) === null || !e(w).length ? null : Bl(e(h), e(i))), b = /* @__PURE__ */ U(() => {
    const D = Array.from({ length: 12 }, (N, q) => zg(`2001-${String(q + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? D.reverse() : D;
  });
  zt(() => {
    const D = e(o)?.slice(0, 4);
    if (e(c) || !D) return;
    const N = setTimeout(() => m(d, D, !0), s);
    return () => clearTimeout(N);
  });
  let p = null;
  zt(() => {
    r() || !a().length || (p = null, _n(S));
  });
  function y({ day: D, top: N }) {
    window.scrollTo(0, N), p = { day: D, y: window.scrollY }, S();
  }
  function S() {
    p?.y !== window.scrollY && (p = null);
    const D = p ? p.day : t.dayAt(window.scrollY);
    D !== void 0 && D?.slice(0, 7) !== e(o)?.slice(0, 7) && m(o, D, !0), e(o) && m(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  zt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), yn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const T = (D) => Math.max(0, Math.min(e(l), D.clientY - D.currentTarget.getBoundingClientRect().top));
  function A(D) {
    D.button !== 0 || !e(w).length || (D.preventDefault(), D.currentTarget.setPointerCapture(D.pointerId), m(c, !0), m(i, T(D), !0), y(Bl(e(h), e(i))));
  }
  function z(D) {
    const N = e(i);
    m(i, T(D), !0), e(c) && e(i) !== N && y(Bl(e(h), e(i)));
  }
  function E(D) {
    m(c, !1), m(i, null), D.pointerType !== "mouse" && m(u, !1);
  }
  function P() {
    e(c) || (m(u, !1), m(i, null));
  }
  var F = Y_();
  let j, O;
  bt(F, 21, () => a().length > 1 ? e(w) : [], (D) => D.year, (D, N) => {
    const q = /* @__PURE__ */ U(() => e(o)?.startsWith(e(N).year));
    var B = W_();
    let te, le;
    var Q = f(B);
    let se;
    var ge = f(Q), G = v(Q, 2);
    bt(G, 17, () => e(N).slots, Ba, (K, ee, V) => {
      var be = U_();
      let ye;
      Xt(be, "", {}, { "--slot": V + 1 });
      var ue = f(be);
      I(
        (ve) => {
          ye = Ve(be, 1, "svelte-13u5rpl", null, ye, ve), C(ue, e(ee) ? e(b)[V] : "");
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
        te = Ve(B, 1, "rung svelte-13u5rpl", null, te, { open: e(h).named && e(N).year === e(d) }), le = Xt(B, "", le, { "--y": `${e(N).y ?? ""}px` }), se = Ve(Q, 1, "svelte-13u5rpl", null, se, K), C(ge, ee);
      },
      [
        () => ({
          here: e(q),
          aim: e(k)?.day.startsWith(e(N).year)
        }),
        () => e(N).year.slice(2)
      ]
    ), _(D, B);
  }), I(() => {
    j = Ve(F, 1, "edge svelte-13u5rpl", null, j, { using: e(u) }), fe(F, "hidden", r()), O = Xt(F, "", O, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Ot("pointerenter", F, () => m(u, !0)), X("pointerdown", F, A), X("pointermove", F, z), X("pointerup", F, E), Ot("pointercancel", F, E), Ot("pointerleave", F, P), Dr(F, "clientHeight", (D) => m(l, D)), _(n, F), Dt();
}
Bt(["pointerdown", "pointermove", "pointerup"]);
const os = 640, G_ = os * os / 2, dr = 32, Zc = 24, Qc = 8, V_ = 3, X_ = 15e3, J_ = 2, Z_ = 4, Q_ = 80;
function $_(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let g = [], h = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), k = /* @__PURE__ */ new Set(), b = 0, p = 0, y = 0, S = 0, T = !1, A = !1;
  function z(N) {
    if (!A) {
      g = N.slice(0, dr * (T ? s.length : Zc)), h = new Set(g);
      for (let q = g.length - 1; q >= 0; q--) {
        const B = o.get(g[q]);
        B !== void 0 && (o.delete(g[q]), o.set(g[q], B));
      }
      E();
    }
  }
  function E() {
    const N = performance.now();
    for (; !A && y < V_ && u.length < Qc * 2; ) {
      const q = [];
      for (const B of g)
        if (!(o.has(B) || i.has(B) || N - (c.get(B) ?? -1 / 0) < X_) && q.push(B) === Qc)
          break;
      if (!q.length) return;
      for (const B of q) i.add(B);
      P(q);
    }
  }
  async function P(N) {
    y++;
    try {
      const q = await fetch("/g?l=" + N.join("."));
      if (!q.ok) throw new Error(String(q.status));
      const B = new Uint8Array(await q.arrayBuffer());
      let te = N.length;
      N.forEach((le, Q) => {
        if (B[Q] !== 1) {
          c.set(le, performance.now()), i.delete(le);
          return;
        }
        u.push({ hash: le, data: B.subarray(te, te += G_) });
      });
    } catch {
      for (const q of N)
        c.set(q, performance.now()), i.delete(q);
    }
    y--, !A && (u.length && !S && (S = requestAnimationFrame(O)), E());
  }
  function F() {
    for (; !T; ) j();
    if (l.length) return l.pop();
    for (const [N, q] of o)
      if (!(h.has(N) || w.has(N)))
        return o.delete(N), q;
    return null;
  }
  function j() {
    const N = n.createTexture();
    if (n.bindTexture(r, N), n.texStorage3D(r, 1, t, os, os, dr), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(N), T = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const q = s.push(N) * dr - dr;
    for (let B = dr - 1; B >= 0; B--) l.push(q + B);
    T = s.length === Zc;
  }
  function O() {
    if (S = 0, A) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const N = performance.now() + 2;
    for (; u.length && d.length < Z_ && performance.now() < N; ) {
      for (let q = 0; q < J_ && u.length; ) {
        const { hash: B, data: te } = u.shift();
        if (i.delete(B), !h.has(B)) continue;
        const le = F();
        if (le === null) {
          c.set(B, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(le / dr)]), n.compressedTexSubImage3D(r, 0, 0, 0, le % dr, os, os, 1, t, te), o.set(B, le), k.add(B), q++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (S = requestAnimationFrame(O)), k.size && !p && (p = setTimeout(D, Math.max(0, b + Q_ - performance.now()))), E();
  }
  function D() {
    p = 0, b = performance.now();
    const N = k;
    k = /* @__PURE__ */ new Set(), a(N);
  }
  return {
    SIDE: os,
    want: z,
    /** Where a photograph's is, or null. */
    find(N) {
      const q = o.get(N);
      return q === void 0 ? null : { texture: s[Math.floor(q / dr)], layer: q % dr };
    },
    /** These stay where they are until something else is pinned. */
    pin(N) {
      w = N;
    },
    stop() {
      A = !0, cancelAnimationFrame(S), clearTimeout(p), u.length = 0, o.clear();
    }
  };
}
const Pr = 256, $c = Pr * Pr / 2, eb = 0.9, Ss = 256, tb = 128, nb = 64, eu = 2, ab = 2, rb = 5e3, sb = 8, ob = 16, lb = 4, ib = 5, tu = 1, nu = [4, 4, 4, 4, 3, 2], Hl = 21, Qi = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, cb = 12, ub = `#version 300 es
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
}`, db = `#version 300 es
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
function wi(n, t, a) {
  if (!n.w || !n.h || n.w <= 0 || n.h <= 0) return [1, 1];
  const r = n.w / n.h, s = t / a;
  return s > r ? [1, r / s] : [s / r, 1];
}
function au(n, t, { x: a, y: r, w: s, h: o }) {
  return Ki(n, t, s, o).map(({ rest: l }) => {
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
const _i = (n) => n > Pr * eb;
function fb(n, t, a, r, s) {
  const o = s ? a - t * (1 + tu) : t * tu;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function vb(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, ub], [n.FRAGMENT_SHADER, db]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function hb(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? vb(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), h = [];
  let w = 0, k = !1, b = !1;
  r.useProgram(o);
  const p = (Ie) => r.getUniformLocation(o, Ie), y = p("size"), S = p("from"), T = p("to"), A = p("turn"), z = p("spread"), E = p("side"), P = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, P);
  for (const Ie of nu.keys())
    r.enableVertexAttribArray(Ie), r.vertexAttribDivisor(Ie, 1);
  r.enable(r.BLEND);
  const F = $_(r, l, (Ie) => {
    for (const Qe of Ie) pe.has(Qe) && (Z = !0);
    Z && t.arrived();
  }), j = [];
  let O = 0, D = !1, N = 0, q = 0;
  function B() {
    for (; !b && !k && !D && O < eu && O + j.length < eu + ab; ) {
      const Ie = t.next(nb);
      if (!Ie.length) break;
      for (const Qe of Ie) d.add(Qe);
      le(Ie);
    }
    b || O || j.length || (g.size && !k && !q && N < sb && (q = setTimeout(te, rb * 2 ** Math.min(N++, 4))), t.idle());
  }
  function te() {
    clearTimeout(q), q = 0, D = !1;
    for (const Ie of g) d.delete(Ie);
    g.clear(), B();
  }
  async function le(Ie) {
    O++;
    try {
      const Qe = await fetch("/g?s=" + Ie.join("."));
      if (!Qe.ok) throw new Error(String(Qe.status));
      const he = new Uint8Array(await Qe.arrayBuffer()), xe = Ie.filter((Re, Ue) => he[Ue] === 1);
      xe.length && (j.push({ hashes: xe, data: he.subarray(Ie.length) }), N = 0), Ie.forEach((Re, Ue) => he[Ue] === 1 || g.add(Re));
    } catch {
      for (const Qe of Ie) g.add(Qe);
      D = !0;
    }
    O--, !b && (j.length && ge(), B());
  }
  const Q = [];
  let se = 0;
  function ge() {
    !se && !b && (se = requestAnimationFrame(G));
  }
  function G() {
    if (se = 0, b) return;
    for (; Q.length && r.getSyncParameter(Q[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(Q.shift());
    const Ie = performance.now() + 2;
    let Qe = !1;
    for (; j.length && !k && Q.length < lb && performance.now() < Ie; ) {
      const he = j[0], xe = w % Ss;
      if (xe === 0 && !K()) break;
      const Re = Math.min(ob, he.hashes.length, Ss - xe);
      r.bindTexture(i, h[Math.floor(w / Ss)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        xe,
        Pr,
        Pr,
        Re,
        l,
        he.data.subarray(0, Re * $c)
      );
      for (const Ue of he.hashes.splice(0, Re))
        u.set(Ue, w++), ve.has(Ue) && (Z = !0);
      he.data = he.data.subarray(Re * $c), he.hashes.length || j.shift(), Q.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Qe = !0;
    }
    k && (j.length = 0), Qe && t.arrived(), j.length && ge(), B();
  }
  function K() {
    if (h.length >= tb)
      return k = !0, !1;
    const Ie = r.createTexture();
    return r.bindTexture(i, Ie), r.texStorage3D(i, 1, l, Pr, Pr, Ss), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ie), k = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ie), !0);
  }
  let ee = 0, V = 0, be = 0, ye = 0, ue = !0;
  const ve = /* @__PURE__ */ new Set(), pe = /* @__PURE__ */ new Set();
  let qe = /* @__PURE__ */ new Set(), Z = !1, we = "";
  function ce() {
    const Ie = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ie === we && !ue) return !1;
    we = Ie;
    const { rim: Qe, ink: he, drops: xe, shine: Re, dim: Ue } = Qi[we];
    return r.uniform1f(p("px"), ye), r.uniform4fv(p("rim"), Qe), r.uniform3fv(p("shadow"), he), r.uniform3fv(p("drops"), xe), r.uniform1f(p("shine"), Re), r.uniform1f(p("dim"), Ue), !0;
  }
  function me(Ie, Qe, he) {
    Qe === V && Ie === be && he === ye || (V = Qe, be = Ie, ye = he, a.width = Math.round(Ie * he), a.height = Math.round(Qe * he), a.style.width = Ie + "px", a.style.height = Qe + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(y, a.width, a.height), ue = !0);
  }
  function Je({ rows: Ie, items: Qe, width: he, look: xe, top: Re, upward: Ue, vh: nt, whole: _t, between: Mt }) {
    if (b || he <= 0) return;
    const ie = window.devicePixelRatio || 1, ne = Math.min(nt * ib, Math.ceil(_t), Math.floor(c / ie));
    if (a.hidden = ne <= 0, a.hidden) return;
    me(he, ne, ie), ce() && (ue = !0);
    const Ae = fb(Re, nt, V, _t, Ue), je = Re - ee < nt * (Ue ? 2 : 0.25) && ee > 0 || ee + V - Re - nt < nt * (Ue ? 0.25 : 2) && ee + V < _t;
    if (!ue && (!je || Ae === ee)) return;
    ue = !1, ee = Ae, a.style.transform = "translateY(" + ee + "px)";
    const it = [], yt = Mt(ee, ee + V);
    for (let Le = yt ? yt[0] : 0; yt && Le <= yt[1]; Le++) {
      const { top: ct, height: ht } = Ie[Le];
      for (const { index: kt, x: gt, w: $, dy: ke } of _r(Ie[Le], Qe, he, xe)) {
        const He = { x: gt, y: ct + ke, w: $, h: ht - ke };
        it.push({ index: kt, a: He, b: He, fade: 0 });
      }
    }
    const Be = et(it, Qe, xe, ee, ee);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, P), r.bufferData(r.ARRAY_BUFFER, Be.data, r.STREAM_DRAW), De(Be);
  }
  function et(Ie, Qe, he, xe, Re) {
    const Ue = ye;
    ve.clear(), pe.clear(), qe = /* @__PURE__ */ new Set(), Z = !1;
    const nt = [[], []];
    let _t = 0;
    const Mt = (je, it, yt, Be, Le, ct, ht) => {
      let kt = u.get(je.s);
      kt === void 0 && (ve.add(je.s), kt = u.get(it.s), je = it);
      let gt = kt === void 0 ? null : h[Math.floor(kt / Ss)], $ = kt === void 0 ? -1 : kt % Ss;
      const ke = _i(Math.max(Be.w, Be.h, Le.w, Le.h) * Ue);
      if (ct <= 0 && (ke || kt === void 0)) {
        const Ce = F.find(je.s);
        Ce && ({ texture: gt, layer: $ } = Ce), ke && (Ce ? qe : pe).add(je.s);
      }
      const [He, tt] = wi(je, Be.w, Be.h), [pt, mt] = Be === Le ? [He, tt] : wi(je, Le.w, Le.h), ut = nt[ht ? 0 : 1][Math.max(0, ct)] ??= /* @__PURE__ */ new Map();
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
        $,
        (ct < 0 ? 3 : 5) * Ue,
        ct,
        ht,
        yt[0],
        yt[1],
        yt[2],
        Math.min(Be.shown ?? Be.h, Be.h) * Ue,
        Math.min(Le.shown ?? Le.h, Le.h) * Ue
      ), _t++;
    };
    for (const { index: je, a: it, b: yt, fade: Be } of Ie) {
      const Le = Qe[je], ct = u.has(Le.s) ? [0, 0, 0] : t.colour(Le);
      if (!ct) {
        ve.add(Le.s);
        continue;
      }
      const ht = co(he, Le);
      if (Mt(Le, Le, ct, it, yt, ht.length ? 0 : -1, Be), !ht.length) continue;
      const kt = au(he, ht.length, it), gt = it === yt ? kt : au(he, ht.length, yt);
      ht.forEach(($, ke) => Mt($, Le, ct, kt[ke], gt[ke], ke + 1, Be));
    }
    for (const je of nt) je.reverse();
    const ie = new Float32Array(_t * Hl);
    let ne = 0;
    for (const je of nt.flat())
      for (const it of je?.values() ?? [])
        ie.set(it, ne), ne += it.length;
    const Ae = nt.map(
      (je) => je.filter(Boolean).map(
        (it) => [...it].map(([yt, Be]) => ({ texture: yt, floats: Be.length }))
      )
    );
    return { data: ie, passes: Ae };
  }
  function De({ passes: Ie }) {
    let Qe = 0;
    for (const he of Ie)
      for (const xe of he) {
        he.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(z, cb * ye), Oe(Qe, xe.reduce((Re, { floats: Ue }) => Re + Ue, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(z, 0);
        for (const { texture: Re, floats: Ue } of xe)
          r.bindTexture(i, Re), r.uniform1f(E, h.includes(Re) ? Pr : F.SIDE), Oe(Qe, Ue), Qe += Ue;
      }
  }
  function Oe(Ie, Qe) {
    let he = Ie * 4;
    nu.forEach((xe, Re) => {
      r.vertexAttribPointer(Re, xe, r.FLOAT, !1, Hl * 4, he), he += xe * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Qe / Hl);
  }
  const Ze = r.createBuffer();
  let Te = null;
  function Ye(Ie, Qe, he, { width: xe, top: Re, vh: Ue }) {
    if (b) return;
    const nt = window.devicePixelRatio || 1;
    a.hidden = !1, me(xe, Math.max(V, Ue), nt), (Re < ee || Re + Ue > ee + V) && (ee = Re < ee ? Re : Re + Ue - V, a.style.transform = "translateY(" + ee + "px)"), ce(), ue = !0, r.bindBuffer(r.ARRAY_BUFFER, Ze), (Te?.near !== Ie.near || Z) && (Te = { near: Ie.near, set: et(Ie.near, Ie.items, Ie.look, ...Ie.down) }, r.bufferData(r.ARRAY_BUFFER, Te.set.data, r.STATIC_DRAW), F.pin(qe)), r.uniform1f(S, (Qe[0] + Re - ee) * nt), r.uniform1f(T, (Qe[1] + Re - ee) * nt), r.uniform1f(A, he), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ee + V - Re - Ue) * nt), a.width, Math.ceil(Ue * nt) + 1), De(Te.set), r.disable(r.SCISSOR_TEST);
  }
  function rt() {
    Te = null, F.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(A, 0), ue = !0;
  }
  function wt() {
    b = !0, clearTimeout(q), cancelAnimationFrame(se), j.length = 0, u.clear(), F.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (wt(), t.lost());
  }), n.prepend(a), {
    paint: Je,
    glide: Ye,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: rt,
    /** Whether a photograph's picture is here to draw. */
    has: (Ie) => u.has(Ie),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: F.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ie) => qe.has(Ie),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ie) => d.has(Ie),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      N = 0, D ? te() : B();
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
      wt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Cn = 8, ns = 18, Rr = 5, il = 24, gb = 3, pb = 380, ru = 50, mb = 16, gf = (n, t, a) => n + (t - n) * a;
function ql(n, t, a, r, s = () => 0) {
  return Ki(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = gf(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Ns = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, su = /* @__PURE__ */ new Map();
function wb(n, t) {
  const a = `${n} ${t}`;
  let r = su.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Qi[n];
  r = document.createElement("canvas"), r.width = Math.round((il * 2 + 1) * t), r.height = Math.round((Cn * 2 + ns + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(Cn - u, Cn - u, il * 2 + 1 - (Cn - u) * 2, 200, Rr + u);
  };
  c(0), i.fillStyle = Ns(o);
  for (const [u, d, g] of [l.slice(3), l.slice(0, 3)])
    g && (i.shadowColor = Ns(o, g), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Ns(s, s[3]), i.fill(), su.set(a, r), r;
}
function _b({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set();
  let h = 0;
  function w(E) {
    E && u.add(E), h ||= requestAnimationFrame((P) => {
      h = 0;
      for (const O of d) O.draw(P);
      const F = performance.now() + gb, j = [...u].map((O) => ({ one: O, near: a(O.el) }));
      j.sort((O, D) => Number(D.near) - Number(O.near));
      for (const { one: O, near: D } of j) {
        if (!D && performance.now() > F) break;
        u.delete(O), O.draw(P);
      }
      (u.size || d.size) && w();
    });
  }
  function k(E, P) {
    s.set(E, P), s.size > r && s.delete(s.keys().next().value);
  }
  function b(E) {
    const P = o.get(E);
    o.delete(E);
    for (const F of P ?? []) F.came(E);
  }
  function p() {
    if (i || c || !t) return i;
    try {
      i = new Worker(`${jr}/cards.js`, { name: jr });
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: E }) => {
      for (const [P, F] of E)
        F ? k(P, F) : o.has(P) && y(P), s.has(P) && b(P);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const E of [...o.keys()])
        y(E), s.has(E) && b(E);
    }, i;
  }
  function y(E) {
    if (l.has(E)) return;
    const P = new Image();
    if (P.fetchPriority = "low", P.src = n(E), P.complete && P.naturalWidth) {
      k(E, P);
      return;
    }
    l.set(E, P);
    const F = (j) => {
      l.get(E) === P && (l.delete(E), j && k(E, P), b(E));
    };
    P.decode().then(() => F(!0), () => F(!1));
  }
  function S(E) {
    const P = s.get(E);
    return P ? (s.delete(E), s.set(E, P), !0) : !1;
  }
  function T(E, P, F = null) {
    let j = E.filter((D) => !S(D));
    const O = j.length && F ? p() : null;
    O || j.forEach(y), j = j.filter((D) => !s.has(D));
    for (const D of j)
      o.has(D) || o.set(D, /* @__PURE__ */ new Set()), o.get(D).add(P);
    return O && O.postMessage({ need: j, list: F() }), j;
  }
  function A(E, P) {
    const F = o.get(E);
    F?.delete(P), !(!F || F.size) && (o.delete(E), l.get(E)?.removeAttribute("src"), l.delete(E));
  }
  function z() {
    const E = document.createElement("canvas");
    E.className = "deck", E.setAttribute("aria-hidden", "true"), E.hidden = !0;
    const P = E.getContext("2d", { willReadFrequently: !0 }), F = /* @__PURE__ */ new Set();
    let j = null, O = !1, D = 0, N = 0, q = [], B = [];
    const te = { el: E, came: le, draw: Q };
    function le(G) {
      F.delete(G), F.size || w(te);
    }
    function Q(G, K = !1) {
      if (!j) return;
      const { frames: ee, w: V, h: be, look: ye, tint: ue } = j;
      let ve = !1;
      B = ee.map((Oe, Ze) => {
        const Te = Math.min(1, Math.max(0, (G - N - ru - (Ze + 1) * mb) / pb));
        return ve ||= Te < 1 && q[Ze] !== D, gf(q[Ze] ?? 0, D, 1 - (1 - Te) ** 3);
      }), ve ? d.add(te) : d.delete(te);
      const pe = window.devicePixelRatio || 1, qe = ql(ye, ee.length, V, be, () => 1), Z = Math.ceil(Cn - qe[qe.length - 1].y), we = Math.round((V + Cn * 2) * pe), ce = Math.round((Z + ns) * pe);
      (E.width !== we || E.height !== ce) && (E.width = we, E.height = ce, E.style.width = V + Cn * 2 + "px", E.style.height = Z + ns + "px", E.style.top = -Z + "px", E.style.left = -Cn + "px");
      const me = document.documentElement.dataset.theme === "light" ? "light" : "dark", Je = O ? getComputedStyle(E).getPropertyValue("--accent") : "";
      P.setTransform(1, 0, 0, 1, 0, 0), P.clearRect(0, 0, we, ce), P.setTransform(pe, 0, 0, pe, Cn * pe, Z * pe);
      const et = ql(ye, ee.length, V, be, (Oe) => B[Oe]);
      for (let Oe = et.length - 1; Oe >= 0; Oe--)
        se(et[Oe], ee[Oe], ue, Oe + 1, me, pe, Je, K);
      if (K) return;
      const De = P.createLinearGradient(0, Rr - 1, 0, ns);
      De.addColorStop(0, "rgb(0 0 0 / 0)"), De.addColorStop(1, "rgb(0 0 0 / 1)"), P.globalCompositeOperation = "destination-out", P.fillStyle = De, P.fillRect(-Cn, Rr - 1, V + Cn * 2, ns), P.globalCompositeOperation = "source-over";
    }
    function se({ x: G, y: K, w: ee, h: V }, be, ye, ue, ve, pe, qe, Z) {
      const { shine: we, dim: ce, rim: me } = Qi[ve];
      if (Z) {
        const Ye = (rt, wt) => {
          P.beginPath(), P.roundRect(G - rt, K - rt, ee + rt * 2, ns - K + Rr * 2, Rr + rt), P.fillStyle = wt, P.fill();
        };
        Ye(1, Ns(me, me[3])), Ye(0, Ns(ye.map((rt) => rt * (1 - ce * ue))));
        return;
      }
      const Je = wb(ve, pe), et = Math.min(il, ee / 2 + Cn) * pe, De = Math.min(V, ns - K), Oe = (Ye, rt, wt, Ie, Qe) => P.drawImage(Je, Ye, 0, rt, Qe * pe, wt, K - Cn, Ie, Qe);
      Oe(0, et, G - Cn, et / pe, Cn + De), Oe(il * pe, pe, G - Cn + et / pe, ee + Cn * 2 - et * 2 / pe, Cn + 1), Oe(Je.width - et, et, G + ee + Cn - et / pe, et / pe, Cn + De);
      const Ze = (Ye = 0) => P.roundRect(G, K + Ye, ee, De + Rr, [Rr, Rr, 0, 0]);
      P.save(), P.beginPath(), Ze(), P.fillStyle = Ns(ye), P.fill(), P.clip();
      const Te = s.get(be.s);
      if (Te) {
        const [Ye, rt] = wi({ w: Te.width, h: Te.height }, ee, V), [wt, Ie] = [Te.width * Ye, Te.height * rt], [Qe, he] = [(Te.width - wt) / 2, (Te.height - Ie) / 2];
        P.drawImage(Te, Qe, he, wt, Ie * De / V, G, K, ee, De);
      }
      P.globalAlpha = qe ? 0.5 : ce * ue, P.fillStyle = qe || "#000", P.fillRect(G, K, ee, De), we && (P.beginPath(), Ze(), Ze(1), P.globalAlpha = we, P.fillStyle = "#fff", P.fill("evenodd")), P.restore();
    }
    function ge() {
      for (const G of F) A(G, te);
      F.clear();
    }
    return {
      el: E,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(G, K, ee, V, be, ye = null) {
        ge(), j = { frames: G, w: K, h: ee, look: V, tint: be ?? [0.12, 0.12, 0.14] }, E.hidden = !1, g.add(te), [D, N, q] = [0, 0, G.map(() => 0)];
        for (const ue of T(G.map(({ s: ve }) => ve), te, ye)) F.add(ue);
        Q(performance.now(), F.size > 0);
      },
      /** The cover is another size. */
      resize(G, K) {
        j && (Object.assign(j, { w: G, h: K }), Q(performance.now()));
      },
      hide() {
        j && (ge(), j = null, O = !1, E.hidden = !0, g.delete(te), u.delete(te), d.delete(te));
      },
      /** Pointed at, or not any more. */
      open(G) {
        !j || D === Number(G) || ([q, D, N] = [B, Number(G), performance.now()], G || (N -= ru), d.add(te), w(te));
      },
      /** Selected, or not any more. */
      wash(G) {
        O !== G && (O = G, j && w(te));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!j) return /* @__PURE__ */ new Map();
        const G = ql(j.look, j.frames.length, j.w, j.h, (K) => B[K]);
        return new Map(j.frames.map(({ id: K }, ee) => [K, G[ee]]));
      }
    };
  }
  return {
    create: z,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(E, P = !1) {
      if (!E.length && !i) return;
      const j = E.flatMap((O) => O.close ? O.list : []).slice(0, r / 2).reverse().filter((O) => !S(O)).reverse();
      p()?.postMessage({ lists: E.map(({ list: O }) => O), needs: j, waiting: [...o.keys()], first: P });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(E) {
      return new Promise((P) => {
        const F = /* @__PURE__ */ new Set(), j = {
          came(O) {
            F.delete(O), F.size || P();
          }
        };
        for (const O of T(E, j)) F.add(O);
        F.size || P();
      });
    },
    /** The light on them has changed. */
    redraw() {
      for (const E of g) w(E);
    },
    destroy() {
      cancelAnimationFrame(h), i?.terminate(), s.clear();
    }
  };
}
const bb = 1.35, yb = 1.55, xb = 1.1, kb = 25, Sb = 15;
function Mb({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? kb : Sb, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, g = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: g };
}
function ou(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Gi.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? yb : bb));
  return a ? l.find((i) => s(a(i), a(n)) >= xb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const lu = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function Eb(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Tb({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function Ab(n, t, a, r) {
  const s = (b, p) => {
    const y = b.rows[p];
    return _r(y, b.items, b.width, b.look).map(({ index: S, x: T, w: A, dy: z }) => ({
      index: S,
      x: T,
      y: y.top + z,
      w: A,
      h: y.height - z,
      top: y.top
    }));
  }, o = Zn(n.rows, ...a), l = Zn(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Pb(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), g = [], h = ({ x: b, w: p }) => b + p <= 0 || b >= n.width, w = (b, [p, y]) => b.top + b.height >= p && b.top <= y;
  for (const [b, p] of u) {
    if (!w(n.rows[b], a) && !w(t.rows[p], r)) continue;
    const y = s(n, b), S = s(t, p), T = Math.max(y[0].index, S[0].index), A = Math.min(y[y.length - 1].index, S[S.length - 1].index), z = (E, P) => E[P - E[0].index];
    for (const E of y) {
      const { index: P } = E, F = P >= T && P <= A, j = P < T ? T : A, O = F ? z(S, P) : iu(E, z(y, j), z(S, j));
      g.push({ index: P, a: E, b: O, only: F ? 0 : -1, fade: F || h(O) ? 0 : -1 });
    }
    for (const E of S) {
      const { index: P } = E;
      if (P >= T && P <= A) continue;
      const F = P < T ? T : A, j = iu(E, z(S, F), z(y, F));
      g.push({ index: P, a: j, b: E, only: 1, fade: h(j) ? 0 : 1 });
    }
  }
  const k = (b, p, y, S, T) => {
    const [A, z] = cl(b.rows, i, c);
    for (let E = A; E <= z; E++) {
      if (S.has(E) || !w(b.rows[E], y)) continue;
      const P = zb(b, p, S, E);
      for (const F of s(b, E)) {
        const j = P(F);
        g.push({ index: F.index, a: T < 0 ? F : j, b: T < 0 ? j : F, only: T, fade: T });
      }
    }
  };
  return k(n, t, a, u, -1), k(t, n, r, d, 1), g;
}
function cl(n, t, a) {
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
function Rb(n, t, a) {
  let [r] = cl(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function Pb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = cl(n, a, r), [c, u] = cl(t, a, r), d = [];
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
function iu(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function zb(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let w = r + h; n.rows[w] && Math.abs(w - r) < 12; w += h)
      if (a.has(w)) return { here: o(n.rows[w]), there: o(t.rows[a.get(w)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, g = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + g - i, top: h.top + g - i });
}
const cu = 2500, Ob = 6e4, Lb = 1500, uu = 2, Cb = 200, du = 0.5, Nb = 2, Ib = 2, Db = 3e3, jb = 4, fu = 1, Ul = 2, vu = 4, Fb = 3e7, Io = 1.2, Do = 110, Bb = 40, Hb = 2200, hu = 120, qb = 450, Ub = 4, Wb = 80, gu = 150, Yb = 900, Kb = 4, Gb = 400, Ms = 8, Vb = 12, Xb = 4, Jb = 48, pu = 4, mu = 1, Zb = 200, An = /* @__PURE__ */ new WeakMap();
function Qb(n) {
  return An.get(n).photo.getBoundingClientRect();
}
function $b(n) {
  const { cards: t, photo: a, deck: r } = An.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function ey(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const g = _b({
    address: pc,
    online: wn,
    seen: (x) => ut.has(Number(x.parentElement?.dataset.index)),
    most: wn ? 1200 : 400
  });
  let h = 0;
  const w = [];
  let k = 0, b = null, p = a.look ?? "plain", y = p, S = a.order ?? null, T = a.beside ?? !1, A = a.tall ?? Gs, z = Cs(A), E = 0, P = null, F = null, j = null, O = null, D = !1, N = !1, q = 0, B = 0, te = 0, le = a.onState || (() => {
  }), Q = !0, se = 0, ge = !1, G = !1, K = null, ee = !1;
  const V = () => D || w.length > 0;
  function be(x) {
    x.length && !r.length && (k = Math.max(k, Kn(x[0])));
    for (const R of x) (Kn(R) <= k ? r : w).push(R);
    a.folded?.(w.length ? Kn(w[0]) : null, b);
  }
  function ye(x) {
    if (q <= 0) return;
    const R = s.length, H = Fe ? Fe.began : z;
    if (h = Yo(s, r, h, q, x, p, S, T, H), s.length > R) {
      const Y = s[s.length - 1];
      E = Y.top + Y.height + Nn;
      for (const oe of s.slice(R)) o.push(...Ll(oe, r, q, p));
    }
    ve();
  }
  function ue() {
    const x = b ? b.reduce((oe, _e) => oe + (_e.t <= k ? _e.tiles : 0), 0) : F;
    if (x === null || V() || q <= 0 || h >= x) return 0;
    const R = s.length ? h / s.length : Math.max(1, q / z), H = s.length ? E / s.length : z + Nn, Y = Math.round((x - h) / R * H);
    return Math.max(0, Math.min(Y, Fb - E));
  }
  function ve() {
    n.style.height = E + ue() + "px", t.style.top = Math.max(0, E - 1) + "px";
  }
  function pe() {
    return window.scrollY - n.offsetTop;
  }
  function qe(x) {
    for (const oe of [c, i])
      for (let _e = oe.length - 1; _e >= 0; _e--)
        if (oe[_e].classList.contains("stacked") === x) return oe.splice(_e, 1)[0];
    const R = document.createElement("div");
    R.className = x ? "tile stacked" : "tile", R.tabIndex = -1;
    const H = document.createElement("div");
    H.className = "tile-photo";
    const Y = document.createElement("img");
    return Y.decoding = "async", Y.draggable = !1, Y.addEventListener("load", () => {
      An.get(R).thumbed = !0, Qe(R);
    }), Y.addEventListener("error", () => R.classList.add("missing")), H.appendChild(Y), R.appendChild(H), An.set(R, { img: Y, photo: H, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(R), R;
  }
  function Z(x, R, H = !1) {
    const Y = An.get(R);
    for (const oe of [Y.img, ...Y.cards.map((_e) => _e.firstChild)])
      oe.complete || oe.removeAttribute("src");
    if (Ie(Y), Y.deck?.hide(), Y.asked = Y.thumbed = !1, R.classList.remove("loaded", "missing", "error", "found"), Y.photo.style.backgroundImage = "", l.delete(x), mt.delete(x), Y.kept = H && !R.contains(document.activeElement), Y.kept) {
      c.push(R);
      return;
    }
    R.remove(), i.push(R);
  }
  function we(x) {
    const R = An.get(x);
    if (!R.asked) return;
    R.cards.slice(0, R.frames.length).every((Y) => Y.firstChild.complete) && x.classList.add("dealt");
  }
  function ce(x, R) {
    const H = An.get(x);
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
    const Me = An.get(x);
    H.length && ce(x, H.length), x.classList.remove("dealt"), Me.frames = d ? H : [], Me.w = Y, Me.h = oe, !d && H.length && Me.deck.show(H, Y, oe, p, Be(R), _e && !ne ? null : () => Ee(Number(x.dataset.index)));
    for (const Ke of Me.cards)
      Ke.hidden || (Ke.hidden = !0, Ke.className = "print");
    Me.tally && (Me.tally.firstChild.data = String(R.n));
  }
  function Je(x, R) {
    const H = Ki(p, x.frames.length, x.w, x.h);
    x.frames.forEach((Y, oe) => {
      const _e = x.cards[oe];
      _e.dataset.id = String(Y.id), _e.className = R ? "print" : "print prompt", _e.style.setProperty("--rest", Ue(H[oe].rest)), _e.style.setProperty("--open", Ue(H[oe].open)), _e.hidden = !1, _e.firstChild.src = pc(Y.s);
    });
  }
  const et = /* @__PURE__ */ new Set(), De = /* @__PURE__ */ new Map();
  let Oe = 0;
  const Ze = (x, R) => a.sharp && !et.has(x.s) && Q1(x, R.w, R.h, devicePixelRatio);
  function Te(x = pe(), R = window.innerHeight) {
    if (!a.sharp || !Q || Fe || d && ne >= Io) return;
    const H = d ? 0 : Math.min(R, ne * gu) * (ge ? -1 : 1), Y = [];
    for (const [oe, _e] of l) {
      const Me = An.get(_e), Ke = r[oe];
      if (!Me.edge && !Ze(Ke, Me)) continue;
      const ot = Me.y + Me.h / 2 - x - R / 2, st = Math.abs(ot - H) - Me.h / 2, Ct = Math.max(Me.w, Me.h) * devicePixelRatio;
      Me.edge && st > R * 2 ? (Ie(Me), Qe(_e)) : rs(Ct) > Me.edge && st < R && Y.push({ el: _e, item: Ke, away: st, long: Ct });
    }
    Y.sort((oe, _e) => oe.away - _e.away);
    for (const { el: oe, item: _e, long: Me } of Y.slice(0, Ub - Oe)) Ye(oe, _e.s, Me);
  }
  async function Ye(x, R, H) {
    const Y = An.get(x), oe = new Image();
    wt(Y), Y.coming = oe;
    const _e = new Promise((Me, Ke) => Y.halt = Ke);
    Y.edge = rs(H), oe.alt = "", oe.draggable = !1, oe.src = el(R, H), Oe++;
    try {
      const Me = oe.decode().catch((Ke) => {
        if (Y.coming !== oe || wn || Y.edge === rs(1 / 0)) throw Ke;
        return Y.edge = rs(1 / 0), oe.src = el(R), oe.decode();
      });
      await Promise.race([Me, _e]), Y.coming === oe && rt(Y, R, oe);
    } catch {
      Y.coming === oe && (Y.coming = null, Y.sharp || (Y.edge = 0, et.add(R)));
    }
    Qe(x), Oe--, Te(Ae.top, Ae.vh);
  }
  function rt(x, R, H) {
    x.sharp?.remove(), x.sharp = H, x.coming = null, x.img.after(H), De.delete(R), De.set(R, { img: H, edge: x.edge }), De.size > Wb && De.delete(De.keys().next().value);
  }
  function wt(x) {
    x.coming?.removeAttribute("src"), x.coming = null, x.halt?.();
  }
  function Ie(x) {
    x.sharp?.remove(), wt(x), x.sharp = null, x.edge = 0;
  }
  function Qe(x) {
    const R = An.get(x), H = r[Number(x.dataset.index)];
    if (!H || !R.thumbed) return;
    const Y = !R.sharp && x.classList.contains("backed") && d?.clear(H.s) && Ze(H, R);
    x.classList.toggle("loaded", !Y);
  }
  let he = null, xe = 0;
  function Re(x, R) {
    if (!d) return;
    const H = ne === 0;
    if (clearTimeout(xe), H || (xe = setTimeout(() => {
      !Q || Fe || (ne = 0, Re(pe(), window.innerHeight));
    }, Do)), he && he.tall === z && he.still === H && he.count === s.length && Math.abs(he.top - x) < R / 4) return;
    he = { top: x, tall: z, still: H, count: s.length };
    const oe = ge ? -1 : 1, _e = x + R / 2 + ne * gu * oe, [Me, Ke] = ge ? [pu, mu] : [mu, pu], ot = Zn(s, _e - R * (0.5 + Me), _e + R * (0.5 + Ke));
    if (!ot) return d.want([]);
    const st = [];
    for (let ln = ot[0]; ln <= ot[1]; ln++) {
      const ba = s[ln], ya = (ba.top + ba.height / 2 - _e) * oe;
      st.push({ row: ba, away: ya < 0 ? -ya * 2 : ya });
    }
    st.sort((ln, ba) => ln.away - ba.away);
    const Ct = [];
    for (const { row: ln } of st)
      for (const { index: ba, w: ya } of _r(ln, r, q, p))
        (_i(Math.max(ya, ln.height) * devicePixelRatio) || H && Ct.length < Zb) && Ct.push(r[ba].s);
    d.want(Ct);
  }
  const Ue = ({ y: x, s: R }) => `translateY(${x.toFixed(2)}px) scale(${R.toFixed(4)})`;
  let nt = 0;
  function _t(x = pe()) {
    if (clearTimeout(nt), nt = 0, p === "plain" || !Q || !d) return;
    const R = window.innerHeight, H = x - R / 2, Y = Zn(s, H, H + R * 2);
    if (Y)
      for (let oe = s[Y[0]].from; oe < s[Y[1]].to; oe++) {
        const _e = An.get(l.get(oe));
        if (!_e || _e.asked || (_e.asked = !0, !_e.frames.length)) continue;
        const Me = l.get(oe).classList.contains("backed");
        Je(_e, ne === 0 && !_e.kept && !Me && ut.has(oe));
      }
  }
  let Mt = 0, ie = 0, ne = 0, Ae = { top: 0, vh: window.innerHeight };
  function je({ top: x, vh: R }) {
    ne < Io ? (_t(x), Te(x, R)) : (d || Te(x, R), clearTimeout(nt), nt = setTimeout(() => {
      ne = 0, _t(), Te();
    }, Do));
  }
  function it(x, R, H, Y, oe, _e) {
    let Me = l.get(x);
    const Ke = r[x];
    if (mt.delete(x)) {
      const ot = An.get(Me);
      ot.w = Y, ot.h = oe, ot.deck?.resize(Y, oe), Me.classList.contains("loaded") || u.push(x);
    }
    if (!Me) {
      const ot = co(p, Ke);
      Me = qe(ot.length > 0), Me.dataset.index = String(x);
      const st = An.get(Me).img;
      me(Me, Ke, ot, Y, oe, _e), st.fetchPriority = _e ? "high" : "low", Me.classList.remove("loaded", "missing"), st.src = As(Ke.s), st.complete && st.naturalWidth && (An.get(Me).thumbed = !0, Me.classList.add("loaded"));
      const Ct = d?.has(Ke.s) ?? !1;
      Me.classList.toggle("backed", Ct);
      const ln = Ze(Ke, An.get(Me)) ? De.get(Ke.s) : null;
      ln && !ln.img.isConnected && ln.edge >= rs(Math.max(Y, oe) * devicePixelRatio) && (An.get(Me).edge = ln.edge, rt(An.get(Me), Ke.s, ln.img)), Ct || u.push(x), a.fill && a.fill(Me, Ke), yt(Me), Me.isConnected || n.appendChild(Me), l.set(x, Me);
    }
    An.get(Me).y = H, Me.style.width = Y + "px", Me.style.height = oe + "px", Me.style.transform = "translate(" + R + "px," + H + "px)";
  }
  function yt(x) {
    An.get(x).deck?.wash(x.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function Be(x) {
    return x.tint === void 0 && (x.tint = x.th ? a.average(x.th) : null), x.tint;
  }
  function Le(x, R) {
    R.th && (R.url === void 0 && (R.url = a.thumbHash(R.th)), R.url && (An.get(x).photo.style.backgroundImage = "url(" + R.url + ")"));
  }
  function ct() {
    te = 0;
    const x = performance.now() + jb, R = [];
    for (const Y of u) {
      const oe = l.get(Y);
      oe && !oe.classList.contains("loaded") && R.push(Y);
    }
    R.sort((Y, oe) => Number(ut.has(oe)) - Number(ut.has(Y)));
    let H = 0;
    for (; H < R.length && performance.now() < x; ) {
      const Y = R[H++];
      Le(l.get(Y), r[Y]);
    }
    u.length = 0;
    for (const Y of R.slice(H)) u.push(Y);
    u.length && (te = requestAnimationFrame(ct));
  }
  const ht = /* @__PURE__ */ new Map(), kt = [];
  let gt = "";
  function $(x, R) {
    const H = o.length ? Zn(o, x - R, x + R * 2) : null, Y = H ? H.join() : "";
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
  function He() {
    for (const x of ht.values())
      x.remove(), kt.push(x);
    ht.clear(), o.length = 0, gt = "";
  }
  function tt(x) {
    let R = x + 1;
    for (; R < r.length && !hi(r, R, S); ) R++;
    return r.slice(x, R);
  }
  let pt = 0;
  const mt = /* @__PURE__ */ new Set(), ut = /* @__PURE__ */ new Set();
  let At = 0, Ce = 0;
  function vt(x, R, H) {
    cancelAnimationFrame(At), At = 0;
    const Y = H ? 1 / 0 : performance.now() + Ib, oe = s[x[0]].from, _e = s[x[1]].to, Me = [];
    for (const cn of l.keys()) (cn < oe || cn >= _e) && Me.push(cn);
    const Ke = [];
    for (let cn = x[0]; cn <= x[1]; cn++) Ke.push(cn);
    const ot = window.innerHeight, st = (cn) => cn.top < R + ot && cn.top + cn.height > R, Ct = (cn) => st(cn) ? 0 : cn.top < R === ge ? 1 : 2;
    Ke.sort((cn, qn) => Ct(s[cn]) - Ct(s[qn]) || (ge ? qn - cn : cn - qn)), ut.clear();
    for (const cn of Ke) {
      if (!st(s[cn])) break;
      for (let qn = s[cn].from; qn < s[cn].to; qn++) ut.add(qn);
    }
    let ln = !1, ba = 0;
    const ya = !Xe(R, ot);
    for (const cn of Ke) {
      const qn = s[cn];
      if (!(!mt.size && l.has(qn.from) && l.has(qn.to - 1))) {
        if (!(ya && st(qn)) && Y < 1 / 0 && (ln = ba++ >= Nb || performance.now() > Y))
          break;
        for (let Js = qn.from; Js < qn.to && Me.length; Js++) {
          const Zs = Me.pop();
          Z(Zs, l.get(Zs), !0);
        }
        jt(qn, st(qn));
      }
    }
    for (const cn of c) cn.remove();
    for (i.push(...c.splice(0)); Me.length && !(ln ||= performance.now() > Y); ) {
      const cn = Me.pop();
      Z(cn, l.get(cn));
    }
    ln && (At = requestAnimationFrame(() => Pt())), u.length && !te && (te = requestAnimationFrame(ct));
  }
  function jt(x, R) {
    for (const H of _r(x, r, q, p))
      it(H.index, H.x, x.top + H.dy, H.w, x.height - H.dy, R);
  }
  function Pt(x = !1) {
    if (!Q || Fe) return;
    const R = window.innerHeight, H = window.scrollY, Y = H - n.offsetTop, oe = performance.now();
    if (Ae = { top: Y, vh: R }, H !== Mt) {
      ge = H > 0 && H < Mt;
      const st = Math.max(1, oe - ie);
      ne += (Math.abs(H - Mt) / st - ne) * (1 - Math.exp(-st / Bb)), Mt = se = H, ie = oe;
    } else oe - ie >= Do && (ne = 0);
    d?.paint({
      rows: s,
      items: r,
      width: q,
      look: p,
      top: Y,
      upward: ge,
      vh: R,
      whole: E,
      between: (st, Ct) => Zn(s, st, Ct)
    }), Re(Y, R), $(Y, R);
    const _e = Xe(Y, R), Me = _e ? du : ge ? Ul : fu, Ke = _e ? du : ge ? fu : Ul, ot = Zn(s, Y - R * Me, Y + R * (1 + Ke));
    if (ot) {
      if (H !== pt && (pt = H, on = ge ? Math.max(0, s[ot[0]].from - Cb) : s[ot[0]].from), clearTimeout(Ce), !x && ne >= Io && _e) {
        clearTimeout(nt), Ce = setTimeout(Pt, Do);
        return;
      }
      ne && Ne(ot, R), vt(ot, Y, x), Gt(ot, R), ne || Ne(ot, R), je(Ae);
    }
  }
  const xt = /* @__PURE__ */ new Map();
  function Gt(x, R) {
    if (d || !a.readAhead || ne < Io) return;
    const H = ge ? -1 : 1, Y = Math.min(ne * Yb, R * Kb), oe = s[ge ? x[0] : x[1]];
    for (let _e = (ge ? x[0] : x[1]) + H; s[_e] && !(Math.abs(s[_e].top - oe.top) > Y); _e += H)
      for (let Me = s[_e].from; Me < s[_e].to; Me++) {
        const { s: Ke } = r[Me];
        if (xt.has(Ke)) continue;
        const ot = new Image();
        ot.fetchPriority = "low", ot.src = As(Ke), xt.set(Ke, ot);
      }
    for (const [_e, Me] of xt) {
      if (xt.size <= Gb) break;
      Me.complete || Me.removeAttribute("src"), xt.delete(_e);
    }
  }
  let Se = -1;
  function Ee(x) {
    const R = x - x % Ms;
    return r.slice(R, R + Ms).flatMap((H) => co(p, H).map(({ s: Y }) => Y));
  }
  function Ne(x, R) {
    if (d || !a.readAhead || p === "plain") return;
    const H = ge ? x[0] : x[1];
    if (H === Se) return;
    Se = H;
    const Y = (st) => {
      const [Ct, ln] = Zn(s, Ae.top - R * st, Ae.top + R * (1 + st)) ?? x;
      return [Math.floor(s[Ct].from / Ms), Math.ceil(s[ln].to / Ms)];
    }, [oe, _e] = Y(Vb), Me = Y(Xb), Ke = Math.floor(s[H].from / Ms), ot = [];
    for (let st = oe; st < _e; st++) {
      const Ct = (st - Ke) * (ge ? -1 : 1);
      ot.push({ k: st, away: Ct < 0 ? -Ct * 2 : Ct, close: st >= Me[0] && st < Me[1] });
    }
    ot.sort((st, Ct) => st.away - Ct.away), ot.length = Math.min(ot.length, Jb), g.ahead(ot.map(({ k: st, close: Ct }) => ({ list: Ee(st * Ms), close: Ct })), ne > 0);
  }
  function Xe(x, R) {
    const H = d && Zn(s, x, x + R);
    if (!H) return !1;
    const Y = s[H[0]].from, oe = s[H[1]].to;
    let _e = 0;
    for (let Me = Y; Me < oe; Me++) d.has(r[Me].s) || _e++;
    return _e <= (oe - Y) * 0.1;
  }
  function $e(x = pe()) {
    return q <= 0 || !Q ? !1 : E - (x + window.innerHeight) < cu;
  }
  function at() {
    return a.readAhead && Q && q > 0 && !V() && r.length < Ob;
  }
  function lt() {
    at() ? Et(!0) : d ? d.load() : qt();
  }
  function qt() {
    for (let x = 0; x < uu; x++) $t();
  }
  let Ut = Promise.resolve();
  function Et(x = !1) {
    return N || V() || ee || (N = !0, Ut = gn(x)), Ut;
  }
  function Tt(x) {
    typeof x.stacks == "number" ? (F = x.stacks, j = typeof x.total == "number" ? x.total : null, O = x.stacked ?? null) : typeof x.total == "number" && (F = x.total);
  }
  function Rt(x, R) {
    P === null && (b = x.parts ?? null), be(x.photos), P = x.next, D = P === null, Tt(x), ye(V()), d?.spoil(), Pt(), d?.load(), le({ loading: !R, count: r.length, exhausted: V(), total: F, tiles: j, stacked: O });
  }
  async function Lt() {
    const x = B, R = K;
    let H = !1;
    le({ loading: !0, exhausted: !1 });
    try {
      const Y = await a.fetchPage(null);
      if (x !== B) return;
      const oe = [];
      Yo(oe, Y.photos, 0, q, Y.next === null, p, R.order, R.beside, z);
      const _e = oe.findIndex((Ke) => Ke.top > window.innerHeight - n.offsetTop), Me = Y.photos.slice(0, oe[_e < 0 ? oe.length - 1 : _e]?.to ?? 0);
      if (await Jt(Me, R.pictures), x !== B) return;
      dn(R.order, R.beside), Rt(Y, !1);
    } catch (Y) {
      if (H = !0, x !== B) return;
      dn(R.order, R.beside), le({ error: String(Y) });
    } finally {
      x === B && (N = !1, le({ loading: !1, count: r.length, exhausted: V(), total: F, tiles: j, stacked: O }), !H && !V() && $e() ? Et() : H || lt());
    }
  }
  function Jt(x, R) {
    const H = x.filter(({ s: Y }) => !d?.has(Y)).map(({ s: Y }) => {
      const oe = new Image();
      return R.push(oe), oe.fetchPriority = "high", oe.src = As(Y), oe.decode().catch(() => {
      });
    });
    return d || H.push(g.ready(x.flatMap((Y) => co(p, Y).map(({ s: oe }) => oe)))), Promise.race([Promise.all(H), new Promise((Y) => setTimeout(Y, Lb))]);
  }
  function dn(x, R) {
    K = null, Ma(), S = x, T = R;
    for (const [H, Y] of Array.from(l)) Z(H, Y);
    g.ahead([]), Se = -1, r.length = 0, w.length = 0, k = 0, b = null, a.folded?.(null, null), s.length = 0, He(), u.length = 0, h = 0, E = 0, xn = _a = null, P = null, F = null, j = null, O = null, D = !1, n.style.height = "0px", d?.spoil(), se = 0, Q && window.scrollTo(0, 0);
  }
  async function gn(x) {
    const R = B;
    let H = !1;
    le({ loading: !x, count: r.length, exhausted: V(), total: F, tiles: j, stacked: O });
    try {
      do {
        const Y = await a.fetchPage(P);
        if (R !== B) return;
        Rt(Y, x);
      } while (!V() && $e());
    } catch (Y) {
      H = !0, R === B && le({ error: String(Y) });
    } finally {
      R === B && (N = !1, le({ loading: !1, count: r.length, exhausted: V(), total: F, tiles: j, stacked: O }), H || lt());
    }
  }
  function En() {
    w.length && (va(), k = Kn(w[0]), be(w.splice(0)), ye(V()), d?.spoil(), Pt(), le({ count: r.length, exhausted: V() }), $e() ? Et() : lt());
  }
  const In = /* @__PURE__ */ new Set();
  let sn = 0, on = 0;
  function Ln(x) {
    for (let R = 0; R < r.length; R++) {
      on >= r.length && (on = 0);
      const H = x(r[on]);
      if (H) return H;
      on++;
    }
    return null;
  }
  const nn = () => Ln(({ s: x }) => In.has(x) || d?.has(x) ? null : x);
  function Zt(x) {
    const R = /* @__PURE__ */ new Set(), H = ({ s: _e }) => !R.has(_e) && !d.asked(_e), Y = (_e) => H(_e) ? _e.s : null, oe = (_e) => co(p, _e).find(H)?.s;
    for (const _e of [Y, oe])
      for (let Me; R.size < x && (Me = Ln(_e)); ) R.add(Me);
    return [...R];
  }
  async function $t() {
    if (!a.readAhead || a.sparing || sn >= uu) return;
    sn++;
    let x = 0;
    for (let R; Q && !N && x < 3 && (R = nn()) !== null; ) {
      In.add(R);
      try {
        await (await fetch(As(R), { priority: "low" })).arrayBuffer(), x = 0;
      } catch {
        x++, In.delete(R), await new Promise((H) => setTimeout(H, 1e3));
      }
    }
    sn--;
  }
  let ra = 0;
  function sa() {
    Q && (se = window.scrollY, !ra && (ra = requestAnimationFrame(() => {
      ra = 0;
      const x = pe();
      Pt(), an && We(), $e(x) && Et();
    })));
  }
  let xn = null;
  function da() {
    const x = Zn(s, pe(), pe() + window.innerHeight), R = [];
    if (x)
      for (const H of s.slice(x[0], x[1] + 1))
        for (let Y = H.from; Y < H.to; Y++)
          R.push({ id: r[Y].id, at: Y, offset: H.top - pe() });
    return R;
  }
  function rr() {
    if (xn?.y === window.scrollY) return [xn.anchor];
    const x = da(), R = x.filter((H) => H.offset >= n.offsetTop);
    return R.length ? R : x;
  }
  function Xn(x, R = null) {
    Ma(), _a = he = null;
    const H = R ?? da(), Y = !d && !x && p === y;
    y = p;
    for (const [Ke, ot] of Array.from(l))
      Y && !ot.classList.contains("backed") ? mt.add(Ke) : Z(Ke, ot);
    s.length = 0, He(), u.length = 0, h = 0, E = 0, d?.spoil();
    const oe = H.find((Ke) => Ke.offset >= n.offsetTop) ?? H[0];
    let _e = xn && xn.y === window.scrollY ? xn.anchor : oe;
    if (x) {
      x();
      const Ke = new Map(r.flatMap((st, Ct) => (st.m ?? [st]).map((ln) => [ln.id, Ct]))), ot = H.filter((st) => Ke.has(st.id)).map((st) => ({ ...st, at: Ke.get(st.id), by: Math.abs(Ke.get(st.id) - st.at) }));
      _e = ot.reduce((st, Ct) => Ct.by < st.by ? Ct : st, ot[0]);
    }
    ye(V());
    const Me = _e && s.find((Ke) => Ke.to > _e.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + n.offsetTop - _e.offset), xn = { anchor: _e, y: window.scrollY }) : xn = null, Pt(!0);
    for (const Ke of mt) Z(Ke, l.get(Ke));
    a.laid?.(), $e() && Et();
  }
  let Fe = null, _a = null;
  const Br = () => Q && d !== null && Xe(pe(), window.innerHeight);
  function Hr(x, R) {
    const H = x.rows.find((Y) => Y.to > R.at) ?? x.rows[x.rows.length - 1];
    return x.middle = R.at < 0 ? 0 : H.top + H.height / 2, x;
  }
  function Sr(x) {
    const R = -sr(x), H = Zn(x.rows, R, R + window.innerHeight) ?? [0, 0], { from: Y } = x.rows[H[0]], { to: oe } = x.rows[H[1]];
    return (_e) => Rb(fa(_e).rows, Y, oe);
  }
  function fa(x) {
    let R = Fe.views.get(x);
    if (R) return R;
    R = x === Fe.began ? { rows: s, packed: h } : { rows: [] }, R.packed ??= Yo(R.rows, r, 0, q, V(), p, S, T, x);
    const H = R.rows[R.rows.length - 1];
    return Object.assign(R, { size: x, items: r, width: q, look: p, whole: H.top + H.height + Nn }), Fe.views.set(x, Hr(R, Fe.anchor)), R;
  }
  function qr() {
    const x = window.scrollY;
    if (!Fe && _a?.y === x) return _a.anchor;
    if (x <= 0) return { at: -1, y: n.offsetTop };
    const R = (n.offsetTop + window.innerHeight) / 2, [H] = Zn(s, pe() + R, pe() + R), Y = (_e) => Math.abs(_e.x + _e.w / 2 - q / 2), { index: oe } = _r(s[H], r, q, p).reduce((_e, Me) => Y(Me) < Y(_e) ? Me : _e);
    return { at: oe, y: s[H].top + s[H].height / 2 - pe() };
  }
  function Mr(x) {
    const R = performance.now();
    if (!Fe) {
      const H = qr(), Y = n.offsetTop;
      Fe = {
        began: z,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: H,
        size: z,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: R,
        head: Y,
        foot: document.documentElement.scrollHeight - Y - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Ur)
      }, Fe.a = fa(z), clearTimeout(Ce), clearTimeout(nt), cancelAnimationFrame(At);
    }
    Fe.dragged = R - Fe.since < hu, Fe.since = R, A = x, z = Cs(x);
  }
  const sr = (x) => Tb({
    middle: x.middle,
    y: Fe.anchor.y,
    whole: x.whole,
    head: Fe.head,
    foot: V() ? Fe.foot : 1 / 0,
    vh: window.innerHeight
  });
  function _s(x) {
    const R = Fe.dragged && x - Fe.since < hu;
    let H = R ? A : z;
    if (Fe.b && !R) {
      const { a: { size: Y }, b: { size: oe } } = Fe;
      if (H > Math.min(Y, oe) && H < Math.max(Y, oe)) {
        const _e = Sr(Fe.a);
        H = lu(_e(z), _e(Y), _e(oe)) < 0.5 ? Y : oe;
      }
    }
    for (Object.assign(Fe, Mb(Fe, H, Math.min(40, x - Fe.then), R), { then: x }); ; ) {
      if (!Fe.b) {
        const { size: oe, a: _e } = Fe;
        if (oe === _e.size) return 0;
        const Me = oe > _e.size ? Math.max(oe, H) : Math.min(oe, H), Ke = ou(_e.size, Me, R ? Sr(_e) : null);
        if (Ke === null) return 0;
        Fe.b = fa(Ke);
      }
      const Y = lu(Fe.size, Fe.a.size, Fe.b.size);
      if (Y > 0 && Y < 1) return Y;
      Y >= 1 && (Fe.a = Fe.b), Fe.b = null;
    }
  }
  function Ur() {
    const x = performance.now(), R = window.innerHeight, H = window.scrollY;
    if (Math.abs(H - Fe.y) > R) {
      Fe.anchor = qr();
      for (const Ct of Fe.views.values()) Hr(Ct, Fe.anchor);
      Fe.near = Fe.ahead = null;
    } else H !== Fe.y && (Fe.anchor = { ...Fe.anchor, y: Fe.anchor.y - (H - Fe.y) });
    Fe.y = H;
    const Y = _s(x), { a: oe } = Fe, _e = Fe.b ?? oe, Me = [oe, _e].map(sr), Ke = (Ct) => Ct?.a === oe && Ct.b === _e && Ct.spans.every(([ln, ba], ya) => -Me[ya] >= ln && R - Me[ya] <= ba);
    Ke(Fe.near) ? Fe.b && Yr(R) : (Fe.near = Ke(Fe.ahead) ? Fe.ahead : Wr(oe, _e, R), Fe.ahead = null, or(Fe.near, R), Vs());
    const { near: ot } = Fe, st = H - Fe.head;
    n.classList.add("zooming"), d.glide(ot, Me.map((Ct, ln) => Ct + ot.down[ln]), Y, { width: q, top: st, vh: R }), Ya(Me, Y, st), !Fe.b && Fe.size === z && x - Fe.since > qb ? Gr() : Fe.frame = requestAnimationFrame(Ur);
  }
  function Wr(x, R, H) {
    const Y = H * 0.4, oe = [x, R].map(sr).map((Ke) => [-Ke - Y, H - Ke + Y]), _e = Ab(x, R, oe[0], oe[1]), Me = Kr(R, 1, _e);
    return x !== R && Me.push(...Kr(x, 0, _e)), { a: x, b: R, near: _e, items: r, look: p, down: oe.map(([Ke]) => Ke), spans: oe, signs: Me };
  }
  function or(x, R) {
    const [{ down: H }, Y] = [x, R / 2 + R * 0.4], oe = [];
    for (const { index: _e, a: Me, b: Ke } of x.near)
      _i(Math.max(Me.w, Me.h, Ke.w, Ke.h) * devicePixelRatio) && oe.push({ s: r[_e].s, away: Math.abs(Ke.y + Ke.h / 2 - H[1] - Y) });
    he = null, d.want(oe.sort((_e, Me) => _e.away - Me.away).map(({ s: _e }) => _e));
  }
  function Yr(x) {
    if (Fe.ahead) return;
    const { a: R, b: H } = Fe, Y = H.size > R.size ? 1 / 0 : 0;
    let oe = !1;
    const _e = Sr(H), Me = ou(H.size, Y, (Ke) => Fe.views.has(Ke) ? _e(Ke) : oe ? Y : (oe = !0, _e(Ke)));
    Me !== null && !oe && (Fe.ahead = Wr(H, fa(Me), x));
  }
  function Vs() {
    for (const { el: x } of Fe.signs) x.remove();
    Fe.signs = Fe.near.signs, n.append(...Fe.signs.map(({ el: x }) => x));
  }
  function Kr(x, R, H) {
    const Y = /* @__PURE__ */ new Map();
    for (const ot of H)
      (R ? ot.only >= 0 : ot.only < 0) && Y.set(ot.index, ot);
    const oe = [];
    if (!Y.size) return oe;
    const _e = Math.max(...Y.keys()), Me = Math.min(...Y.keys()), Ke = x.rows.filter((ot) => ot.to > Me && ot.from <= _e);
    for (const ot of Ke.flatMap((st) => Ll(st, r, q, p))) {
      const st = Y.get(ot.at);
      if (!st) continue;
      const Ct = a.makeHead();
      Ct.classList.add("adrift"), ke(Ct, ot);
      const ln = R ? st.b : st.a;
      ot.part && (Ct.style.width = ot.w + "px"), oe.push({ el: Ct, box: st, right: ot.x - ln.x, down: ot.top - ln.top });
    }
    return oe;
  }
  function Ya(x, R, H) {
    for (const { el: Y, box: oe, right: _e, down: Me } of Fe.signs) {
      const Ke = oe.a.top + x[0], ot = oe.a.x + (oe.b.x - oe.a.x) * R + _e, st = Ke + (oe.b.top + x[1] - Ke) * R + Me + H;
      Y.style.transform = "translate(" + ot.toFixed(2) + "px," + st.toFixed(2) + "px)", oe.only && (Y.style.opacity = Eb(oe.only, R).toFixed(3));
    }
  }
  function Ma() {
    if (Fe) {
      cancelAnimationFrame(Fe.frame);
      for (const { el: x } of Fe.signs) x.remove();
      Fe = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function Gr() {
    const { a: x, anchor: R } = Fe, H = Math.round(Fe.head - sr(x));
    if (Ma(), x.rows !== s) {
      for (const [Y, oe] of Array.from(l)) Z(Y, oe);
      He(), u.length = 0, s.length = 0;
      for (const Y of x.rows) {
        s.push(Y);
        for (const oe of Ll(Y, r, q, p)) o.push(oe);
      }
      h = x.packed, E = x.whole, ye(V());
    }
    if (xn = null, !Q) {
      se = H;
      return;
    }
    window.scrollY !== H && window.scrollTo(0, H), Mt = se = window.scrollY, ie = performance.now(), ne = 0, _a = { anchor: R, y: window.scrollY }, Pt(), a.laid?.(), $e() && Et();
  }
  function va() {
    Fe && (Fe.a = fa(z), Gr());
  }
  async function Er() {
    const x = ++B;
    N = !0, le({ loading: !0 });
    const R = () => {
      if (!a.readAhead) return r.length;
      const Ke = Zn(s, pe(), pe() + window.innerHeight * (1 + Ul));
      return Ke ? s[Ke[1]].to : 0;
    }, H = [], Y = /* @__PURE__ */ new Map(), oe = () => {
      if (!ee || window.scrollY <= 0) return H.length >= R();
      const Ke = rr(), ot = Ke.filter((st) => Y.has(st.id)).map((st) => Y.get(st.id));
      return ot.length * 2 > Ke.length && H.length >= Math.max(...ot) + 2 * da().length;
    };
    let _e = null, Me = !1;
    try {
      do {
        const ot = await a.fetchPage(_e);
        if (x !== B) return;
        _e === null && (b = ot.parts ?? null);
        for (const st of ot.photos) {
          if (ee) for (const Ct of st.m ?? [st]) Y.set(Ct.id, H.length);
          H.push(st);
        }
        _e = ot.next, Tt(ot);
      } while (_e !== null && !oe());
      const Ke = ee ? rr() : null;
      ee = !1, N = !1, P = _e, D = _e === null, Xn(() => {
        r.length = 0, w.length = 0, be(H);
      }, Ke);
    } catch (Ke) {
      Me = !0, x === B && le({ error: String(Ke) });
    } finally {
      x === B && (Me && (N = !1), le({ loading: !1, count: r.length, exhausted: V(), total: F, tiles: j, stacked: O }), Me || lt());
    }
  }
  function Vr() {
    if (!Q) return;
    const x = n.clientWidth;
    x === q || x <= 0 || (q = x, Xn());
  }
  let Xr = !1, an = null, Da = 0, ea = null, Ka = !1;
  function ae(x, R) {
    const H = n.getBoundingClientRect();
    return { x: x - H.left, y: R - H.top };
  }
  function ze(x) {
    ea || (ea = document.createElement("div"), ea.className = "marquee", n.appendChild(ea)), ea.hidden = !1, ea.style.width = x.right - x.left + "px", ea.style.height = x.bottom - x.top + "px", ea.style.transform = "translate(" + x.left + "px," + x.top + "px)";
  }
  function We() {
    if (!an) return;
    const { x, y: R } = ae(an.cx, an.cy);
    if (!an.live) {
      if (Math.abs(x - an.ax) < vu && Math.abs(R - an.ay) < vu) return;
      an.live = !0, a.sweepStart(an.index === null ? null : r[an.index], an.index);
    }
    const H = {
      left: Math.min(an.ax, x),
      right: Math.max(an.ax, x),
      top: Math.min(an.ay, R),
      bottom: Math.max(an.ay, R)
    };
    ze(H), a.sweepMove(Cl(s, r, q, H, p).map((Y) => r[Y]));
  }
  function St(x) {
    if (va(), Ka = !1, !Xr || x.button !== 0 || x.shiftKey) return;
    const { x: R, y: H } = ae(x.clientX, x.clientY), oe = Cl(s, r, q, { left: R, top: H, right: R, bottom: H }, p);
    an = {
      ax: R,
      ay: H,
      cx: x.clientX,
      cy: x.clientY,
      index: oe.length ? oe[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ft), window.addEventListener("pointerup", Vt), window.addEventListener("pointercancel", Vt);
  }
  function Ft(x) {
    an && (an.cx = x.clientX, an.cy = x.clientY, !Da && (Da = requestAnimationFrame(() => {
      Da = 0, We();
    })));
  }
  function Vt(x) {
    if (!an) return;
    window.removeEventListener("pointermove", Ft), window.removeEventListener("pointerup", Vt), window.removeEventListener("pointercancel", Vt), cancelAnimationFrame(Da), Da = 0, an.cx = x.clientX, an.cy = x.clientY, We();
    const R = an.live;
    an = null, ea && (ea.hidden = !0), R && (Ka = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", St);
  function fn(x) {
    const R = x.target.closest(".tile");
    if (R || !d) return R;
    const { x: H, y: Y } = ae(x.clientX, x.clientY), [oe] = Cl(s, r, q, { left: H, top: Y, right: H, bottom: Y }, p);
    return oe === void 0 ? null : (Pt(!0), l.get(oe) ?? null);
  }
  function Bn(x) {
    if (Ka) {
      Ka = !1;
      return;
    }
    const R = x.target.closest(".day");
    if (R) {
      a.head(o[Number(R.dataset.head)], x);
      return;
    }
    const H = fn(x);
    if (!H || !n.contains(H)) return;
    const Y = Number(H.dataset.index), oe = r[Y];
    oe && a.activate && a.activate(oe, x, H, Y);
  }
  n.addEventListener("click", Bn);
  let lr = null;
  const Jr = matchMedia("(prefers-reduced-motion: reduce)");
  function ha(x) {
    const R = An.get(x.target.closest(".tile"));
    for (const Y of R?.cards ?? []) Y.classList.remove("prompt");
    const H = x.type === "pointerover" && x.pointerType === "mouse" && !Jr.matches ? R?.deck : null;
    H !== lr && (lr?.open(!1), H?.open(!0), lr = H);
  }
  n.addEventListener("pointerover", ha), n.addEventListener("pointerleave", ha);
  const pn = new MutationObserver(g.redraw);
  pn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function Mn(x) {
    const R = a.menu && fn(x);
    if (!R) return;
    const H = Number(R.dataset.index);
    r[H] && a.menu(r[H], x, R, H);
  }
  n.addEventListener("contextmenu", Mn), window.addEventListener("scroll", sa, { passive: !0 });
  let Hn = 0;
  const ir = new ResizeObserver(() => {
    clearTimeout(Hn), Hn = setTimeout(Vr, 100);
  });
  ir.observe(n);
  const Zr = new IntersectionObserver(
    (x) => {
      Q && x.some((R) => R.isIntersecting) && Et();
    },
    { rootMargin: "0px 0px " + cu + "px 0px" }
  );
  Zr.observe(t);
  let Xs = 3, Tr = 0;
  function Ea() {
    !a.readAhead || a.sparing || Xs-- <= 0 || (he = null, d = hb(n, {
      next: (x) => Q ? Zt(x) : [],
      colour: Be,
      arrived: () => {
        d.freshen() && Pt();
      },
      idle: qt,
      lost: () => {
        d = null, Ma(), Xn(), lt(), Tr = setTimeout(() => {
          Ea(), lt();
        }, Db);
      }
    }));
  }
  return q = n.clientWidth, Et(), Ea(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(x = null, R = !1) {
      B++, ee = !1;
      for (const H of K?.pictures ?? []) H.complete || H.removeAttribute("src");
      if (a.readAhead && r.length) {
        K = { order: x, beside: R, pictures: [] }, N = !0, Ut = Lt();
        return;
      }
      N = !1, dn(x, R), Pt(), Et();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(x) {
      const R = typeof x == "number" ? x : null;
      R !== F && (F = R, ve(), le({ total: F }));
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
    setLook(x, R = A, H = S, Y = T) {
      K && (Object.assign(K, { order: H, beside: Y }), [H, Y] = [S, T]);
      const oe = x === p && H === S && Y === T;
      if (!(oe && R === A)) {
        if (oe && (Fe || Br())) {
          Mr(R);
          return;
        }
        p = x, A = R, z = Cs(R), S = H, T = Y, q = n.clientWidth, Xn(), lt();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(x) {
      x !== Q && (Q = x, va(), clearTimeout(nt), x && (window.scrollTo(0, se), Vr(), Pt(!0), G ? this.refresh() : $e() ? Et() : lt()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return G = !Q, G ? Promise.resolve() : (K ? this.reset(K.order, K.beside) : Ut = Er(), Ut);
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
          En();
          continue;
        }
        if (D) return -1;
        const Y = r.length;
        if (await Et(), r.length === Y) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(x) {
      Fe && (va(), Pt(!0));
      const R = l.get(x);
      R && (R.classList.add("found"), setTimeout(() => R.classList.remove("found"), Hb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(x) {
      for (va(); x >= h && !V(); ) {
        const oe = h;
        if (await Et(), h === oe) break;
      }
      const R = s.find((oe) => oe.to > x);
      if (!R) return null;
      const H = Math.max(0, (window.innerHeight - R.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + R.top - H)), Pt(!0);
      const Y = l.get(x);
      return Y ? { item: r[x], tile: Y } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: va,
    unfold: En,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(x) {
      l.get(x)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(x) {
      Xr = x;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(x) {
      const R = B, H = Fr(r, x, S);
      let Y = x;
      for (; !hi(r, Y, S); ) Y--;
      for (; ; ) {
        const oe = tt(Y), _e = r.length;
        if (V() || Y + oe.length < _e - Yi) return { from: Y, day: H, items: oe };
        if (await Et(), R !== B || r.length === _e) return { from: x, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(x, R) {
      return r.slice(Math.min(x, R), Math.max(x, R) + 1);
    },
    destroy() {
      B++, Q = !1, n.removeEventListener("click", Bn), n.removeEventListener("pointerover", ha), n.removeEventListener("pointerleave", ha), pn.disconnect(), g.destroy(), n.removeEventListener("contextmenu", Mn), clearTimeout(nt), n.removeEventListener("pointerdown", St), window.removeEventListener("pointermove", Ft), window.removeEventListener("pointerup", Vt), window.removeEventListener("pointercancel", Vt), window.removeEventListener("scroll", sa), ir.disconnect(), Zr.disconnect(), clearTimeout(Hn), clearTimeout(Ce), clearTimeout(Tr), cancelAnimationFrame(At), cancelAnimationFrame(te), Ma(), d?.destroy(), cancelAnimationFrame(Da), ea?.remove();
    }
  };
}
var ty = /* @__PURE__ */ M("<small> </small>"), ny = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), ay = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function wu(n, t) {
  It(t, !0);
  let a = re(t, "key", 3, ""), r = re(t, "grouped", 3, ""), s = re(t, "total", 3, null), o = re(t, "triage", 3, !1), l = re(t, "look", 3, "plain"), i = re(t, "tall", 3, Gs), c = re(t, "active", 3, !0), u = re(t, "dated", 3, null), d = re(t, "dates", 3, "above"), g = re(t, "excludedDirs", 19, () => []), h = re(t, "selecting", 3, !1), w = re(t, "selectedKeys", 19, () => []), k = re(t, "onActivate", 3, () => {
  }), b = re(t, "onMenu", 3, null), p = re(t, "onDay", 3, () => {
  }), y = re(t, "onOverride", 3, async () => null), S = re(t, "onExcludeFolder", 3, () => {
  }), T = re(t, "onState", 3, () => {
  }), A = re(t, "onSweepStart", 3, () => {
  }), z = re(t, "onSweepMove", 3, () => {
  }), E = re(t, "onSweepEnd", 3, () => {
  }), P = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(null), j = /* @__PURE__ */ J(null), O = null, D = "", N = "";
  const q = /* @__PURE__ */ U(() => new Set(w())), B = { null: "exclude", exclude: "include", include: "clear" };
  function te($) {
    const ke = $.toLowerCase().startsWith(qs.toLowerCase()) ? $.slice(qs.length + 1) : $;
    return ke.length > 64 ? "…" + ke.slice(-64) : ke;
  }
  function le($) {
    const ke = document.createElement("div");
    ke.className = "tile-path", $.appendChild(ke);
    const He = document.createElement("button");
    He.className = "chip", He.type = "button", $.appendChild(He);
    const tt = document.createElement("button");
    tt.className = "dirchip", tt.type = "button", tt.textContent = "Exclude folder", $.appendChild(tt);
  }
  function Q($, ke) {
    const He = $.querySelector(".tile-path");
    He && (He.textContent = ke.p ? te(ke.p) : "");
    const tt = $.querySelector(".dirchip");
    if (tt) {
      const mt = Id(ke.p ?? ""), ut = mt !== "" && Ui(g(), mt);
      tt.hidden = mt === "", tt.disabled = ut, tt.dataset.state = ut ? "exclude" : "none", tt.title = ut ? `Already excluded: ${mt}` : `Exclude everything in ${mt}, subfolders too`;
    }
    const pt = $.querySelector(".chip");
    pt && (pt.dataset.state = ke.o || "none", pt.textContent = ke.o === "exclude" ? "Excluded" : ke.o === "include" ? "Kept" : "Exclude this file", pt.title = ke.o === "exclude" ? "You excluded this file. Click to keep it" : ke.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const se = /* @__PURE__ */ U(() => d() === "off" ? null : u()), ge = /* @__PURE__ */ U(() => d() === "beside"), G = B_();
  let K = !0, ee = !1;
  function V() {
    if (K && e(P).clientWidth > 0) {
      const $ = Cs(i());
      G.update(O.itemsBetween(0, 1 / 0), e(P).clientWidth, l(), ee, e(se), e(ge), $), K = !1;
    }
    return G;
  }
  const be = ($) => c() ? V().dayAt($) : void 0;
  let ye = /* @__PURE__ */ J(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ue() {
    K = !0, e(se) && requestIdleCallback(() => {
      e(P) && e(se) && m(ye, V() && ee ? G.months() : []);
    });
  }
  let ve = null;
  function pe($) {
    const ke = $.target.closest(".tile");
    if (!ke || $.ctrlKey || $.altKey || $.metaKey) return;
    const He = Number(ke.dataset.index);
    if ($.key === "Tab" && $.shiftKey) {
      e(j).tabIndex = -1, setTimeout(() => e(j).tabIndex = 0);
      return;
    }
    if ($.key === "Enter" || $.key === " " && h()) {
      $.preventDefault(), $.repeat || k()(O.at(He).item, ke, He, $.shiftKey);
      return;
    }
    const tt = V().step(He, $.key, window.innerHeight - e(P).offsetTop, ve);
    tt && ($.preventDefault(), ve = tt.goal, tt.at !== He && qe(tt.at));
  }
  async function qe($) {
    Z($), O.at($).tile || await O.walkTo($), O.focus($);
  }
  function Z($) {
    const { top: ke, height: He, lead: tt } = G.rowOf($), pt = ke - tt, mt = He + tt, ut = h() ? 78 : 14, At = pt + mt + e(P).offsetTop + ut - window.innerHeight;
    window.scrollY > pt ? window.scrollTo(0, pt) : window.scrollY < At && window.scrollTo(0, At);
  }
  function we() {
    O.finishZoom();
    const $ = V().firstBelow(window.scrollY);
    $ >= 0 && qe($);
  }
  function ce($) {
    const ke = $.target.closest(".tile"), He = ke && O.at(Number(ke.dataset.index)).item;
    if (!He) return;
    const tt = He.d ? wr(He.d) : "No date";
    ke.setAttribute("role", "button"), ke.setAttribute("aria-label", He.n > 1 ? `${tt}, stack of ${He.n}` : tt);
  }
  function me() {
    e(j).tabIndex = 0, e(j).addEventListener("focus", we), e(P).addEventListener("keydown", pe), e(P).addEventListener("pointerdown", () => ve = null), e(P).addEventListener("focusin", ce);
  }
  function Je($) {
    const ke = document.createElement("span");
    ke.className = "tick", $.appendChild(ke);
  }
  function et($, ke) {
    $.dataset.selected = e(q).has(ll(ke)) ? "on" : "off";
  }
  function De() {
    const $ = document.createElement("div");
    $.className = "day", $.setAttribute("role", "heading"), $.setAttribute("aria-level", "2");
    const ke = document.createElement("button");
    ke.type = "button", ke.className = "day-name", ke.tabIndex = -1;
    const He = document.createElement("button");
    return He.type = "button", He.className = "day-all", He.tabIndex = -1, $.append(ke, He), $;
  }
  function Oe($, ke, He, tt) {
    const pt = Og(ke, He);
    $.replaceChildren(...["date", "weekday", "month", "year"].map((mt) => {
      const ut = document.createElement("span");
      return ut.className = mt, ut.textContent = pt[mt], ut;
    })), $.classList.toggle("first", He), $.classList.toggle("leads", tt);
  }
  let Ze = /* @__PURE__ */ J(
    null
    // the next part that is folded away
  ), Te = /* @__PURE__ */ J(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function Ye($, ke) {
    const He = e(Te).find((mt) => mt.t === ke), tt = document.createElement("strong");
    tt.textContent = He?.title ?? "";
    const pt = document.createElement("span");
    pt.textContent = He?.about ?? "", $.replaceChildren(tt, ` ${He?.photos.toLocaleString() ?? ""}`, pt), $.title = "";
  }
  function rt($, { day: ke, month: He, w: tt, beside: pt, leads: mt, part: ut = 0 }, At) {
    $.classList.toggle("beside", pt === !0), $.classList.toggle("part", ut > 0);
    const [Ce, vt] = $.children;
    if (Ce.disabled = ut > 0, ut) return Ye(Ce, ut);
    pt ? Oe(Ce, ke, He, mt) : Ce.replaceChildren(...Lg(ke, He, tt).flatMap(([Gt, Se], Ee) => {
      const Ne = document.createElement("strong");
      return Ne.textContent = Gt, [Ee ? " · " : "", Ne, Se && " " + Se];
    }));
    const jt = ke ? wr(ke) : "No date";
    Ce.title = h() || !ke ? "" : `See only ${jt}`;
    const Pt = h() ? At.filter((Gt) => e(q).has(ll(Gt))).length : 0, xt = Pt ? Pt === At.length ? "all" : "some" : "none";
    vt.dataset.state = xt, vt.title = xt === "all" ? "Deselect the whole day" : "Select the whole day", vt.setAttribute("aria-label", `Select the whole day, ${jt}`), vt.setAttribute("aria-pressed", xt === "some" ? "mixed" : String(xt === "all"));
  }
  yn(() => (O = ey(e(P), e(F), {
    fetchPage: ($) => t.fetchPage($),
    thumbHash: qi,
    average: up,
    readAhead: !o(),
    sparing: wn,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? le : Je,
    fill: o() ? Q : et,
    look: _n(() => l()),
    tall: _n(() => i()),
    order: _n(() => e(se)),
    beside: _n(() => e(ge)),
    folded: ($, ke) => {
      m(Ze, $, !0), m(Te, ke ?? []);
    },
    makeHead: De,
    fillHead: rt,
    head: ({ day: $, at: ke, part: He }, tt) => {
      !He && tt.target.closest(".day-all, .day-name") && p()($, ke);
    },
    laid: ue,
    menu: b() ? ($, ke, He, tt) => {
      ke.preventDefault(), b()($, He, tt, ke.clientX, ke.clientY);
    } : null,
    onState: ($) => {
      ee = $.exhausted ?? ee, ue(), T()($);
    },
    sweepStart: ($, ke) => A()($, ke),
    sweepMove: ($) => z()($),
    sweepEnd: () => E()(),
    activate: async ($, ke, He, tt) => {
      if (ke.target.closest(".dirchip")) {
        S()($);
        return;
      }
      if (!ke.target.closest(".chip")) {
        k()($, He, tt, ke.shiftKey);
        return;
      }
      const pt = B[$.o ?? "null"];
      $.o = await y()($, pt), Q(He, $);
    }
  }), D = a(), N = r(), O.setSweeping(h()), O.setActive(c()), o() || me(), () => O?.destroy())), zt(() => {
    O?.setSweeping(h());
  }), zt(() => {
    const $ = a(), ke = r(), He = s(), tt = c(), pt = l(), mt = i(), ut = e(se), At = e(ge);
    O && (O.setActive(tt), tt && (K = !0, $ !== D ? (D = $, m(ye, []), O.setLook(pt, mt), O.reset(ut, At)) : (O.setLook(pt, mt, ut, At), ke !== N && O.regroup()), N = ke, He !== null && O.setTotal(He)));
  });
  function wt() {
    O?.finishZoom();
  }
  function Ie($) {
    return O?.walkTo($);
  }
  function Qe() {
    return O?.refresh();
  }
  function he($) {
    return O?.at($);
  }
  function xe($) {
    O?.focus($);
  }
  async function Re($) {
    return await O?.indexOf($) ?? -1;
  }
  function Ue($) {
    O?.flash($);
  }
  function nt($, ke) {
    return O?.itemsBetween($, ke) ?? [];
  }
  async function _t($) {
    return await O?.dayAround($) ?? { from: $, day: null, items: [] };
  }
  let Mt = "";
  zt(() => {
    const $ = g().join(`
`);
    !O || $ === Mt || (Mt = $, O.refill());
  });
  let ie = null, ne = !1;
  zt(() => {
    const $ = w(), ke = h();
    !O || $ === ie && ke === ne || (ie = $, ne = ke, O.refill());
  });
  var Ae = {
    finishZoom: wt,
    walkTo: Ie,
    refresh: Qe,
    tileAt: he,
    focusTile: xe,
    indexOf: Re,
    flash: Ue,
    itemsBetween: nt,
    dayAround: _t
  }, je = ay();
  Ot("resize", bn, () => K = !0);
  var it = Ge(je);
  {
    var yt = ($) => {
      {
        let ke = /* @__PURE__ */ U(() => !c());
        K_($, {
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
    W(it, ($) => {
      e(se) && $(yt);
    });
  }
  var Be = v(it, 2);
  Vn(Be, ($) => m(j, $), () => e(j));
  var Le = v(Be, 2);
  let ct;
  var ht = f(Le);
  Vn(ht, ($) => m(F, $), () => e(F)), Vn(Le, ($) => m(P, $), () => e(P));
  var kt = v(Le, 2);
  {
    var gt = ($) => {
      const ke = /* @__PURE__ */ U(() => e(Te).find((xt) => xt.t === e(Ze))), He = /* @__PURE__ */ U(() => e(Te).filter((xt) => xt.t > e(Ze)));
      var tt = ny(), pt = f(tt), mt = f(pt), ut = v(mt), At = f(ut), Ce = v(pt, 2), vt = f(Ce), jt = v(Ce, 2);
      {
        var Pt = (xt) => {
          var Gt = ty(), Se = f(Gt);
          I((Ee) => C(Se, `Then ${Ee ?? ""}`), [
            () => e(He).map((Ee) => `${Ee.photos.toLocaleString()} ${Ee.title.toLowerCase()}`).join(", ")
          ]), _(xt, Gt);
        };
        W(jt, (xt) => {
          e(He).length && xt(Pt);
        });
      }
      I(
        (xt, Gt) => {
          C(mt, `Show ${xt ?? ""} more: `), C(At, Gt), C(vt, e(ke)?.about);
        },
        [
          () => e(ke)?.photos.toLocaleString(),
          () => e(ke)?.title.toLowerCase()
        ]
      ), X("click", pt, () => O.unfold()), _($, tt);
    };
    W(kt, ($) => {
      e(Ze) !== null && c() && $(gt);
    });
  }
  return I(() => {
    fe(Be, "hidden", !c()), ct = Ve(Le, 1, "canvas", null, ct, { selecting: h() }), fe(Le, "hidden", !c());
  }), _(n, je), Dt(Ae);
}
Bt(["click"]);
const pf = "photos.stack", _u = { on: !0, level: null };
function ry(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ..._u };
  }
  return t === null || typeof t != "object" ? { ..._u } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function sy() {
  return ry(localStorage.getItem(pf));
}
function bu({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(pf, JSON.stringify(a)), a;
}
function oy(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function Wl(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var ly = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), iy = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), cy = /* @__PURE__ */ $n('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), uy = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), dy = /* @__PURE__ */ $n('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), fy = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), vy = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), hy = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), gy = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function py(n, t) {
  It(t, !0);
  let a = re(t, "rows", 19, () => []), r = re(t, "rules", 19, () => []), s = re(t, "root", 3, null), o = re(t, "picked", 3, null), l = re(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ U(() => t.screen.rule !== !1);
  function c(k) {
    const b = t.screen.id === 0 && r().find((p) => p.predicate === k.key)?.term;
    return b ? al(b) : t.screen.label ? t.screen.label(k) : k.key;
  }
  const u = /* @__PURE__ */ U(() => new Map(a().map((k) => [
    k.key,
    t.screen.rule === !1 ? null : Dd(r(), t.screen.toRule(k, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var g = na(), h = Ge(g);
  {
    var w = (k) => {
      var b = gy(), p = f(b), y = f(p), S = f(y);
      {
        var T = (j) => {
          var O = ly();
          _(j, O);
        };
        W(S, (j) => {
          e(i) && j(T);
        });
      }
      var A = v(S), z = f(A), E = v(A, 3);
      {
        var P = (j) => {
          var O = iy(), D = f(O);
          I(() => C(D, t.screen.heading[1])), _(j, O);
        };
        W(E, (j) => {
          t.screen.heading[1] && j(P);
        });
      }
      var F = v(p);
      bt(F, 21, a, Ba, (j, O, D) => {
        const N = /* @__PURE__ */ U(() => e(u).get(e(O).key));
        var q = hy();
        let B;
        var te = f(q);
        {
          var le = (Z) => {
            const we = /* @__PURE__ */ U(() => l().has(e(O).key));
            var ce = uy(), me = f(ce);
            let Je;
            var et = f(me);
            {
              var De = (Oe) => {
                var Ze = cy();
                _(Oe, Ze);
              };
              W(et, (Oe) => {
                e(we) && Oe(De);
              });
            }
            I(
              (Oe) => {
                Je = Ve(me, 1, "check svelte-1v3p82v", null, Je, { on: e(we) }), fe(me, "aria-checked", e(we)), fe(me, "aria-label", `Tick ${Oe ?? ""}`);
              },
              [() => c(e(O))]
            ), X("click", me, (Oe) => {
              Oe.stopPropagation(), t.oncheck(e(O), D, Oe.shiftKey);
            }), _(Z, ce);
          };
          W(te, (Z) => {
            e(i) && Z(le);
          });
        }
        var Q = v(te), se = f(Q), ge = f(se);
        {
          var G = (Z) => {
            var we = dy(), ce = f(we);
            I(() => {
              fe(we, "aria-label", d[e(N)]), fe(ce, "d", e(N) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), _(Z, we);
          };
          W(ge, (Z) => {
            e(N) && Z(G);
          });
        }
        var K = v(se, 2);
        {
          var ee = (Z) => {
            var we = fy(), ce = f(we);
            I(
              (me) => {
                fe(we, "aria-pressed", o() === e(O).key), C(ce, me);
              },
              [() => c(e(O))]
            ), _(Z, we);
          }, V = (Z) => {
            var we = hn();
            I((ce) => C(we, ce), [() => c(e(O))]), _(Z, we);
          };
          W(K, (Z) => {
            t.screen.sheet !== !1 ? Z(ee) : Z(V, -1);
          });
        }
        var be = v(Q), ye = f(be), ue = v(be), ve = f(ue), pe = v(ue);
        {
          var qe = (Z) => {
            var we = vy(), ce = f(we);
            I(() => C(ce, e(O).detail ?? "")), _(Z, we);
          };
          W(pe, (Z) => {
            t.screen.heading[1] && Z(qe);
          });
        }
        I(
          (Z, we) => {
            B = Ve(q, 1, "svelte-1v3p82v", null, B, {
              picked: o() === e(O).key,
              clickable: t.screen.sheet !== !1
            }), Ve(se, 1, `mark ${e(N) ?? "" ?? ""}`, "svelte-1v3p82v"), fe(se, "title", d[e(N)] ?? ""), C(ye, Z), C(ve, we);
          },
          [() => ft(e(O).paths), () => aa(e(O).bytes)]
        ), X("click", q, () => t.onpick(e(O))), _(j, q);
      }), I(() => C(z, t.screen.heading[0] ?? "")), _(k, b);
    };
    W(h, (k) => {
      a().length && k(w);
    });
  }
  _(n, g), Dt();
}
Bt(["click"]);
var my = /* @__PURE__ */ $n('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), wy = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), _y = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), by = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function yu(n, t) {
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
  yn(() => (c(), i));
  var u = by();
  let d;
  var g = f(u);
  {
    var h = (T) => {
      var A = my();
      _(T, A);
    };
    W(g, (T) => {
      a() && T(h);
    });
  }
  var w = v(g, 2), k = f(w), b = v(w, 2);
  {
    var p = (T) => {
      var A = wy(), z = f(A);
      I(() => C(z, r().label)), X("click", A, () => {
        r().run(), s()();
      }), _(T, A);
    };
    W(b, (T) => {
      r() && T(p);
    });
  }
  var y = v(b, 2);
  {
    var S = (T) => {
      var A = _y();
      X("click", A, () => s()()), _(T, A);
    };
    W(y, (T) => {
      a() && T(S);
    });
  }
  zn(u, (T) => On?.(T)), I(() => {
    d = Ve(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), C(k, t.text);
  }), Ot("pointerenter", u, i), Ot("pointerleave", u, c), X("focusin", u, i), X("focusout", u, c), Sa(1, u, () => Hs, () => ({ duration: 180 })), Sa(2, u, () => Hs, () => ({ duration: 120 })), _(n, u), Dt();
}
Bt(["focusin", "focusout", "click"]);
var yy = /* @__PURE__ */ $n('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), xy = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), ky = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), Sy = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), My = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), Ey = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Ty = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Ay = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), Ry = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Py = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), zy = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Oy(n, t) {
  It(t, !0);
  let a = re(t, "version", 3, 0), r = re(t, "excludedDirs", 19, () => []), s = re(t, "picked", 3, null), o = re(t, "busy", 3, !1), l = /* @__PURE__ */ J(Ht(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ J(Ht(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ J(Ht(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ J(Ht(/* @__PURE__ */ new Set()));
  async function d(y) {
    m(c, new Set(e(c)).add(y), !0);
    const S = await t.onload(y), T = new Map(e(l)), A = new Set(e(u));
    S ? (T.set(y, S), A.delete(y)) : A.add(y), m(l, T, !0), m(u, A, !0), m(c, new Set([...e(c)].filter((z) => z !== y)), !0);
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
  const w = /* @__PURE__ */ U(() => {
    const y = [], S = (E, P, F, j, O, D) => {
      const N = e(l).get(E), q = e(i).has(E);
      if (y.push({
        key: E,
        name: P,
        depth: F,
        paths: j,
        bytes: O,
        deeper: D,
        expanded: q,
        here: N?.here ?? null,
        truncated: !!N?.truncated,
        loading: e(c).has(E),
        failed: e(u).has(E),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ui(r(), E)
      }), !(!q || !N))
        for (const B of N.children)
          S(B.path, B.name, F + 1, B.paths, B.bytes, B.deeper);
    }, T = e(l).get(t.root), A = T ? T.children.reduce((E, P) => E + P.paths, 0) + T.here.paths : 0, z = T ? T.children.reduce((E, P) => E + P.bytes, 0) + T.here.bytes : 0;
    return S(t.root, t.root, 0, A, z, !0), y;
  }), k = 8;
  var b = zy(), p = v(f(b), 2);
  bt(p, 17, () => e(w), (y) => y.key, (y, S) => {
    var T = Py(), A = Ge(T);
    let z;
    var E = f(A);
    let P;
    var F = v(E, 2);
    {
      var j = (ue) => {
        var ve = xy(), pe = f(ve);
        {
          var qe = (we) => {
            var ce = hn("…");
            _(we, ce);
          }, Z = (we) => {
            var ce = yy(), me = f(ce);
            I(() => fe(me, "d", e(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), _(we, ce);
          };
          W(pe, (we) => {
            e(S).loading ? we(qe) : we(Z, -1);
          });
        }
        I(() => {
          fe(ve, "aria-expanded", e(S).expanded), fe(ve, "aria-label", `${e(S).expanded ? "Close" : "Open"} ${e(S).name ?? ""}`), fe(ve, "title", e(S).expanded ? "Close" : "Open");
        }), X("click", ve, () => g(e(S).key)), _(ue, ve);
      }, O = (ue) => {
        var ve = ky();
        _(ue, ve);
      };
      W(F, (ue) => {
        e(S).deeper ? ue(j) : ue(O, -1);
      });
    }
    var D = v(F, 2);
    {
      var N = (ue) => {
        var ve = Sy(), pe = f(ve);
        I(() => C(pe, e(S).key)), _(ue, ve);
      }, q = (ue) => {
        var ve = My(), pe = f(ve);
        I(() => {
          fe(ve, "title", `Show the kept files in ${e(S).key ?? ""}`), C(pe, e(S).name);
        }), X("click", ve, () => t.onpick(e(S))), _(ue, ve);
      };
      W(D, (ue) => {
        e(S).depth === 0 ? ue(N) : ue(q, -1);
      });
    }
    var B = v(D, 2), te = f(B), le = v(B, 2), Q = f(le), se = v(le, 2), ge = f(se);
    {
      var G = (ue) => {
        var ve = Ey();
        I(() => {
          ve.disabled = o() || e(S).excluded, fe(ve, "aria-label", `Exclude ${e(S).name ?? ""}`), fe(ve, "title", e(S).excluded ? "Already excluded" : `Exclude everything in ${e(S).key}, subfolders included. Saved at once.`);
        }), X("click", ve, () => t.onexclude(e(S))), _(ue, ve);
      };
      W(ge, (ue) => {
        e(S).depth > 0 && ue(G);
      });
    }
    var K = v(A, 2);
    {
      var ee = (ue) => {
        var ve = Ty();
        let pe;
        I((qe) => pe = Xt(ve, "", pe, qe), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), _(ue, ve);
      }, V = (ue) => {
        var ve = Ay();
        let pe;
        var qe = f(ve);
        I(
          (Z, we, ce) => {
            pe = Xt(ve, "", pe, Z), C(qe, `${we ?? ""} files directly inside · ${ce ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
            }),
            () => ft(e(S).here.paths),
            () => aa(e(S).here.bytes)
          ]
        ), _(ue, ve);
      };
      W(K, (ue) => {
        e(S).expanded && e(S).failed ? ue(ee) : e(S).expanded && e(S).here && e(S).here.paths > 0 && ue(V, 1);
      });
    }
    var be = v(K, 2);
    {
      var ye = (ue) => {
        var ve = Ry();
        let pe;
        I((qe) => pe = Xt(ve, "", pe, qe), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, k) * 11 + 24}px`
          })
        ]), _(ue, ve);
      };
      W(be, (ue) => {
        e(S).truncated && ue(ye);
      });
    }
    I(
      (ue, ve, pe) => {
        z = Ve(A, 1, "row svelte-pucy57", null, z, {
          picked: s() === e(S).key,
          gone: e(S).excluded
        }), P = Xt(E, "", P, ue), C(te, ve), C(Q, pe);
      },
      [
        () => ({ width: `${Math.min(e(S).depth, k) * 11}px` }),
        () => ft(e(S).paths),
        () => aa(e(S).bytes)
      ]
    ), _(y, T);
  }), _(n, b), Dt();
}
Bt(["click"]);
var Ly = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), Cy = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), Ny = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Iy = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), Dy = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), jy = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), Fy = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), By = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Hy(n, t) {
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
  let i = /* @__PURE__ */ J(Ht(ph())), c = /* @__PURE__ */ J(!0), u = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(Ht(Ci())), g = /* @__PURE__ */ J(Ht(window.innerWidth));
  const h = (N) => e(d) === "light" ? N.light : N.dark, w = (N) => N in as ? as : pr, k = (N) => `rgba(${N.r}, ${N.g}, ${N.b}, ${N.a})`, b = /* @__PURE__ */ U(() => JSON.stringify(e(i), null, 2));
  yn(() => {
    const N = localStorage.getItem(a);
    if (N)
      try {
        m(i, Al(JSON.parse(N)), !0);
        return;
      } catch {
      }
    Li();
  });
  function p(N) {
    m(i, Al({ ...e(i), ...N }), !0), localStorage.setItem(a, JSON.stringify(e(i))), m(u, !1);
  }
  function y(N) {
    m(i, Al(N), !0), localStorage.setItem(a, JSON.stringify(e(i))), m(u, !1);
  }
  function S(N) {
    p({ [N]: w(N)[N] });
  }
  function T() {
    m(d, Ni(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function A() {
    await navigator.clipboard.writeText(e(b)), m(u, !0);
  }
  var z = By();
  let E;
  var P = f(z), F = v(f(P), 4), j = f(F), O = v(P, 2);
  {
    var D = (N) => {
      var q = Fy();
      {
        const Je = (De, Oe = Qt, Ze = Qt, Te = Qt) => {
          var Ye = Ly();
          let rt;
          I(() => {
            rt = Ve(Ye, 1, "undo svelte-1hh0fwb", null, rt, { idle: !Ze() }), fe(Ye, "aria-label", `Reset ${Oe() ?? ""}`);
          }), X("click", Ye, function(...wt) {
            Te()?.apply(this, wt);
          }), _(De, Ye);
        };
        var B = v(f(q), 2);
        bt(B, 17, () => r, Ba, (De, Oe) => {
          var Ze = Ny(), Te = f(Ze), Ye = f(Te), rt = v(Te, 2), wt = f(rt), Ie = v(rt, 2);
          bt(Ie, 17, () => e(Oe).rows, Ba, (Qe, he) => {
            var xe = /* @__PURE__ */ U(() => ds(e(he), 5));
            let Re = () => e(xe)[0], Ue = () => e(xe)[1], nt = () => e(xe)[2], _t = () => e(xe)[3], Mt = () => e(xe)[4];
            const ie = /* @__PURE__ */ U(() => e(i)[Re()] !== w(Re())[Re()]), ne = /* @__PURE__ */ U(() => typeof _t() == "function" ? _t()(e(g)) : _t());
            var Ae = Cy();
            let je;
            var it = f(Ae), yt = f(it), Be = v(it, 2), Le = v(Be, 2), ct = v(Le, 2);
            Je(ct, Ue, () => e(ie), () => () => S(Re())), I(() => {
              je = Ve(Ae, 1, "row svelte-1hh0fwb", null, je, { moved: e(ie) }), C(yt, Ue()), fe(Be, "min", nt()), fe(Be, "max", e(ne)), fe(Be, "step", Mt()), fe(Be, "aria-label", Ue()), gr(Be, e(i)[Re()]), fe(Le, "min", nt()), fe(Le, "max", e(ne)), fe(Le, "step", Mt()), fe(Le, "aria-label", `${Ue() ?? ""} value`), gr(Le, e(i)[Re()]);
            }), X("input", Be, (ht) => p({ [Re()]: Number(ht.currentTarget.value) })), X("input", Le, (ht) => p({ [Re()]: Number(ht.currentTarget.value) })), _(Qe, Ae);
          }), I(() => {
            C(Ye, e(Oe).title), C(wt, e(Oe).note);
          }), _(De, Ze);
        });
        var te = v(B, 2), le = f(te), Q = v(te, 2), se = f(Q), ge = v(Q, 2);
        bt(ge, 17, () => gh, Ba, (De, Oe) => {
          const Ze = /* @__PURE__ */ U(() => h(e(Oe))), Te = /* @__PURE__ */ U(() => e(i)[e(Ze)]), Ye = /* @__PURE__ */ U(() => e(Oe).base[e(Ze)]);
          var rt = Dy(), wt = f(rt), Ie = f(wt), Qe = v(Ie), he = f(Qe), xe = v(wt, 2), Re = f(xe), Ue = v(xe, 2);
          bt(Ue, 17, () => o, Ba, (ie, ne) => {
            var Ae = /* @__PURE__ */ U(() => ds(e(ne), 3));
            let je = () => e(Ae)[0], it = () => e(Ae)[1], yt = () => e(Ae)[2];
            const Be = /* @__PURE__ */ U(() => e(Te)[je()] !== e(Ye)[je()]);
            var Le = Iy();
            let ct;
            var ht = f(Le), kt = f(ht), gt = v(ht, 2), $ = v(gt, 2), ke = v($, 2);
            Je(ke, it, () => e(Be), () => () => p({
              [e(Ze)]: { ...e(Te), [je()]: e(Ye)[je()] }
            })), I(() => {
              ct = Ve(Le, 1, "row svelte-1hh0fwb", null, ct, { moved: e(Be) }), C(kt, it()), fe(gt, "max", yt()), fe(gt, "step", yt() === 1 ? 0.01 : 1), fe(gt, "aria-label", `${e(d) ?? ""} ${s[e(Oe).dark].title ?? ""} ${it() ?? ""}`), gr(gt, e(Te)[je()]), fe($, "max", yt()), fe($, "step", yt() === 1 ? 0.01 : 1), fe($, "aria-label", `${e(d) ?? ""} ${s[e(Oe).dark].title ?? ""} ${it() ?? ""} value`), gr($, e(Te)[je()]);
            }), X("input", gt, (He) => p({
              [e(Ze)]: {
                ...e(Te),
                [je()]: Number(He.currentTarget.value)
              }
            })), X("input", $, (He) => p({
              [e(Ze)]: {
                ...e(Te),
                [je()]: Number(He.currentTarget.value)
              }
            })), _(ie, Le);
          });
          var nt = v(Ue, 2);
          let _t;
          var Mt = f(nt);
          I(
            (ie, ne) => {
              C(Ie, `${s[e(Oe).dark].title ?? ""} `), C(he, e(d)), C(Re, s[e(Oe).dark].note), _t = Xt(nt, "", _t, ie), C(Mt, ne);
            },
            [
              () => ({ background: k(e(Te)) }),
              () => k(e(Te))
            ]
          ), _(De, rt);
        });
        var G = v(ge, 2), K = v(f(G), 4);
        let et;
        var ee = f(K), V = f(ee), be = v(ee, 2);
        Je(be, () => "Blur at the edge", () => e(i).blurEdge !== as.blurEdge, () => () => S("blurEdge"));
        var ye = v(G, 2), ue = v(f(ye), 4);
        bt(ue, 21, () => l, Ba, (De, Oe) => {
          var Ze = /* @__PURE__ */ U(() => ds(e(Oe), 2));
          let Te = () => e(Ze)[0], Ye = () => e(Ze)[1];
          var rt = jy(), wt = f(rt), Ie = f(wt), Qe = v(wt);
          I(() => {
            C(Ie, Te()), C(Qe, ` — ${Ye() ?? ""}`);
          }), _(De, rt);
        });
        var ve = v(ye, 2), pe = v(f(ve), 4), qe = f(pe), Z = v(qe, 2), we = v(Z, 2), ce = f(we), me = v(pe, 2);
        I(() => {
          C(le, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), C(se, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), et = Ve(K, 1, "row toggle svelte-1hh0fwb", null, et, { moved: e(i).blurEdge !== as.blurEdge }), oh(V, e(i).blurEdge), C(ce, e(u) ? "Copied" : "Copy"), gr(me, e(b));
        }), X("click", Q, T), X("change", V, (De) => p({ blurEdge: De.currentTarget.checked })), X("click", qe, () => y(pr)), X("click", Z, () => y(as)), X("click", we, A);
      }
      _(N, q);
    };
    W(O, (N) => {
      e(c) && N(D);
    });
  }
  I(() => {
    E = Ve(z, 1, "tuner svelte-1hh0fwb", null, E, { folded: !e(c) }), fe(F, "title", e(c) ? "Fold away" : "Open"), C(j, e(c) ? "–" : "+");
  }), yd("innerWidth", (N) => m(g, N, !0)), X("click", F, () => m(c, !e(c))), _(n, z), Dt();
}
Bt(["click", "input", "change"]);
function Yl(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function qy(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function Uy(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var Wy = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), Yy = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), Ky = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q"> </button></main>'), Gy = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), Vy = /* @__PURE__ */ M("<h2> </h2>"), Xy = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), Jy = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), Zy = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), Qy = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), $y = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), e2 = /* @__PURE__ */ M("<!> <!> <!>", 1), t2 = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), n2 = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), a2 = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), r2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), s2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), o2 = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), l2 = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), i2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), c2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), u2 = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), d2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), f2 = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), v2 = /* @__PURE__ */ M('<!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function h2(n, t) {
  It(t, !0);
  const a = location.pathname === "/tune", r = new d1("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ U(() => r.current ? Y0 : Qm);
  let o = /* @__PURE__ */ J("grid"), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ J(Ht([])), u = /* @__PURE__ */ J(null), d = /* @__PURE__ */ J(null), g = /* @__PURE__ */ J(Ht(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ J(null), w = /* @__PURE__ */ J(null), k = /* @__PURE__ */ J(null), b = /* @__PURE__ */ J(null), p = /* @__PURE__ */ J(null), y = /* @__PURE__ */ J(!1), S = /* @__PURE__ */ J(!1), T = /* @__PURE__ */ J(!1), A = /* @__PURE__ */ J(!1), z = /* @__PURE__ */ J(Ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), E = /* @__PURE__ */ J(null), P = /* @__PURE__ */ J(null), F = /* @__PURE__ */ J(null), j = /* @__PURE__ */ J(0);
  function O() {
    const L = new URLSearchParams(location.search).get("person");
    return !L || !/^[1-9][0-9]*$/.test(L) ? {} : (history.replaceState(null, "", location.pathname), { person: [L] });
  }
  let D = /* @__PURE__ */ J(null), N = /* @__PURE__ */ J(Ht(O())), q = /* @__PURE__ */ J("newest");
  const B = /* @__PURE__ */ U(() => e(q) === "newest" || e(q) === "oldest");
  let te = /* @__PURE__ */ J(Ht(
    L1()
    // how much each style counts in Best photos, remembered too
  ));
  const le = /* @__PURE__ */ U(() => e(D)?.mix?.sorts.includes(e(q)) ? e(D).mix.groups : null);
  let Q = /* @__PURE__ */ J(Ht(
    Cg()
    // "above" their days, "beside" them, or "off"
  )), se = /* @__PURE__ */ J(Ht(sy())), ge = /* @__PURE__ */ J(Ht(
    bm()
    // how large the photographs are drawn, remembered too
  )), G = /* @__PURE__ */ J(null), K = /* @__PURE__ */ J(null), ee = /* @__PURE__ */ J(null), V = /* @__PURE__ */ J(null), be = /* @__PURE__ */ J(Ht({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const ye = /* @__PURE__ */ U(() => e(ee) ? e(V) : e(K)), ue = /* @__PURE__ */ U(() => e(ee) ? e(be) : e(z)), ve = /* @__PURE__ */ U(() => e(o) === "grid" && !e(ee) && e(z).total === null ? e(P) : null);
  let pe = /* @__PURE__ */ J(null), qe = /* @__PURE__ */ J(!1), Z = /* @__PURE__ */ J(Ht([])), we = /* @__PURE__ */ J(null), ce = null;
  const me = /* @__PURE__ */ U(() => Oc[e(l)]), Je = /* @__PURE__ */ U(() => e(me).table !== !1), et = /* @__PURE__ */ U(() => e(Je) || e(me).tree === !0), De = /* @__PURE__ */ U(() => e(me).sheet !== !1 && (e(d) !== null || !e(et))), Oe = /* @__PURE__ */ U(() => ({
    sort: e(q),
    ...e(le) && { mix: Ic(Nc(e(te), e(le))) },
    ...Object.fromEntries(Object.entries(e(N)).filter(([, L]) => L.length > 0))
  })), Ze = /* @__PURE__ */ U(() => ({ ...e(Oe), ...Wl(e(se)) })), Te = /* @__PURE__ */ U(() => e(N).kind?.length ? { kind: e(N).kind } : {}), Ye = /* @__PURE__ */ U(() => ({ sort: "oldest", day: e(ee)?.day, ...e(Te) })), rt = /* @__PURE__ */ U(() => ({ ...e(Ye), ...Wl(e(se)) })), wt = /* @__PURE__ */ U(() => e(se).on ? "deck" : "plain"), Ie = /* @__PURE__ */ U(() => e(Z).map((L) => L.key)), Qe = /* @__PURE__ */ U(() => D_(e(Z))), he = /* @__PURE__ */ U(() => vf(e(se)));
  zt(() => {
    e(he), _n(() => {
      m(Z, [], !0), e(
        F
        // it would bring back stacks that are gone
      )?.undo && m(F, null);
    });
  }), zt(() => {
    e(Ze), _n(() => {
      m(we, null);
    });
  });
  const xe = (L) => e(o) === "grid" ? `grid:${JSON.stringify(L)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Re = /* @__PURE__ */ U(() => xe(e(Oe))), Ue = /* @__PURE__ */ U(() => xe(e(Ze))), nt = /* @__PURE__ */ U(() => e(me).rule === !1 || e(g).size === 0 ? [] : e(c).filter((L) => e(g).has(L.key)).map((L) => e(me).toRule(L, e(i))).filter((L) => L && Dd(e(w)?.rules ?? [], L) !== "exclude")), _t = /* @__PURE__ */ U(() => (e(w)?.rules ?? []).filter((L) => L.decision === "exclude" && L.term?.column === "dir_under").map((L) => String(L.term.value).replace(/[\\/]+$/, "").toLowerCase())), Mt = Xh();
  function ie(L, de = null) {
    const { text: Pe, again: dt, soon: Nt } = uw(L, wn);
    if (wn && de && dt && e(o) === "grid" && !e(ee) && e(z).total === null) {
      const vn = String(L).includes("/api/") ? "Your photos did not load" : Pe;
      m(
        P,
        {
          text: vn,
          soon: Nt,
          retries: new Set(e(P)?.retries).add(de)
        },
        !0
      );
      return;
    }
    const un = new Set(e(E)?.retries);
    de && dt && un.add(de), m(E, { text: Pe, retries: un }, !0);
  }
  function ne() {
    const { retries: L } = e(E);
    m(E, null);
    for (const de of L) de();
  }
  function Ae() {
    for (const L of e(P).retries) L();
  }
  zt(() => {
    if (!e(ve)?.soon) return;
    const L = setInterval(() => document.hidden || Ae(), 2e4);
    return () => clearInterval(L);
  });
  async function je(L, de = null) {
    try {
      return e(E)?.retries.size || m(E, null), await L();
    } catch (Pe) {
      return ie(Pe, de), null;
    }
  }
  function it(L, { undo: de = null } = {}) {
    m(F, { text: L, undo: de }, !0);
  }
  const yt = () => e(ye)?.refresh();
  async function Be(L) {
    const de = await L;
    return e(E)?.retries.has(yt) && m(E, null), de;
  }
  function Le({ error: L, ...de }) {
    return L && ie(L, yt), de;
  }
  const ct = Ad(
    () => {
      m(S, !0), je(async () => {
        const L = e(d), de = L?.at === "end" || L?.at === void 0 ? void 0 : 0, { stale: Pe, value: dt } = await Mt(() => Wt.counts(L, de));
        Pe || (m(w, dt, !0), m(k, L, !0));
      }).finally(() => {
        m(S, !1);
      });
    },
    220
  );
  async function ht() {
    m(b, "loading");
    const L = await je(() => Wt.files());
    m(b, L, !0), m(y, !1), m(p, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function kt(L = !1) {
    if (e(o) !== "triage" || !e(Je)) {
      m(c, [], !0);
      return;
    }
    m(A, !0);
    const de = e(me).name === "source_folder" && e(i) ? { root: e(i) } : {};
    L && (de.live = "1");
    const Pe = await je(() => Wt.screen(e(me).name, de));
    m(c, Pe?.rows ?? [], !0), m(A, !1);
  }
  let gt = !1;
  zt(() => {
    e(l), e(o), _n(() => {
      m(u, null), m(d, null), m(i, null), pt(), e(o) === "triage" && (kt(), ct.now(), gt || (gt = !0, ht()));
    });
  }), zt(() => {
    e(i), _n(() => {
      e(o) === "triage" && (pt(), kt());
    });
  });
  async function $() {
    await je(
      async () => {
        m(D, await Wt.facets(), !0);
      },
      $
    );
  }
  yn($), zt(() => {
    if (!e(D)) return;
    const L = e(D).stacking?.levels ?? [];
    _n(() => {
      const de = oy(e(se), L);
      de !== e(se) && m(se, bu(de), !0);
    });
  });
  function ke(L, de) {
    m(N, { ...e(N), [L]: de }, !0);
  }
  function He(L) {
    if (e(me).sheet !== !1) {
      if (e(me).drill && !e(i)) {
        m(u, L.key, !0), m(
          d,
          {
            ...e(me).toRule(L, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), m(i, L.key, !0), ct();
        return;
      }
      m(u, L.key, !0), m(
        d,
        {
          ...e(me).toRule(L, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ct();
    }
  }
  function tt(L, de, Pe) {
    const dt = new Set(e(g)), Nt = !dt.has(L.key), un = Pe && e(h) !== null ? e(c).findIndex((rn) => rn.key === e(h)) : -1, [vn, en] = un < 0 ? [de, de] : un < de ? [un, de] : [de, un];
    for (let rn = vn; rn <= en; rn++)
      Nt ? dt.add(e(c)[rn].key) : dt.delete(e(c)[rn].key);
    m(g, dt, !0), m(h, L.key, !0);
  }
  function pt() {
    m(g, /* @__PURE__ */ new Set(), !0), m(h, null);
  }
  function mt(L) {
    m(d, L, !0), m(
      u,
      null
      // it no longer corresponds to a row
    ), ct();
  }
  function ut(L = !1) {
    m(d, null), m(u, null), L && m(i, null), ct.now();
  }
  async function At() {
    m(
      y,
      !0
      // the distinct-content number now says so on its face
    ), Ti(j), await kt(), ct.now();
  }
  async function Ce() {
    if (!e(d)) return;
    m(T, !0);
    const L = e(d).at === "end" ? void 0 : 0, de = await je(() => Wt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      },
      L
    ));
    m(T, !1), de && (m(d, null), m(u, null), await At());
  }
  async function vt() {
    const L = e(nt);
    if (!L.length) {
      pt();
      return;
    }
    m(T, !0);
    for (const de of L)
      if (!await je(() => Wt.addRule({
        column: de.column,
        op: de.op,
        value: de.value,
        decision: "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      }))) break;
    m(T, !1), pt(), m(d, null), m(u, null), await At();
  }
  async function jt(L) {
    if (!L || Ui(e(_t), L)) return;
    m(T, !0);
    const de = await je(() => Wt.addRule({
      column: "dir_under",
      op: "=",
      value: L,
      decision: "exclude",
      note: `screen ${e(me).id} ${e(me).title}`
    }));
    m(T, !1), de && await At();
  }
  const Pt = (L) => jt(Id(L.p ?? "")), xt = (L) => jt(L.key);
  async function Gt(L) {
    m(T, !0), await je(() => Wt.deleteRule(L.id)), m(T, !1), await At();
  }
  async function Se(L, de) {
    m(T, !0), await je(() => Wt.moveRule(L.id, de)), m(T, !1), await At();
  }
  async function Ee() {
    await je(async () => {
      m(D, await Wt.facets(), !0);
    });
  }
  async function Ne(L, de) {
    const Pe = await je(() => Wt.override(L.s, de));
    return Pe ? (m(y, !0), ct(), Pe.decision) : L.o ?? null;
  }
  let Xe = /* @__PURE__ */ J(null);
  const $e = 15e3;
  let at = !1;
  const lt = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, qt = wn && !$a && ow() && (lt || navigator.serviceWorker.controller) ? lw({
    onState: (L) => m(Xe, L, !0),
    onSaid: Et,
    views: Ut
  }) : null;
  function Ut() {
    const L = Wl(e(se)), de = (Pe) => ({
      sort: Pe,
      ...e(D)?.mix?.sorts.includes(Pe) && { mix: Ic(Nc(e(te), e(D).mix.groups)) }
    });
    return [
      () => oi("/api/facets"),
      ...[
        { ...de("newest"), ...L },
        { ...de("oldest"), ...L },
        { ...de("best"), ...L },
        ...e(se).on ? [de("newest")] : []
      ].map((Pe) => (dt) => oi("/api/photos", Jt(Pe, dt)))
    ];
  }
  function Et({ signedOut: L, released: de, changed: Pe }) {
    L ? location.replace("/login") : de && performance.now() < $e && !e(G) && !e(pe) && !e(qe) && !e(ee) && !window.scrollY ? location.reload() : Pe && (at = !0, Tt());
  }
  async function Tt() {
    !at || e(G) || (at = !1, e(ee) && e(K)?.refresh(), e(ye)?.refresh(), m(D, await Wt.facets().catch(() => null) ?? e(D), !0));
  }
  zt(() => {
    e(G) || _n(Tt);
  });
  let Rt = !1;
  zt(() => {
    Rt || !qt || !e(D) || e(z).total === null || (Rt = !0, qt.start(lt).catch(() => {
    }));
  });
  async function Lt() {
    if ($a) return location.assign("/accounts");
    const L = !!qt?.halt();
    await je(() => Wt.signOut(L)) === null && qt?.resume();
  }
  const Jt = (L, de) => ({ limit: de ? 1e3 : 200, ...L, ...de || {} });
  async function dn(L) {
    if (e(o) !== "grid") return Wt.page(e(d), L);
    const de = e(Ue), Pe = await Be(Wt.photos(Jt(e(Ze), L)));
    return e(Z).length && de === e(Ue) && m(Z, N_(e(Z), Pe.photos.map(ks)), !0), Pe;
  }
  const gn = (L) => L.m ?? [{ id: L.id, s: L.s, w: L.w, h: L.h }];
  function En(L, de, Pe, dt = !1) {
    if (e(o) === "grid") {
      if (e(qe) && !e(ee)) {
        if (dt && e(we) !== null) {
          const Nt = e(K)?.itemsBetween(e(we), Pe) ?? [];
          m(Z, Fl(e(Z), Nt.map(ks), !sn(L)), !0);
        } else
          m(Z, Jc(e(Z), ks(L)), !0);
        m(we, Pe, !0);
        return;
      }
      In(L, de, Pe);
      return;
    }
    je(() => Wt.revealOrigin(L.id));
  }
  function In(L, de, Pe) {
    m(
      G,
      {
        name: L.k ?? null,
        frames: gn(L),
        cover: L.id,
        origin: de && Qb(de),
        prints: de ? $b(de) : /* @__PURE__ */ new Map(),
        at: Pe,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const sn = (L) => e(Z).some((de) => de.key === ll(L));
  function on(L, de) {
    ce = {
      from: e(Z),
      adding: L === null || !sn(L)
    }, de !== null && m(we, de, !0);
  }
  function Ln(L) {
    m(Z, Fl(ce.from, L.map(ks), ce.adding), !0);
  }
  function nn() {
    ce = null;
  }
  function Zt() {
    m(Z, [], !0), m(we, null);
  }
  function $t() {
    const L = e(Z);
    Zt(), !(L.length < 2) && it("Selection cleared", {
      undo: () => {
        m(qe, !0), m(Z, L, !0);
      }
    });
  }
  function ra(L, de) {
    m(qe, !0), m(Z, Jc(e(Z), ks(L)), !0), m(we, de, !0);
  }
  async function sa(L, de = !1) {
    const Pe = e(Ue), { from: dt, items: Nt } = await e(K)?.dayAround(L) ?? { from: L, items: [] };
    !Nt.length || Pe !== e(Ue) || (m(qe, !0), m(Z, Fl(e(Z), Nt.map(ks), de || !Nt.every(sn)), !0), m(we, dt, !0));
  }
  function xn(L, de) {
    e(qe) ? sa(de) : L && St({ day: L }, de);
  }
  const da = /* @__PURE__ */ U(() => e(G) !== null && Yl(e(G).at, -1, e(ue).count, e(ue).exhausted) !== null), rr = /* @__PURE__ */ U(() => e(G) !== null && Yl(e(G).at, 1, e(ue).count, e(ue).exhausted) !== null), Xn = 120;
  let Fe = !1, _a = 0;
  async function Br(L, de = !1) {
    const Pe = performance.now();
    if (!e(G) || Fe || de && Pe - _a < Xn) return;
    const dt = Yl(e(G).at, L, e(ue).count, e(ue).exhausted);
    if (dt !== null) {
      _a = Pe, Fe = !0;
      try {
        const Nt = await e(ye)?.walkTo(dt);
        if (!Nt || !e(G)) return;
        In(Nt.item, Nt.tile, dt), e(G).still = !0;
      } finally {
        Fe = !1;
      }
    }
  }
  zt(() => {
    const L = e(G)?.at;
    if (L === void 0 || wn && !e(G).still) return;
    const de = setTimeout(
      () => {
        for (const Pe of [L + 1, L - 1]) {
          const dt = Pe >= 0 && Pe < e(ue).count ? e(ye)?.tileAt(Pe)?.item : null;
          dt && !(wn && dt.m) && (new Image().src = el(dt.s));
        }
      },
      200
    );
    return () => clearTimeout(de);
  });
  async function Hr() {
    const L = e(G)?.at ?? null;
    m(G, null), await Ir(), L !== null && e(ye)?.focusTile(L);
  }
  function Sr(L) {
    je(() => Wt.revealPhoto(L.id));
  }
  let fa = /* @__PURE__ */ J(!1);
  const qr = (L) => Mr(() => Wt.fixStack(L));
  async function Mr(L) {
    if (e(fa)) return !1;
    m(fa, !0);
    try {
      return await je(async () => (await L(), !0)) ? (e(
        ee
        // hidden, so it waits until it is shown
      ) && e(K)?.refresh(), await e(ye)?.refresh(), !0) : !1;
    } finally {
      m(fa, !1);
    }
  }
  async function sr(L, de) {
    const { frames: Pe, cover: dt, taken: Nt } = e(G), un = L === "cover" ? Tw(Pe, de) : L === "remove" ? Aw(de) : Rw(Pe, Nt);
    if (!await qr(un)) return;
    it(L === "reset" && Pe.length === 1 ? "Put back in its stack" : Ur[L]);
    const vn = L === "remove" ? Pe.filter((rn) => rn.id !== de.id) : Pe, en = L === "cover" ? de : vn.find((rn) => rn.id === dt) ?? vn[0];
    await _s(en) && (e(G).taken = L === "remove" ? [...Nt, de.s] : L === "reset" ? [] : Nt);
  }
  async function _s(L) {
    if (!e(G)) return !1;
    const de = L ? await e(ye)?.indexOf(L.id) ?? -1 : -1;
    if (!e(G)) return !1;
    if (de < 0)
      return m(G, null), !1;
    const { item: Pe, tile: dt } = e(ye).tileAt(de);
    return In(Pe, dt, de), e(G).still = !0, !0;
  }
  const Ur = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, Wr = "out", or = /* @__PURE__ */ U(() => e(N).kind?.includes(Wr) ?? !1);
  async function Yr(L, de) {
    if (!await Mr(() => Wt.takeOut(L, de))) return !1;
    it(`${ft(L.length)} ${L.length === 1 ? "photo" : "photos"} ${de ? "taken out" : "put back"}`, { undo: () => Yr(L, !de) }), await $();
    const Pe = e(D)?.dimensions.find((dt) => dt.name === "kind")?.options ?? [];
    return e(or) && !Pe.some((dt) => dt.value === Wr) && ke("kind", []), !0;
  }
  async function Vs() {
    await Yr(e(Z).flatMap((L) => L.shas), !e(or)) && Zt();
  }
  async function Kr(L) {
    const { frames: de, cover: Pe } = e(G);
    if (!await Yr([L.s], !e(or))) return;
    const dt = de.filter((Nt) => Nt.id !== L.id);
    await _s(dt.find((Nt) => Nt.id === Pe) ?? dt[0]);
  }
  let Ya = /* @__PURE__ */ J([]), Ma = !1;
  const Gr = /* @__PURE__ */ U(() => qy(e(Z).length ? e(Ya) : [], e(N)));
  zt(() => {
    e(Z), (!wn || cs) && _n(va);
  });
  async function va() {
    if (Ma) return;
    Ma = !0;
    let L = null;
    try {
      for (; L !== e(Z); )
        L = e(Z), m(Ya, L.length ? (await Wt.whoIn(L.flatMap((de) => de.shas))).people : []);
    } catch {
      m(Ya, []);
    } finally {
      Ma = !1;
    }
  }
  async function Er({ id: L, name: de }) {
    const Pe = e(Z).flatMap((vn) => vn.shas);
    let dt;
    if (!await Mr(async () => dt = await Wt.notIn(L, Pe))) return;
    Zt(), it(`${de} taken off ${ft(dt.photos)} ${dt.photos === 1 ? "photo" : "photos"}`, { undo: () => Vr(L, de, Pe, dt) }), await $();
    const Nt = e(D)?.dimensions.find((vn) => vn.name === "person")?.options ?? [], un = Uy(e(N), Nt.map((vn) => vn.value));
    un && ke("person", un);
  }
  async function Vr(L, de, Pe, dt) {
    await Mr(() => Wt.undoNotIn(dt.undo)) && (it(`${de} put back`), await je(async () => {
      let Nt = !1;
      for (; ; ) {
        const { people: un, matching: vn } = await Wt.whoIn(Pe);
        if (!vn || un.find((en) => en.id === L)?.photos >= dt.photos) break;
        Nt = !0, await new Promise((en) => setTimeout(en, 1e3));
      }
      Nt && await e(ye)?.refresh();
    }), await $());
  }
  async function Xr() {
    const [L] = e(Z)[0].ids, { photos: de } = e(Qe);
    if (!await qr(Ew(e(Z)))) return;
    Zt(), it(`Stacked ${ft(de)} photos`);
    const Pe = await e(K)?.indexOf(L) ?? -1;
    Pe >= 0 && e(K).flash(Pe);
  }
  function an(L, de, Pe, dt, Nt) {
    m(pe, { item: L, tile: de, at: Pe, x: dt, y: Nt }, !0);
  }
  function Da() {
    const L = e(pe)?.at ?? null;
    m(pe, null), L !== null && e(ye)?.focusTile(L);
  }
  function ea({ item: L, tile: de, at: Pe }) {
    return [
      {
        label: L.m?.length > 1 ? "Open stack" : "Open",
        run: () => In(L, de, Pe)
      },
      ...e(ee) ? [] : [
        {
          label: "Same day",
          run: () => St({ photo: L.id }, Pe)
        }
      ],
      ...wn ? [] : [{ label: "Show in folder", run: () => Sr(L) }],
      ...e(ee) ? [] : [
        {
          label: sn(L) ? "Deselect" : "Select",
          run: () => ra(L, Pe)
        }
      ],
      ...e(qe) && !e(ee) && e(B) && e(Q) !== "off" ? [{ label: "Select whole day", run: () => sa(Pe, !0) }] : []
    ];
  }
  const Ka = (L) => Wt.day({ photo: L, ...e(Te) }).catch(() => null), ae = (L) => location.pathname + (L ? `?day=${L}` : "");
  async function ze(L, de) {
    const Pe = await je(() => Wt.day({ ...L, ...e(Te) }), de);
    return Pe && !Pe.day && it("That photo has no date, so it is not in any day"), Pe?.day ? Pe : null;
  }
  let We = null;
  async function St(L, de) {
    const Pe = await ze(L, () => St(L, de));
    if (!Pe || e(ee)) return;
    const dt = L.photo ?? null;
    m(G, null), We = de, e(
      K
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: dt, entered: !0 }, "", ae(Pe.day)), m(ee, { ...Pe, photo: dt }, !0);
  }
  async function Ft(L) {
    const de = await ze({ day: L }, () => Ft(L));
    !de || !e(ee) || (history.replaceState({ ...history.state, photo: null }, "", ae(de.day)), m(ee, { ...de, photo: null }, !0));
  }
  function Vt() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", ae(null)), fn();
  }
  async function fn() {
    m(G, null), m(pe, null), e(ee) && (m(ee, null), await Ir(), We !== null && e(K)?.flash(We), We = null);
  }
  async function Bn() {
    const L = new URLSearchParams(location.search).get("day"), de = L ? await ze({ day: L }, Bn) : null;
    if (!de) {
      fn();
      return;
    }
    m(G, null), m(pe, null), m(ee, { ...de, photo: history.state?.photo ?? null }, !0);
  }
  yn(Bn), zt(() => {
    const L = e(ee)?.photo, de = e(V);
    !L || !de || _n(async () => {
      const Pe = await de.indexOf(L);
      Pe < 0 || e(ee)?.photo !== L || (await de.walkTo(Pe), de.flash(Pe));
    });
  });
  const lr = (L) => Be(Wt.photos({ limit: 500, ...e(rt), ...L || {} }));
  async function Jr() {
    const { photos: L } = e(Qe);
    try {
      await navigator.clipboard.writeText(F_(
        {
          stacking: e(se),
          sort: e(q),
          filters: e(N)
        },
        e(Z)
      )), it(`Copied the ${L === 1 ? "id" : "ids"} of ${ft(L)} ${L === 1 ? "photo" : "photos"}`);
    } catch {
      m(
        E,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function ha(L) {
    L.key !== "Escape" || e(o) !== "grid" || e(G) || e(pe) || document.querySelector(".popover") || (e(ee) ? Vt() : e(Z).length ? $t() : m(qe, !1));
  }
  zt(() => {
    document.title = e(ee) ? `${wr(e(ee).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var pn = v2();
  Ot("popstate", bn, Bn), Ot("keydown", bn, ha, !0);
  var Mn = Ge(pn);
  {
    var Hn = (L) => {
      var de = Ky(), Pe = f(de);
      {
        var dt = (en) => {
          var rn = Wy();
          _(en, rn);
        }, Nt = (en) => {
          var rn = Yy(), Jn = Ge(rn), mn = f(Jn), Ta = v(Jn, 2);
          I(() => C(mn, e(ve).text)), X("click", Ta, Ae), _(en, rn);
        };
        W(Pe, (en) => {
          e(ve).soon ? en(dt) : en(Nt, -1);
        });
      }
      var un = v(Pe, 2), vn = f(un);
      I(() => C(vn, $a ? "Stop viewing" : "Sign out")), X("click", un, Lt), _(L, de);
    }, ir = (L) => {
      var de = na(), Pe = Ge(de);
      {
        let dt = /* @__PURE__ */ U(() => e(B) ? e(Q) : null), Nt = /* @__PURE__ */ U(() => !wn && e(se).on && e(Z).length > 1 ? Xr : null), un = /* @__PURE__ */ U(() => cs ? Vs : null), vn = /* @__PURE__ */ U(() => wn ? Lt : null), en = /* @__PURE__ */ U(() => cs ? () => location.assign("/people") : null);
        Vv(Pe, () => e(s), (rn, Jn) => {
          Jn(rn, {
            get facets() {
              return e(D);
            },
            get filters() {
              return e(N);
            },
            get sort() {
              return e(q);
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
            onsort: (mn) => m(q, mn, !0),
            get mixes() {
              return e(le);
            },
            get mix() {
              return e(te);
            },
            onmix: (mn) => m(te, C1(mn), !0),
            ondates: (mn) => m(Q, Ng(mn), !0),
            onstack: (mn) => m(se, bu(mn), !0),
            get size() {
              return e(ge);
            },
            onzoom: (mn) => m(ge, ym(mn), !0),
            onclear: () => m(N, {}, !0),
            onselecting: (mn) => {
              m(qe, mn, !0), mn || $t();
            },
            oncopy: Jr,
            get onstackthese() {
              return e(Nt);
            },
            get ontakeout() {
              return e(un);
            },
            get seeingOut() {
              return e(or);
            },
            get who() {
              return e(Gr);
            },
            onnot: Er,
            get fixing() {
              return e(fa);
            },
            ondeselect: $t,
            ontriage: () => m(o, "triage"),
            get onsignout() {
              return e(vn);
            },
            get onpeople() {
              return e(en);
            },
            get keeping() {
              return e(Xe);
            },
            onkeep: (mn) => qt.keep(mn),
            onlookkeep: () => qt.look(),
            onupdate: () => qt.update()
          });
        });
      }
      _(L, de);
    };
    W(Mn, (L) => {
      e(ve) ? L(Hn) : e(o) === "grid" && L(ir, 1);
    });
  }
  var Zr = v(Mn, 2);
  {
    var Xs = (L) => {
      Hy(L, {});
    };
    W(Zr, (L) => {
      a && L(Xs);
    });
  }
  var Tr = v(Zr, 2);
  let Ea;
  var x = f(Tr);
  {
    var R = (L) => {
      var de = t2(), Pe = f(de), dt = v(Pe, 4);
      bt(dt, 21, () => Oc, Ba, (Tn, Un, Ga) => {
        var kn = Gy();
        let ga;
        var ja = f(kn), cr = f(ja), Wn = v(ja, 1, !0);
        I(() => {
          ga = Ve(kn, 1, "nav svelte-1n46o8q", null, ga, { on: Ga === e(l) }), fe(kn, "aria-current", Ga === e(l) ? "page" : void 0), C(cr, e(Un).id), C(Wn, e(Un).title);
        }), X("click", kn, () => m(l, Ga, !0)), _(Tn, kn);
      });
      var Nt = v(dt, 2);
      {
        var un = (Tn) => {
          var Un = Vy(), Ga = f(Un);
          I(() => C(Ga, e(me).picker)), _(Tn, Un);
        };
        W(Nt, (Tn) => {
          e(me).picker && Tn(un);
        });
      }
      var vn = v(Nt, 2);
      {
        var en = (Tn) => {
          var Un = e2(), Ga = Ge(Un);
          {
            var kn = (Wn) => {
              var oa = Qy(), la = f(oa);
              {
                var Fa = (Xa) => {
                  var Ja = Xy(), ia = Ge(Ja), Za = /* @__PURE__ */ U(() => ut.bind(null, !0)), Qs = v(ia, 2), $s = f(Qs);
                  I(() => C($s, `in ${e(i) ?? ""}`)), X("click", ia, function(...eo) {
                    e(Za)?.apply(this, eo);
                  }), _(Xa, Ja);
                }, Va = (Xa) => {
                  var Ja = Zy(), ia = Ge(Ja), Za = f(ia), Qs = v(ia, 2);
                  {
                    var $s = (eo) => {
                      var bf = Jy();
                      _(eo, bf);
                    };
                    W(Qs, (eo) => {
                      e(c)[0]?.scope === "whole inventory" && eo($s);
                    });
                  }
                  I(() => C(Za, e(me).relive)), X("click", ia, () => kt(!0)), _(Xa, Ja);
                };
                W(la, (Xa) => {
                  e(me).drill && e(i) ? Xa(Fa) : Xa(Va, -1);
                });
              }
              _(Wn, oa);
            };
            W(Ga, (Wn) => {
              (e(me).drill && e(i) || e(me).relive) && Wn(kn);
            });
          }
          var ga = v(Ga, 2);
          {
            var ja = (Wn) => {
              var oa = $y();
              _(Wn, oa);
            };
            W(ga, (Wn) => {
              e(A) && Wn(ja);
            });
          }
          var cr = v(ga, 2);
          {
            let Wn = /* @__PURE__ */ U(() => e(w)?.rules ?? []);
            py(cr, {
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
                return e(Wn);
              },
              get picked() {
                return e(u);
              },
              onpick: He,
              oncheck: tt
            });
          }
          _(Tn, Un);
        };
        W(vn, (Tn) => {
          e(Je) && Tn(en);
        });
      }
      var rn = v(vn, 2);
      {
        var Jn = (Tn) => {
          Oy(Tn, {
            get root() {
              return qs;
            },
            get version() {
              return e(j);
            },
            get excludedDirs() {
              return e(_t);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(T);
            },
            onload: (Un) => je(() => Wt.tree(Un)),
            onpick: He,
            onexclude: xt
          });
        };
        W(rn, (Tn) => {
          e(me).tree && Tn(Jn);
        });
      }
      var mn = v(rn, 2);
      {
        let Tn = /* @__PURE__ */ U(() => e(w)?.rules ?? []), Un = /* @__PURE__ */ U(() => e(w)?.unmatched ?? null);
        C_(mn, {
          get rules() {
            return e(Tn);
          },
          get unmatched() {
            return e(Un);
          },
          get busy() {
            return e(T);
          },
          ondelete: Gt,
          onmove: Se
        });
      }
      var Ta = v(mn, 2);
      M_(Ta, { oncomplete: Ee }), X("click", Pe, () => m(o, "grid")), _(L, de);
    };
    W(x, (L) => {
      e(o) === "triage" && L(R);
    });
  }
  var H = v(x, 2), Y = f(H);
  {
    var oe = (L) => {
      var de = l2(), Pe = Ge(de), dt = f(Pe), Nt = v(Pe, 2), un = f(Nt), vn = v(Nt, 2);
      p1(vn, {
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
      var en = v(vn, 2);
      {
        var rn = (kn) => {
          h_(kn, {});
        };
        W(en, (kn) => {
          e(me).name === "dimensions" && kn(rn);
        });
      }
      var Jn = v(en, 2);
      {
        var mn = (kn) => {
          var ga = n2(), ja = f(ga), cr = f(ja), Wn = v(ja, 2), oa = f(Wn);
          {
            var la = (ia) => {
              var Za = hn("Already excluded.");
              _(ia, Za);
            }, Fa = (ia) => {
              var Za = hn();
              I(
                (Qs, $s) => C(Za, `Saves ${Qs ?? ""} exclude ${e(nt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${$s ?? ""}`),
                [
                  () => ft(e(nt).length),
                  () => e(nt).length < e(g).size ? ` ${ft(e(g).size - e(nt).length)} already excluded.` : ""
                ]
              ), _(ia, Za);
            };
            W(oa, (ia) => {
              e(nt).length ? ia(Fa, -1) : ia(la);
            });
          }
          var Va = v(Wn, 2), Xa = f(Va), Ja = v(Va, 2);
          I(
            (ia, Za) => {
              C(cr, `${ia ?? ""} ticked`), Va.disabled = e(T) || !e(nt).length, C(Xa, Za), Ja.disabled = e(T);
            },
            [
              () => ft(e(g).size),
              () => e(T) ? "Saving…" : `Exclude ${ft(e(nt).length)}`
            ]
          ), X("click", Va, vt), X("click", Ja, pt), _(kn, ga);
        };
        W(Jn, (kn) => {
          e(g).size && kn(mn);
        });
      }
      var Ta = v(Jn, 2);
      {
        let kn = /* @__PURE__ */ U(() => e(k) === e(d) ? e(w) : null);
        R_(Ta, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(me);
          },
          get saving() {
            return e(T);
          },
          get counts() {
            return e(kn);
          },
          get busy() {
            return e(S);
          },
          onedit: mt,
          onconfirm: Ce,
          onclear: ut
        });
      }
      var Tn = v(Ta, 2);
      {
        var Un = (kn) => {
          var ga = a2(), ja = f(ga), cr = f(ja);
          {
            var Wn = (la) => {
              var Fa = hn("No kept files match.");
              _(la, Fa);
            }, oa = (la) => {
              var Fa = hn();
              I((Va) => C(Fa, `${Va ?? ""} files${e(z).loading ? " · loading…" : ""}`), [() => ft(e(z).total ?? e(z).count)]), _(la, Fa);
            };
            W(cr, (la) => {
              e(z).exhausted && !e(z).count ? la(Wn) : la(oa, -1);
            });
          }
          _(kn, ga);
        }, Ga = (kn) => {
          var ga = o2(), ja = f(ga);
          {
            var cr = (oa) => {
              var la = r2();
              _(oa, la);
            }, Wn = (oa) => {
              var la = s2(), Fa = Ge(la), Va = f(Fa), Xa = v(Fa, 2), Ja = f(Xa);
              I(() => {
                C(Va, `${e(me).prompt ?? ""} on the left`), C(Ja, `Its files appear here${e(me).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), _(oa, la);
            };
            W(ja, (oa) => {
              e(me).sheet === !1 ? oa(cr) : oa(Wn, -1);
            });
          }
          _(kn, ga);
        };
        W(Tn, (kn) => {
          e(De) ? kn(Un) : kn(Ga, -1);
        });
      }
      I(() => {
        C(dt, e(me).title), C(un, e(me).blurb);
      }), _(L, de);
    };
    W(Y, (L) => {
      e(o) === "triage" && L(oe);
    });
  }
  var _e = v(Y, 2);
  {
    var Me = (L) => {
      var de = na(), Pe = Ge(de);
      wo(Pe, () => e(o), (dt) => {
        {
          let Nt = /* @__PURE__ */ U(() => e(o) === "grid" ? e(he) : ""), un = /* @__PURE__ */ U(() => e(o) === "grid" ? null : e(w)?.page_paths ?? null), vn = /* @__PURE__ */ U(() => e(o) === "triage"), en = /* @__PURE__ */ U(() => e(o) === "grid" && e(qe)), rn = /* @__PURE__ */ U(() => e(o) === "grid" ? e(wt) : "plain"), Jn = /* @__PURE__ */ U(() => e(o) === "grid" ? e(ge) : void 0), mn = /* @__PURE__ */ U(() => !e(ee)), Ta = /* @__PURE__ */ U(() => e(o) === "grid" && e(B) ? e(q) : null), Tn = /* @__PURE__ */ U(() => e(o) === "grid" ? an : null);
          Vn(
            wu(dt, {
              get key() {
                return e(Re);
              },
              get grouped() {
                return e(Nt);
              },
              fetchPage: dn,
              get total() {
                return e(un);
              },
              get triage() {
                return e(vn);
              },
              get excludedDirs() {
                return e(_t);
              },
              get selecting() {
                return e(en);
              },
              get selectedKeys() {
                return e(Ie);
              },
              get look() {
                return e(rn);
              },
              get tall() {
                return e(Jn);
              },
              get active() {
                return e(mn);
              },
              get dated() {
                return e(Ta);
              },
              get dates() {
                return e(Q);
              },
              onDay: xn,
              get onMenu() {
                return e(Tn);
              },
              onActivate: En,
              onOverride: Ne,
              onExcludeFolder: Pt,
              onSweepStart: on,
              onSweepMove: Ln,
              onSweepEnd: nn,
              onState: (Un) => m(z, { ...e(z), ...Le(Un) }, !0)
            }),
            (Un) => m(K, Un, !0),
            () => e(K)
          );
        }
      }), _(L, de);
    };
    W(_e, (L) => {
      (e(De) || e(o) === "grid") && L(Me);
    });
  }
  var Ke = v(_e, 2);
  {
    var ot = (L) => {
      var de = f2(), Pe = f(de);
      {
        var dt = (en) => {
          var rn = i2(), Jn = v(Ge(rn), 2);
          X("click", Jn, Vt), _(en, rn);
        }, Nt = (en) => {
          var rn = c2(), Jn = v(Ge(rn), 2);
          X("click", Jn, () => m(N, {}, !0)), _(en, rn);
        }, un = /* @__PURE__ */ U(() => Object.values(e(N)).some((en) => en.length)), vn = (en) => {
          var rn = d2(), Jn = v(Ge(rn), 2);
          {
            var mn = (Ta) => {
              var Tn = u2();
              X("click", Tn, () => location.assign("/add")), _(Ta, Tn);
            };
            W(Jn, (Ta) => {
              wn || Ta(mn);
            });
          }
          _(en, rn);
        };
        W(Pe, (en) => {
          e(ee) ? en(dt) : e(un) ? en(Nt, 1) : en(vn, -1);
        });
      }
      _(L, de);
    };
    W(Ke, (L) => {
      e(o) === "grid" && e(ue).total === 0 && !e(ue).loading && L(ot);
    });
  }
  var st = v(Ke, 2);
  {
    var Ct = (L) => {
      {
        let de = /* @__PURE__ */ U(() => JSON.stringify(e(Ye)));
        Vn(
          wu(L, {
            get key() {
              return e(de);
            },
            get grouped() {
              return e(he);
            },
            fetchPage: lr,
            get look() {
              return e(wt);
            },
            get tall() {
              return e(ge);
            },
            onMenu: an,
            onActivate: En,
            onState: (Pe) => m(be, { ...e(be), ...Le(Pe) }, !0)
          }),
          (Pe) => m(V, Pe, !0),
          () => e(V)
        );
      }
    };
    W(st, (L) => {
      e(ee) && L(Ct);
    });
  }
  var ln = v(Tr, 2);
  {
    var ba = (L) => {
      {
        let de = /* @__PURE__ */ U(() => wn ? null : e(G).name), Pe = /* @__PURE__ */ U(() => e(ee) ? null : (un) => St({ photo: un }, e(G).at)), dt = /* @__PURE__ */ U(() => wn ? null : Sr), Nt = /* @__PURE__ */ U(() => cs ? Kr : null);
        c_(L, {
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
            return e(fa);
          },
          onfix: sr,
          caption: Ka,
          get onsameday() {
            return e(Pe);
          },
          get back() {
            return e(da);
          },
          get forward() {
            return e(rr);
          },
          onstep: Br,
          get onreveal() {
            return e(dt);
          },
          get ontakeout() {
            return e(Nt);
          },
          get seeingOut() {
            return e(or);
          },
          onclose: Hr
        });
      }
    };
    W(ln, (L) => {
      e(G) && L(ba);
    });
  }
  var ya = v(ln, 2);
  {
    var cn = (L) => {
      {
        let de = /* @__PURE__ */ U(() => ea(e(pe)));
        Hi(L, {
          get x() {
            return e(pe).x;
          },
          get y() {
            return e(pe).y;
          },
          get items() {
            return e(de);
          },
          onclose: Da
        });
      }
    };
    W(ya, (L) => {
      e(pe) && L(cn);
    });
  }
  var qn = v(ya, 2);
  let Js;
  var Zs = f(qn);
  {
    var mf = (L) => {
      {
        let de = /* @__PURE__ */ U(() => e(E)?.text), Pe = /* @__PURE__ */ U(() => e(E)?.retries.size ? { label: "Try again", run: ne } : null);
        yu(L, {
          error: !0,
          get text() {
            return e(de);
          },
          get action() {
            return e(Pe);
          },
          onclose: () => m(E, null)
        });
      }
    };
    W(Zs, (L) => {
      e(E) && L(mf);
    });
  }
  var wf = v(Zs, 2);
  {
    var _f = (L) => {
      var de = na(), Pe = Ge(de);
      wo(Pe, () => e(F), (dt) => {
        {
          let Nt = /* @__PURE__ */ U(() => e(F)?.text), un = /* @__PURE__ */ U(() => e(F)?.undo ? { label: "Undo", run: e(F).undo } : null);
          yu(dt, {
            get text() {
              return e(Nt);
            },
            get action() {
              return e(un);
            },
            onclose: () => m(F, null)
          });
        }
      }), _(L, de);
    };
    W(wf, (L) => {
      e(F) && L(_f);
    });
  }
  I(() => {
    Ea = Ve(Tr, 1, "shell", null, Ea, { bare: e(o) === "grid" }), Js = Ve(qn, 1, "status", null, Js, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(G) || e(qe) && !e(ee))
    });
  }), _(n, pn), Dt();
}
Bt(["click"]);
const jo = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function xu(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function g2(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function ku({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function p2(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const m2 = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, Su = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var w2 = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), _2 = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), b2 = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), y2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), x2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), k2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), S2 = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), M2 = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), E2 = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), T2 = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), A2 = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), R2 = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), P2 = /* @__PURE__ */ M("<button><!> <!></button>"), z2 = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), O2 = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), L2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), C2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), N2 = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), I2 = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), D2 = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function j2(n, t) {
  It(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ J((() => {
    const he = new URLSearchParams(location.search).get("list");
    return jo.find((xe) => xe.list === he) ?? jo[0];
  })()), o = /* @__PURE__ */ J([]), l = /* @__PURE__ */ J(null), i = /* @__PURE__ */ J(null), c = /* @__PURE__ */ J(!1), u = /* @__PURE__ */ J(""), d = null, g = /* @__PURE__ */ J(null), h = 0, w = /* @__PURE__ */ J(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), k = 0, b = /* @__PURE__ */ J(!1), p = /* @__PURE__ */ J(!1), y = /* @__PURE__ */ J([]), S = /* @__PURE__ */ J(""), T = /* @__PURE__ */ J(
    null
    // `{x, y, s}`
  );
  const A = /* @__PURE__ */ U(() => e(p) || e(s).list === "rules");
  async function z(he = !1) {
    if (he && (e(c) || !e(l))) return;
    const xe = he ? h : ++h;
    m(c, !0), m(u, "");
    try {
      const Re = await Wt.out({ list: e(s).list, ...he ? e(l) : {} });
      if (xe !== h) return;
      m(o, he ? [...e(o), ...Re.photos] : Re.photos), m(l, Re.next), Re.counts && m(i, Re.counts);
    } catch (Re) {
      xe === h && m(u, Re.message, !0);
    } finally {
      xe === h && m(c, !1);
    }
  }
  function E(he) {
    history.replaceState(null, "", he === jo[0] ? "/out" : `/out?list=${he.list}`), m(s, he), m(o, []), m(l, null), d = null, m(y, []), N(), scrollTo(0, 0), z();
  }
  async function P(he, xe) {
    N();
    const Re = he.shiftKey ? d : null;
    if (e(A)) {
      m(y, g2(e(y), xu(e(o), xe, Re))), d = xe;
      return;
    }
    const Ue = Re === null ? !e(o)[xe].hidden : e(o)[Re].hidden, nt = xu(e(o), xe, Re);
    d = xe;
    try {
      const _t = await Wt.hide(nt, Ue);
      m(o, p2(e(o), _t.photos, _t.hidden)), m(i, { ...e(i), marked: _t.marked }), m(u, "");
    } catch (_t) {
      m(u, _t.message, !0);
    }
  }
  async function F(he) {
    try {
      await navigator.clipboard.writeText(he.join(`
`)), m(S, he.length === 1 ? "ID copied" : `${ft(he.length)} IDs copied`, !0), setTimeout(() => m(S, ""), 2e3);
    } catch (xe) {
      m(u, xe.message, !0);
    }
  }
  function j(he) {
    m(p, he, !0), m(y, []), d = null;
  }
  function O() {
    m(b, !1), N();
  }
  function D(he, xe) {
    if (he.pointerType !== "mouse" || xe.hidden && !e(b) || !xe.th) return;
    const Re = he.currentTarget.getBoundingClientRect();
    clearTimeout(k), k = setTimeout(
      () => {
        const Ue = Re.right + 540 < document.documentElement.clientWidth;
        m(w, {
          src: ku(xe, { large: !0, show: e(b) }),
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
  yn(() => (document.title = "Triaged out", z(), N)), zt(() => {
    if (e(o), !e(g) || !e(l)) return;
    const he = new IntersectionObserver(([xe]) => xe.isIntersecting && z(!0), { rootMargin: "1200px" });
    return he.observe(e(g)), () => he.disconnect();
  });
  var q = D2();
  Ot("scroll", bn, N), Ot("blur", bn, O), Ot("visibilitychange", $u, () => document.hidden && O());
  var B = Ge(q);
  Ao(B, { title: "Triaged out" });
  var te = v(B, 2), le = f(te), Q = f(le);
  bt(Q, 17, () => jo, (he) => he.list, (he, xe) => {
    var Re = _2(), Ue = f(Re), nt = v(Ue);
    {
      var _t = (Mt) => {
        var ie = w2(), ne = f(ie);
        I((Ae) => C(ne, Ae), [() => ft(e(i)[e(xe).list])]), _(Mt, ie);
      };
      W(nt, (Mt) => {
        e(i) && Mt(_t);
      });
    }
    I(() => {
      fe(Re, "aria-pressed", e(xe) === e(s)), C(Ue, e(xe).title);
    }), X("click", Re, () => E(e(xe))), _(he, Re);
  });
  var se = v(Q, 2), ge = f(se);
  {
    var G = (he) => {
      var xe = b2();
      I(() => fe(xe, "aria-pressed", e(p))), X("click", xe, () => j(!e(p))), _(he, xe);
    };
    W(ge, (he) => {
      e(s).list !== "rules" && he(G);
    });
  }
  var K = v(ge, 2), ee = f(K), V = v(le, 2), be = f(V), ye = v(be);
  {
    var ue = (he) => {
      var xe = hn();
      I((Re) => C(xe, `Another ${Re ?? ""} have no preview to show.`), [() => ft(e(i).no_preview)]), _(he, xe);
    };
    W(ye, (he) => {
      e(s).list === "rules" && e(i)?.no_preview && he(ue);
    });
  }
  var ve = v(V, 2);
  {
    var pe = (he) => {
      var xe = y2();
      _(he, xe);
    }, qe = (he) => {
      var xe = x2();
      _(he, xe);
    };
    W(ve, (he) => {
      e(A) ? he(pe) : e(s).list === "picked" && he(qe, 1);
    });
  }
  var Z = v(ve, 2);
  {
    var we = (he) => {
      var xe = k2();
      _(he, xe);
    };
    W(Z, (he) => {
      e(b) && he(we);
    });
  }
  var ce = v(Z, 2);
  {
    var me = (he) => {
      var xe = S2(), Re = f(xe);
      I(() => C(Re, `That did not work: ${e(u) ?? ""}`)), _(he, xe);
    };
    W(ce, (he) => {
      e(u) && he(me);
    });
  }
  var Je = v(ce, 2);
  bt(Je, 23, () => e(o), (he) => he.s, (he, xe, Re) => {
    var Ue = P2();
    let nt, _t;
    var Mt = f(Ue);
    {
      var ie = (Be) => {
        var Le = M2(), ct = v(f(Le), 2);
        {
          var ht = (kt) => {
            var gt = hn("Hidden from Claude");
            _(kt, gt);
          };
          W(ct, (kt) => {
            e(s).list !== "rules" && kt(ht);
          });
        }
        _(Be, Le);
      }, ne = (Be) => {
        var Le = T2(), ct = Ge(Le), ht = v(ct, 2);
        {
          var kt = (gt) => {
            var $ = E2();
            _(gt, $);
          };
          W(ht, (gt) => {
            e(xe).hidden && e(s).list !== "rules" && gt(kt);
          });
        }
        I((gt) => fe(ct, "src", gt), [() => ku(e(xe), { show: e(b) })]), _(Be, Le);
      }, Ae = (Be) => {
        var Le = A2(), ct = f(Le);
        I(() => C(ct, e(xe).name ?? "No preview")), _(Be, Le);
      };
      W(Mt, (Be) => {
        e(xe).hidden && !e(b) ? Be(ie) : e(xe).th ? Be(ne, 1) : Be(Ae, -1);
      });
    }
    var je = v(Mt, 2);
    {
      var it = (Be) => {
        var Le = R2(), ct = f(Le);
        I((ht) => C(ct, ht), [() => Su(e(xe))]), _(Be, Le);
      }, yt = /* @__PURE__ */ U(() => Su(e(xe)));
      W(je, (Be) => {
        e(yt) && Be(it);
      });
    }
    I(
      (Be, Le, ct) => {
        nt = Ve(Ue, 1, "photo svelte-g686va", null, nt, Be), fe(Ue, "aria-pressed", Le), fe(Ue, "aria-label", `${e(xe).name ?? "Unnamed" ?? ""}${e(xe).hidden ? ", hidden from Claude" : ""}`), fe(Ue, "title", e(xe).name), _t = Xt(Ue, "", _t, ct);
      },
      [
        () => ({
          hidden: e(xe).hidden,
          selected: e(y).includes(e(xe).s)
        }),
        () => e(A) ? e(y).includes(e(xe).s) : e(xe).hidden,
        () => ({
          "--shape": m2(e(xe)),
          "background-image": e(xe).hidden && !e(b) && e(xe).th ? `url(${qi(e(xe).th)})` : null
        })
      ]
    ), X("click", Ue, (Be) => P(Be, e(Re))), Ot("pointerenter", Ue, (Be) => D(Be, e(xe))), Ot("pointerleave", Ue, N), X("contextmenu", Ue, (Be) => {
      Be.preventDefault(), N(), m(T, { x: Be.clientX, y: Be.clientY, s: e(xe).s });
    }), _(he, Ue);
  });
  var et = v(Je, 2);
  {
    var De = (he) => {
      var xe = z2();
      _(he, xe);
    }, Oe = (he) => {
      var xe = O2(), Re = f(xe);
      I(() => C(Re, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), _(he, xe);
    };
    W(et, (he) => {
      e(c) ? he(De) : !e(o).length && !e(u) && he(Oe, 1);
    });
  }
  var Ze = v(et, 2);
  Vn(Ze, (he) => m(g, he), () => e(g));
  var Te = v(te, 2);
  {
    var Ye = (he) => {
      var xe = na(), Re = Ge(xe);
      wo(Re, () => e(T), (Ue) => {
        {
          let nt = /* @__PURE__ */ U(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((_t) => () => F([_t]))(e(T).s)
            }
          ]);
          Hi(Ue, {
            get x() {
              return e(T).x;
            },
            get y() {
              return e(T).y;
            },
            get items() {
              return e(nt);
            },
            onclose: () => m(T, null)
          });
        }
      }), _(he, xe);
    };
    W(Te, (he) => {
      e(T) && he(Ye);
    });
  }
  var rt = v(Te, 2);
  {
    var wt = (he) => {
      var xe = N2(), Re = f(xe);
      {
        var Ue = (_t) => {
          var Mt = L2(), ie = f(Mt);
          I(() => C(ie, e(S))), _(_t, Mt);
        }, nt = (_t) => {
          var Mt = C2(), ie = Ge(Mt), ne = f(ie), Ae = v(ie, 2), je = f(Ae), it = v(Ae, 2);
          I(
            (yt) => {
              C(ne, `${yt ?? ""} selected`), C(je, `Copy ${e(y).length === 1 ? "ID" : "IDs"}`);
            },
            [() => ft(e(y).length)]
          ), X("click", Ae, () => F(e(y))), X("click", it, () => m(y, [])), _(_t, Mt);
        };
        W(Re, (_t) => {
          e(S) ? _t(Ue) : _t(nt, -1);
        });
      }
      _(he, xe);
    };
    W(rt, (he) => {
      (e(y).length || e(S)) && he(wt);
    });
  }
  var Ie = v(rt, 2);
  {
    var Qe = (he) => {
      var xe = I2();
      let Re;
      I(() => {
        fe(xe, "src", e(w).src), Re = Xt(xe, "", Re, {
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
    fe(K, "aria-pressed", e(b)), C(ee, e(b) ? "Blur hidden photos" : "Show hidden photos"), C(be, `${e(s).about ?? ""} `);
  }), X("click", K, () => e(b) ? O() : m(b, !0)), _(n, q), Dt();
}
Bt(["click", "contextmenu"]);
var F2 = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), B2 = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), H2 = /* @__PURE__ */ M("<div></div> <!>", 1);
function bi(n, t) {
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
        const T = S.right + 340 < document.documentElement.clientWidth;
        m(
          i,
          {
            s: y.s,
            x: T ? S.right + 10 : S.left - 330,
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
  var g = H2();
  Ot("scroll", bn, d);
  var h = Ge(g);
  let w;
  bt(h, 23, () => t.faces, (p) => p.id, (p, y, S) => {
    var T = F2();
    let A;
    var z = f(T);
    I(
      (E, P, F) => {
        fe(T, "aria-pressed", E), fe(T, "aria-label", `Face ${e(S) + 1}${P ?? ""}`), A = Ve(T, 1, "svelte-1v0n1ex", null, A, F), fe(z, "src", `/f/${e(y).id ?? ""}`);
      },
      [
        () => a().has(e(y).id),
        () => a().has(e(y).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(y).id) })
      ]
    ), X("click", T, () => r()(e(y))), Ot("pointerenter", T, (E) => u(E, e(y))), Ot("pointerleave", T, d), _(p, T);
  });
  var k = v(h, 2);
  {
    var b = (p) => {
      var y = B2();
      let S;
      I(
        (T) => {
          fe(y, "src", T), S = Xt(y, "", S, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => As(e(i).s)]
      ), _(p, y);
    };
    W(k, (p) => {
      e(i) && p(b);
    });
  }
  I(() => w = Ve(h, 1, "faces svelte-1v0n1ex", null, w, { good: o() })), _(n, g), Dt();
}
Bt(["click"]);
var q2 = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), U2 = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), W2 = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function Mu(n, t) {
  It(t, !0);
  let a = re(t, "busy", 3, !1), r = /* @__PURE__ */ J(""), s = /* @__PURE__ */ J(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ J(Ht(
    /* @__PURE__ */ new Set()
    // the ones that are somebody else
  ));
  async function l() {
    if (e(s)) {
      m(s, null), m(o, /* @__PURE__ */ new Set(), !0);
      return;
    }
    try {
      m(s, (await Wt.faces({ grp: t.group.grp })).faces, !0);
    } catch (E) {
      t.onfail(E);
    }
  }
  function i(E) {
    E.preventDefault(), er(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(lg(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = W2(), u = f(c);
  bt(u, 20, () => t.group.faces.slice(0, 8), (E) => E, (E, P) => {
    var F = q2();
    I(() => fe(F, "src", `/f/${P ?? ""}`)), _(E, F);
  });
  var d = v(u, 2), g = f(d), h = v(g, 2), w = v(d, 2), k = f(w), b = f(k), p = v(k, 2), y = f(p), S = v(p, 2), T = f(S), A = v(w, 2);
  {
    var z = (E) => {
      var P = U2(), F = f(P), j = f(F), O = v(F, 2);
      bi(O, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (D) => m(o, li(e(o), D.id), !0)
      }), I((D) => C(j, D), [
        () => e(o).size ? `${ft(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), _(E, P);
    };
    W(A, (E) => {
      e(s) && E(z);
    });
  }
  I(
    (E, P) => {
      fe(g, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), fe(g, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = E, C(b, `${P ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), fe(p, "aria-expanded", e(s) !== null), C(y, e(s) ? "Hide them" : "See them all"), S.disabled = a(), C(T, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !er(e(r)),
      () => ft(t.group.photos)
    ]
  ), Ot("submit", d, i), ms(g, () => e(r), (E) => m(r, E)), X("click", p, l), X("click", S, () => t.onanswer({ action: "nobody", grp: t.group.grp })), _(n, c), Dt();
}
Bt(["click"]);
var Y2 = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), K2 = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), G2 = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), V2 = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), Eu = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), X2 = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), Tu = /* @__PURE__ */ M("<button> </button>"), J2 = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Z2 = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), Q2 = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), $2 = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function ex(n, t) {
  It(t, !0);
  let a = re(t, "busy", 3, !1), r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ J(Ht(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ J(Ht(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ J(""), c = /* @__PURE__ */ J(""), u = /* @__PURE__ */ J(!1);
  zt(() => {
    t.version;
    const B = t.person.id;
    let te = !0;
    return Wt.faces({ person: B }).then(
      (le) => {
        te && (m(r, le.faces), m(s, le.wrong), m(o, Mc(e(o), e(r)), !0), m(l, Mc(e(l), e(s)), !0));
      },
      (le) => te && t.onfail(le)
    ), () => te = !1;
  });
  const d = /* @__PURE__ */ U(() => cg(e(r) ?? [])), g = (B) => m(o, li(e(o), B.id), !0);
  async function h(B) {
    await t.onanswer(B) && (m(o, /* @__PURE__ */ new Set(), !0), m(i, ""));
  }
  async function w(B) {
    B.preventDefault();
    const te = er(e(c));
    if (!te || te === t.person.name) return m(u, !1);
    const le = t.people.find((Q) => Q.id !== t.person.id && Q.name.toLowerCase() === te.toLowerCase());
    le && !confirm(`${le.name} is already here. Make ${t.person.name} and ${le.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: te }) && m(u, !1);
  }
  function k() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = (B) => t.onanswer({ action: "yes", person: t.person.id, faces: B });
  var p = $2(), y = Ge(p), S = f(y);
  {
    var T = (B) => {
      var te = Y2(), le = f(te);
      vl(le, !0);
      var Q = v(le, 2), se = v(Q, 2);
      I(() => Q.disabled = a()), Ot("submit", te, w), ms(le, () => e(c), (ge) => m(c, ge)), X("click", se, () => m(u, !1)), _(B, te);
    }, A = (B) => {
      var te = K2(), le = Ge(te), Q = f(le), se = v(le, 2), ge = f(se), G = v(se, 2), K = v(G, 2);
      I(
        (ee) => {
          C(Q, t.person.name), C(ge, `See ${ee ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), K.disabled = a();
        },
        [() => ft(t.person.photos)]
      ), X("click", se, () => location.assign(`/?person=${t.person.id}`)), X("click", G, () => (m(c, t.person.name, !0), m(u, !0))), X("click", K, k), _(B, te);
    };
    W(S, (B) => {
      e(u) ? B(T) : B(A, -1);
    });
  }
  var z = v(y, 2);
  {
    var E = (B) => {
      var te = G2();
      _(B, te);
    }, P = (B) => {
      var te = V2(), le = f(te);
      I(() => C(le, `No faces are ${t.person.name ?? ""}’s any more.`)), _(B, te);
    }, F = (B) => {
      var te = X2(), le = Ge(te), Q = f(le);
      bt(Q, 17, () => e(d), (ee) => ee.level, (ee, V) => {
        var be = Eu(), ye = f(be), ue = v(ye), ve = f(ue);
        I(
          (pe) => {
            C(ye, `${e(V).title ?? ""} `), C(ve, pe);
          },
          [() => ft(e(V).faces.length)]
        ), X("click", be, () => document.getElementById(e(V).level)?.scrollIntoView({ behavior: "smooth" })), _(ee, be);
      });
      var se = v(Q, 2);
      {
        var ge = (ee) => {
          var V = Eu(), be = f(V), ye = v(be), ue = f(ye);
          I(
            (ve) => {
              C(be, `Not ${t.person.name ?? ""} `), C(ue, ve);
            },
            [() => ft(e(s).length)]
          ), X("click", V, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), _(ee, V);
        };
        W(se, (ee) => {
          e(s).length && ee(ge);
        });
      }
      var G = v(le, 2), K = f(G);
      I(() => C(K, `Press the ones that are not ${t.person.name ?? ""}.`)), _(B, te);
    };
    W(z, (B) => {
      e(r) === null ? B(E) : e(d).length ? B(F, -1) : B(P, 1);
    });
  }
  var j = v(z, 2);
  bt(j, 17, () => e(d), (B) => B.level, (B, te) => {
    const le = /* @__PURE__ */ U(() => e(te).faces.filter((ue) => !e(o).has(ue.id)).map((ue) => ue.id));
    var Q = J2(), se = f(Q), ge = f(se), G = f(ge), K = v(ge, 2);
    {
      var ee = (ue) => {
        var ve = Tu(), pe = f(ve);
        I(() => {
          ve.disabled = a() || !e(le).length, C(pe, e(le).length < e(te).faces.length ? "The unmarked ones are right" : "These are all right");
        }), X("click", ve, () => b(e(le))), _(ue, ve);
      };
      W(K, (ue) => {
        e(te).level !== "said" && ue(ee);
      });
    }
    var V = v(se, 2), be = f(V), ye = v(V, 2);
    bi(ye, {
      get faces() {
        return e(te).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: g
    }), I(() => {
      fe(Q, "id", e(te).level), C(G, e(te).title), C(be, e(te).about);
    }), _(B, Q);
  });
  var O = v(j, 2);
  {
    var D = (B) => {
      var te = Z2(), le = f(te), Q = f(le), se = f(Q), ge = v(Q, 2);
      {
        var G = (be) => {
          var ye = Tu(), ue = f(ye);
          I(
            (ve) => {
              ye.disabled = a(), C(ue, `${ve ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${ft(e(l).size)} are`
            ]
          ), X("click", ye, () => b([...e(l)])), _(be, ye);
        };
        W(ge, (be) => {
          e(l).size && be(G);
        });
      }
      var K = v(le, 2), ee = f(K), V = v(K, 2);
      bi(V, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (be) => m(l, li(e(l), be.id), !0)
      }), I(() => {
        C(se, `Not ${t.person.name ?? ""}`), C(ee, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), _(B, te);
    };
    W(O, (B) => {
      e(s).length && B(D);
    });
  }
  var N = v(O, 2);
  {
    var q = (B) => {
      var te = Q2(), le = f(te), Q = f(le), se = v(le, 2), ge = f(se), G = v(se, 2), K = v(G, 2), ee = v(K, 2);
      I(
        (V, be) => {
          C(Q, V), se.disabled = a(), C(ge, `Not ${t.person.name ?? ""}`), K.disabled = be;
        },
        [
          () => ft(e(o).size),
          () => a() || !er(e(i))
        ]
      ), Ot("submit", te, (V) => {
        V.preventDefault(), er(e(i)) && h({
          action: "name",
          name: er(e(i)),
          faces: [...e(o)]
        });
      }), X("click", se, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), ms(G, () => e(i), (V) => m(i, V)), X("click", ee, () => m(o, /* @__PURE__ */ new Set(), !0)), _(B, te);
    };
    W(N, (B) => {
      e(o).size && B(q);
    });
  }
  _(n, p), Dt();
}
Bt(["click"]);
var tx = /* @__PURE__ */ M("<option></option>"), nx = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), ax = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), rx = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), sx = /* @__PURE__ */ M('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), ox = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), lx = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), ix = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), cx = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), ux = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), dx = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), fx = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), vx = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), hx = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), gx = /* @__PURE__ */ M("<button>Show more</button>"), px = /* @__PURE__ */ M("<button> </button>"), mx = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), wx = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function _x(n, t) {
  It(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ J(null), s = /* @__PURE__ */ J(""), o = /* @__PURE__ */ J(!1), l = /* @__PURE__ */ J(0), i = /* @__PURE__ */ J(Ht(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ J(Ht(Sc)), u = /* @__PURE__ */ J(!1), d = /* @__PURE__ */ J(!1);
  const g = /* @__PURE__ */ U(() => e(r)?.people.find((Q) => Q.id === e(i)) ?? null), h = /* @__PURE__ */ U(() => og(e(r)?.groups ?? [])), w = /* @__PURE__ */ U(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), k = (Q) => m(s, Q.message, !0);
  let b = 0;
  async function p() {
    clearTimeout(b);
    try {
      m(r, await Wt.people()), Ti(l);
    } catch (Q) {
      k(Q);
    }
    e(r)?.matching && (b = setTimeout(p, 1200));
  }
  async function y(Q) {
    if (e(o)) return !1;
    m(o, !0), m(s, "");
    try {
      const { person: se } = await Wt.name(Q);
      return await p(), Q.action === "rename" && S(se, !0), !0;
    } catch (se) {
      return k(se), !1;
    } finally {
      m(o, !1);
    }
  }
  function S(Q, se = !1) {
    const ge = Q ? `/people?who=${Q}` : "/people";
    se ? history.replaceState(null, "", ge) : history.pushState(null, "", ge), m(i, Q, !0), scrollTo(0, 0);
  }
  yn(() => {
    p();
    const Q = ({ data: se }) => se.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", Q), () => {
      clearTimeout(b), navigator.serviceWorker?.removeEventListener("message", Q);
    };
  }), zt(() => {
    document.title = e(g) ? `${e(g).name} · People` : "People";
  });
  var T = wx();
  Ot("popstate", bn, () => m(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var A = Ge(T);
  Ao(A, { title: "People" });
  var z = v(A, 2);
  bt(z, 21, () => e(r)?.people ?? [], (Q) => Q.id, (Q, se) => {
    var ge = tx(), G = {};
    I(() => {
      G !== (G = e(se).name) && (ge.value = (ge.__value = e(se).name) ?? "");
    }), _(Q, ge);
  });
  var E = v(z, 2), P = f(E);
  {
    var F = (Q) => {
      var se = nx(), ge = f(se);
      I(() => C(ge, `That did not work: ${e(s) ?? ""}`)), _(Q, se);
    };
    W(P, (Q) => {
      e(s) && Q(F);
    });
  }
  var j = v(P, 2);
  {
    var O = (Q) => {
      var se = ax();
      _(Q, se);
    };
    W(j, (Q) => {
      e(r)?.failed && Q(O);
    });
  }
  var D = v(j, 2);
  {
    var N = (Q) => {
      var se = na(), ge = Ge(se);
      {
        var G = (K) => {
          var ee = rx();
          _(K, ee);
        };
        W(ge, (K) => {
          e(s) || K(G);
        });
      }
      _(Q, se);
    }, q = (Q) => {
      var se = sx();
      _(Q, se);
    }, B = (Q) => {
      var se = ox();
      _(Q, se);
    }, te = (Q) => {
      var se = lx(), ge = Ge(se), G = v(ge, 2);
      wo(G, () => e(g).id, (K) => {
        ex(K, {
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
      }), X("click", ge, () => S(null)), _(Q, se);
    }, le = (Q) => {
      var se = mx(), ge = Ge(se);
      {
        var G = (Te) => {
          var Ye = fx();
          bt(Ye, 21, () => e(r).people, (rt) => rt.id, (rt, wt) => {
            var Ie = dx(), Qe = f(Ie);
            {
              var he = (ne) => {
                var Ae = ix();
                I(() => fe(Ae, "src", `/f/${e(wt).face ?? ""}`)), _(ne, Ae);
              }, xe = (ne) => {
                var Ae = cx();
                _(ne, Ae);
              };
              W(Qe, (ne) => {
                e(wt).face ? ne(he) : ne(xe, -1);
              });
            }
            var Re = v(Qe, 2), Ue = f(Re), nt = v(Re, 2), _t = f(nt), Mt = v(nt, 2);
            {
              var ie = (ne) => {
                var Ae = ux(), je = f(Ae);
                I((it) => C(je, `${it ?? ""} to check`), [() => ft(e(wt).unsure)]), _(ne, Ae);
              };
              W(Mt, (ne) => {
                e(wt).unsure && ne(ie);
              });
            }
            I(
              (ne) => {
                C(Ue, e(wt).name), C(_t, `${ne ?? ""} ${e(wt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => ft(e(wt).photos)]
            ), X("click", Ie, () => S(e(wt).id)), _(rt, Ie);
          }), _(Te, Ye);
        };
        W(ge, (Te) => {
          e(r).people.length && Te(G);
        });
      }
      var K = v(ge, 2);
      {
        var ee = (Te) => {
          var Ye = hx(), rt = v(f(Ye), 4);
          bt(rt, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (Qe) => Qe.grp, (Qe, he) => {
            Mu(Qe, {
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
          var wt = v(rt, 2);
          {
            var Ie = (Qe) => {
              var he = vx(), xe = f(he), Re = f(xe);
              I((Ue) => C(Re, `Show all ${Ue ?? ""}`), [() => ft(e(h).pets.length)]), X("click", xe, () => m(d, !0)), _(Qe, he);
            };
            W(wt, (Qe) => {
              e(h).pets.length > a && !e(d) && Qe(Ie);
            });
          }
          _(Te, Ye);
        };
        W(K, (Te) => {
          e(h).pets.length && Te(ee);
        });
      }
      var V = v(K, 2), be = f(V), ye = f(be), ue = v(be, 2), ve = f(ue);
      {
        var pe = (Te) => {
          var Ye = hn("Finding more photos of the people you named…");
          _(Te, Ye);
        }, qe = (Te) => {
          var Ye = hn();
          I((rt) => C(Ye, `${rt ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => ft(e(h).likely.length)]), _(Te, Ye);
        }, Z = (Te) => {
          var Ye = hn("Everybody you seem to know has a name.");
          _(Te, Ye);
        };
        W(ve, (Te) => {
          e(r).matching ? Te(pe) : e(h).likely.length ? Te(qe, 1) : Te(Z, -1);
        });
      }
      var we = v(ve, 2);
      {
        var ce = (Te) => {
          var Ye = hn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          _(Te, Ye);
        };
        W(we, (Te) => {
          wn && Te(ce);
        });
      }
      var me = v(ue, 2);
      bt(me, 17, () => e(w).slice(0, e(c)), (Te) => Te.grp, (Te, Ye) => {
        Mu(Te, {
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
          var Ye = gx();
          X("click", Ye, () => m(c, e(c) + Sc)), _(Te, Ye);
        };
        W(et, (Te) => {
          e(w).length > e(c) && Te(De);
        });
      }
      var Oe = v(et, 2);
      {
        var Ze = (Te) => {
          var Ye = px(), rt = f(Ye);
          I((wt) => C(rt, `Include ${wt ?? ""} who look like strangers`), [() => ft(e(h).others.length)]), X("click", Ye, () => m(u, !0)), _(Te, Ye);
        };
        W(Oe, (Te) => {
          e(h).others.length && !e(u) && Te(Ze);
        });
      }
      I(() => C(ye, e(r).people.length ? "Who else is here" : "Who is here")), _(Q, se);
    };
    W(D, (Q) => {
      e(r) === null ? Q(N) : !e(r).ready && wn ? Q(q, 1) : e(r).ready ? e(g) ? Q(te, 3) : Q(le, -1) : Q(B, 2);
    });
  }
  _(n, T), Dt();
}
Bt(["click"]);
const bx = 6e4;
async function yx() {
  return (await fetch("/api/here", { cache: "no-store" }).catch(() => null))?.status === 401;
}
function xx(n) {
  return new Promise((t) => {
    const { port1: a, port2: r } = new MessageChannel();
    a.onmessage = t, setTimeout(t, 5e3), n.postMessage({ ask: "check" }, [r]);
  });
}
function kx() {
  async function n() {
    if (document.hidden || !navigator.onLine || !await yx()) return;
    const t = navigator.serviceWorker?.controller;
    t && await xx(t), location.replace("/login");
  }
  setInterval(n, bx), document.addEventListener("visibilitychange", n), window.addEventListener("online", n);
}
Ph();
Li();
document.documentElement.dataset.hosted !== void 0 && kx();
const Sx = { "/accounts": Eg, "/add": l1, "/people": _x, "/out": j2 };
Hv(Sx[location.pathname] ?? h2, { target: document.getElementById("app") });
