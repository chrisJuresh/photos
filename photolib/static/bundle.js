var dl = Array.isArray, Mf = Array.prototype.indexOf, Vo = Array.prototype.includes, fl = Array.from, Ef = Object.defineProperty, Lr = Object.getOwnPropertyDescriptor, Tf = Object.getOwnPropertyDescriptors, Ou = Object.prototype, Af = Array.prototype, yi = Object.getPrototypeOf, nc = Object.isExtensible;
function Ts(n) {
  return typeof n == "function";
}
const Qt = () => {
};
function Rf(n) {
  for (var t = 0; t < n.length; t++)
    n[t]();
}
function Lu() {
  var n, t, a = new Promise((r, s) => {
    n = r, t = s;
  });
  return { promise: a, resolve: n, reject: t };
}
function ki(n, t, a = !1) {
  return n === void 0 ? a ? (
    /** @type {() => V} */
    t()
  ) : (
    /** @type {V} */
    t
  ) : n;
}
function ls(n, t) {
  if (Array.isArray(n))
    return n;
  if (t === void 0 || !(Symbol.iterator in n))
    return Array.from(n);
  const a = [];
  for (const r of n)
    if (a.push(r), a.length === t) break;
  return a;
}
const Kn = 2, Ds = 4, vl = 8, Cu = 1 << 24, Ca = 16, Ia = 32, yr = 64, Kl = 128, Na = 512, jn = 1024, Fn = 2048, Ka = 4096, ca = 8192, ya = 16384, hs = 32768, Gl = 1 << 25, kr = 65536, Xo = 1 << 17, Pf = 1 << 18, Ks = 1 << 19, zf = 1 << 20, er = 1 << 25, ds = 65536, Jo = 1 << 21, Os = 1 << 22, Cr = 1 << 23, Nr = Symbol("$state"), Nu = Symbol("legacy props"), Of = Symbol(""), Iu = Symbol("attributes"), Vl = Symbol("class"), Xl = Symbol("style"), Jl = Symbol("text"), Fo = Symbol("form reset"), bo = new class extends Error {
  name = "StaleReactionError";
  message = "The reaction that called `getAbortSignal()` was re-run or destroyed";
}(), Lf = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  !!globalThis.document?.contentType && /* @__PURE__ */ globalThis.document.contentType.includes("xml")
);
function Du(n) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Cf() {
  throw new Error("https://svelte.dev/e/async_derived_orphan");
}
function Nf(n, t, a) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function If(n) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Df() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function jf(n) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Ff() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Bf(n) {
  throw new Error("https://svelte.dev/e/props_invalid_value");
}
function Hf() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function qf() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Uf() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Wf() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
const Yf = 1, Kf = 2, ju = 4, Gf = 8, Vf = 16, Xf = 1, Jf = 4, Zf = 8, Qf = 16, $f = 1, ev = 2, tv = 4, Fu = 1, nv = 2, Dn = Symbol("uninitialized"), av = "http://www.w3.org/1999/xhtml";
function rv() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function sv() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function ov() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Bu(n) {
  return n === this.v;
}
function lv(n, t) {
  return n != n ? t == t : n !== t || n !== null && typeof n == "object" || typeof n == "function";
}
function Hu(n) {
  return !lv(n, this.v);
}
const iv = [];
function ac(n, t = !1, a = !1) {
  return Bo(n, /* @__PURE__ */ new Map(), "", iv, null, a);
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
    if (dl(n)) {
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
    if (yi(n) === Ou) {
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
let ea = null;
function js(n) {
  ea = n;
}
function Dt(n, t = !1, a) {
  ea = {
    p: ea,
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
function jt(n) {
  var t = (
    /** @type {ComponentContext} */
    ea
  ), a = t.e;
  if (a !== null) {
    t.e = null;
    for (var r of a)
      id(r);
  }
  return n !== void 0 && (t.x = n), t.i = !0, ea = t.p, n ?? /** @type {T} */
  {};
}
function qu() {
  return !0;
}
let as = [];
function Uu() {
  var n = as;
  as = [], Rf(n);
}
function Ua(n) {
  if (as.length === 0 && !fo) {
    var t = as;
    queueMicrotask(() => {
      t === as && Uu();
    });
  }
  as.push(n);
}
function cv() {
  for (; as.length > 0; )
    Uu();
}
function Wu(n) {
  var t = Kt;
  if (t === null)
    return tn.f |= Cr, n;
  if ((t.f & hs) === 0 && (t.f & Ds) === 0)
    throw n;
  Or(n, t);
}
function Or(n, t) {
  if (!(t !== null && (t.f & ya) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & Kl) !== 0) {
        if ((t.f & hs) === 0)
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
const uv = -7169;
function zn(n, t) {
  n.f = n.f & uv | t;
}
function xi(n) {
  (n.f & Na) !== 0 || n.deps === null ? zn(n, jn) : zn(n, Ka);
}
function Yu(n) {
  if (n !== null)
    for (const t of n)
      (t.f & Kn) === 0 || (t.f & ds) === 0 || (t.f ^= ds, Yu(
        /** @type {Derived} */
        t.deps
      ));
}
function Ku(n, t, a) {
  (n.f & Fn) !== 0 ? t.add(n) : (n.f & Ka) !== 0 && a.add(n), Yu(n.deps), zn(n, jn);
}
let Po = !1;
function dv(n) {
  var t = Po;
  try {
    return Po = !1, [n(), Po];
  } finally {
    Po = t;
  }
}
function hl(n, t) {
  if (t) {
    const a = document.body;
    n.autofocus = !0, Ua(() => {
      document.activeElement === a && n.focus();
    });
  }
}
let rc = !1;
function fv() {
  rc || (rc = !0, document.addEventListener(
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
function vv(n, t, a, r = !0) {
  r && a();
  for (var s of t)
    n.addEventListener(s, a);
  xo(() => {
    for (var o of t)
      n.removeEventListener(o, a);
  });
}
function sr(n) {
  var t = tn, a = Kt;
  Da(null), rr(null);
  try {
    return n();
  } finally {
    Da(t), rr(a);
  }
}
function Gu(n, t, a, r = a) {
  n.addEventListener(t, () => sr(a));
  const s = (
    /** @type {any} */
    n[Fo]
  );
  s ? n[Fo] = () => {
    s(), r(!0);
  } : n[Fo] = () => r(!0), fv();
}
function Vu(n) {
  let t = 0, a = fs(0), r;
  return () => {
    Ai() && (e(a), So(() => (t === 0 && (r = bn(() => n(() => vo(a)))), t += 1, () => {
      Ua(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, vo(a));
      });
    })));
  };
}
var hv = kr | Ks;
function gv(n, t, a, r) {
  new pv(n, t, a, r);
}
class pv {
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
  #w = Vu(() => (this.#d = fs(this.#g), () => {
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
    Kt.b, this.transform_error = s ?? this.parent?.transform_error ?? ((o) => o), this.#r = Vs(() => {
      this.#v();
    }, hv);
  }
  #m() {
    try {
      this.#o = Oa(() => this.#l(this.#e));
    } catch (t) {
      this.error(t);
    }
  }
  /**
   * @param {unknown} error The deserialized error from the server's hydration comment
   */
  #y(t) {
    const a = this.#t.failed, { reset: r, invoke_onerror: s } = this.#_(t);
    Ua(s), a && (this.#i = Oa(() => {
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
        ov();
        return;
      }
      a = !0, r && Wf(), this.#i !== null && cs(this.#i, () => {
        this.#i = null;
      }), this.#h(() => {
        this.#v();
      });
    };
    return { reset: s, invoke_onerror: () => {
      try {
        r = !0, this.#t.onerror?.(t, s), r = !1;
      } catch (l) {
        Or(l, this.#r && this.#r.parent);
      }
    } };
  }
  #k() {
    const t = this.#t.pending;
    t && (this.is_pending = !0, this.#a = Oa(() => t(this.#e)), Ua(() => {
      var a = this.#s = document.createDocumentFragment(), r = wr();
      a.append(r), this.#o = this.#h(() => Oa(() => this.#l(r))), this.#c === 0 && (this.#e.before(a), this.#s = null, cs(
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
      if (this.is_pending = this.has_pending_snippet(), this.#c = 0, this.#g = 0, this.#o = Oa(() => {
        this.#l(this.#e);
      }), this.#c > 0) {
        var t = this.#s = document.createDocumentFragment();
        Pi(this.#o, t);
        const a = (
          /** @type {(anchor: Node) => void} */
          this.#t.pending
        );
        this.#a = Oa(() => a(this.#e));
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
    Ku(t, this.#f, this.#p);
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
    var a = Kt, r = tn, s = ea;
    rr(this.#r), Da(this.#r), js(this.#r.ctx);
    try {
      return Ir.ensure(), t();
    } catch (o) {
      return Wu(o), null;
    } finally {
      rr(a), Da(r), js(s);
    }
  }
  /**
   * Updates the pending count associated with the currently visible pending snippet,
   * if any, such that we can replace the snippet with content once work is done
   * @param {1 | -1} d
   * @param {Batch} batch
   */
  #x(t, a) {
    if (!this.has_pending_snippet()) {
      this.parent && this.parent.#x(t, a);
      return;
    }
    this.#c += t, this.#c === 0 && (this.#b(a), this.#a && cs(this.#a, () => {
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
    this.#x(t, a), this.#g += t, !(!this.#d || this.#u) && (this.#u = !0, Ua(() => {
      this.#u = !1, this.#d && Fs(this.#d, this.#g);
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
          return Oa(() => {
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
          return Or(
            i,
            /** @type {Effect} */
            this.#r.parent
          ), null;
        }
      }));
    };
    Ua(() => {
      var s;
      try {
        s = this.transform_error(t);
      } catch (o) {
        Or(o, this.#r && this.#r.parent);
        return;
      }
      s !== null && typeof s == "object" && typeof /** @type {any} */
      s.then == "function" ? s.then(
        r,
        /** @param {unknown} e */
        (o) => Or(o, this.#r && this.#r.parent)
      ) : r(s);
    });
  }
}
function mv(n, t, a, r) {
  const s = po;
  var o = n.filter((w) => !w.settled), l = t.map(s);
  if (a.length === 0 && o.length === 0) {
    r(l);
    return;
  }
  var i = (
    /** @type {Effect} */
    Kt
  ), c = wv(), u = o.length === 1 ? o[0].promise : o.length > 1 ? Promise.all(o.map((w) => w.promise)) : null;
  function d(w) {
    if ((i.f & ya) === 0) {
      c();
      try {
        r([...l, ...w]);
      } catch (x) {
        Or(x, i);
      }
      Zo();
    }
  }
  var g = Xu();
  if (a.length === 0) {
    u.then(() => d([])).finally(g);
    return;
  }
  function h() {
    Promise.all(a.map((w) => /* @__PURE__ */ _v(w))).then(d).catch((w) => Or(w, i)).finally(g);
  }
  u ? u.then(() => {
    c(), h(), Zo();
  }) : h();
}
function wv() {
  var n = (
    /** @type {Effect} */
    Kt
  ), t = tn, a = ea, r = (
    /** @type {Batch} */
    Yt
  );
  return function(o = !0) {
    rr(n), Da(t), js(a), o && (n.f & ya) === 0 && (r?.activate(), r?.apply());
  };
}
function Zo(n = !0) {
  rr(null), Da(null), js(null), n && Yt?.deactivate();
}
function Xu() {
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
  var t = Kn | Fn;
  return Kt !== null && (Kt.f |= Ks), {
    ctx: ea,
    deps: null,
    effects: null,
    equals: Bu,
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
function _v(n, t, a) {
  let r = (
    /** @type {Effect | null} */
    Kt
  );
  r === null && Cf();
  var s = (
    /** @type {Promise<V>} */
    /** @type {unknown} */
    void 0
  ), o = fs(
    /** @type {V} */
    Dn
  ), l = !tn, i = /* @__PURE__ */ new Set();
  return Cv(() => {
    var c = (
      /** @type {Effect} */
      Kt
    ), u = Lu();
    s = u.promise;
    try {
      Promise.resolve(n()).then(u.resolve, (w) => {
        w !== bo && u.reject(w);
      }).finally(Zo);
    } catch (w) {
      u.reject(w), Zo();
    }
    var d = (
      /** @type {Batch} */
      Yt
    );
    if (l) {
      if ((c.f & hs) !== 0)
        var g = Xu();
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
    const h = (w, x = void 0) => {
      g?.(), i.delete(u), x !== ro && (d.activate(), x ? (o.f |= Cr, Fs(o, x)) : ((o.f & Cr) !== 0 && (o.f ^= Cr), Fs(o, w)), d.deactivate());
    };
    u.promise.then(h, (w) => h(null, w || "unknown"));
  }), xo(() => {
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
function q(n) {
  const t = /* @__PURE__ */ po(n);
  return vd(t), t;
}
// @__NO_SIDE_EFFECTS__
function yo(n) {
  const t = /* @__PURE__ */ po(n);
  return t.equals = Hu, t;
}
function bv(n) {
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
  (r.f & (ya | ca)) !== 0)
    return rv(), n.v;
  rr(r);
  try {
    n.f &= ~ds, bv(n), t = md(n);
  } finally {
    rr(a);
  }
  return t;
}
function Ju(n) {
  var t = Si(n);
  if (!n.equals(t) && (n.wv = gd(), (!Yt?.is_fork || n.deps === null) && (Yt !== null ? (Yt.capture(n, t, !0), Zl?.capture(n, t, !0)) : n.v = t, n.deps === null))) {
    zn(n, jn);
    return;
  }
  xr || (Wa !== null ? (Ai() || Yt?.is_fork) && Wa.set(n, t) : xi(n));
}
function yv(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      (t.teardown || t.ac) && (t.teardown?.(), t.ac !== null && sr(() => {
        t.ac.abort(bo), t.ac = null;
      }), t.fn !== null && (t.teardown = Qt), mo(t, 0), Ri(t));
}
function Zu(n) {
  if (n.effects !== null)
    for (const t of n.effects)
      t.teardown && t.fn !== null && Bs(t);
}
let xl = null, ys = null, Yt = null, Zl = null, Wa = null, Ql = null, fo = !1, Sl = !1, As = null, Ho = null;
var sc = 0;
let kv = 1;
class Ir {
  id = kv++;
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
    ys === null ? xl = ys = this : (ys.#t = this, this.#n = ys), ys = this;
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
        zn(s, Fn), a(s);
      for (s of r.m)
        zn(s, Ka), a(s);
    }
    this.#p.add(t);
  }
  #m() {
    this.#e = !0, sc++ > 1e3 && (this.#h(), Sv());
    for (const c of this.#c)
      this.#u.delete(c), zn(c, Fn), this.schedule(c);
    for (const c of this.#u)
      zn(c, Ka), this.schedule(c);
    const t = this.#s;
    this.#s = [], this.apply();
    var a = As = [], r = [], s = Ho = [];
    for (const c of t)
      try {
        this.#y(c, a, r);
      } catch (u) {
        throw ed(c), this.#w() || this.discard(), u;
      }
    if (Yt = null, s.length > 0) {
      var o = Ir.ensure();
      for (const c of s)
        o.schedule(c);
    }
    if (As = null, Ho = null, this.#w()) {
      this.#v(r), this.#v(a);
      for (const [c, u] of this.#f)
        $u(c, u);
      s.length > 0 && /** @type {unknown} */
      Yt.#m();
      return;
    }
    const l = this.#_();
    if (l) {
      this.#v(r), this.#v(a), l.#k(this);
      return;
    }
    this.#c.clear(), this.#u.clear();
    for (const c of this.#l) c(this);
    this.#l.clear(), Zl = this, oc(r), oc(a), Zl = null, this.#i?.resolve();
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
      var o = s.f, l = (o & (Ia | yr)) !== 0, i = l && (o & jn) !== 0, c = i || (o & ca) !== 0 || this.#f.has(s);
      if (!c && s.fn !== null) {
        l ? s.f ^= jn : (o & Ds) !== 0 ? a.push(s) : Mo(s) && ((o & Ca) !== 0 && this.#u.add(s), Bs(s));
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
  #k(t) {
    for (const [r, s] of t.current)
      !this.previous.has(r) && t.previous.has(r) && this.previous.set(r, t.previous.get(r)), this.current.set(r, s);
    for (const [r, s] of t.async_deriveds) {
      const o = this.async_deriveds.get(r);
      o && s.promise.then(o.resolve).catch(o.reject);
    }
    t.async_deriveds.clear(), this.transfer_effects(t.#c, t.#u);
    const a = (r) => {
      var s = r.reactions;
      if (s !== null && !((r.f & Kn) !== 0 && (r.f & (Fn | Ka)) === 0))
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
            o & (Os | Ca) && !this.async_deriveds.has(l) && (this.#u.delete(l), zn(l, Fn), this.schedule(l));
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
      Ku(t[a], this.#c, this.#u);
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values
   * @param {Value} source
   * @param {any} value
   * @param {boolean} [is_derived]
   */
  capture(t, a, r = !1) {
    t.v !== Dn && !this.previous.has(t) && this.previous.set(t, t.v), (t.f & Cr) === 0 && (this.current.set(t, [a, r]), Wa?.set(t, a)), this.is_fork || (t.v = a);
  }
  activate() {
    Yt = this;
  }
  deactivate() {
    Yt = null, Wa = null;
  }
  flush() {
    try {
      Sl = !0, Yt = this, this.#m();
    } finally {
      sc = 0, Ql = null, As = null, Ho = null, Sl = !1, Yt = null, Wa = null, is.clear();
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
      for (const [h, [w, x]] of this.current) {
        if (g.current.has(h)) {
          var r = (
            /** @type {[any, boolean]} */
            g.current.get(h)[0]
          );
          if (t && w !== r)
            g.current.set(h, [w, x]);
          else
            continue;
        }
        a.push(h);
      }
      if (t)
        for (const [h, w] of this.async_deriveds) {
          const x = g.async_deriveds.get(h);
          x && w.promise.then(x.resolve).catch(x.reject);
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
                (w.f & (Ca | Os)) !== 0 ? g.schedule(w) : g.#v([w]);
              });
          g.activate();
          var l = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
          for (var c of a)
            Qu(c, o, l, i);
          i = /* @__PURE__ */ new Map();
          var u = [...g.current].filter(([h, w]) => {
            const x = this.current.get(h);
            return x ? x[0] !== w[0] || x[1] !== w[1] : !0;
          }).map(([h]) => h);
          if (u.length > 0)
            for (const h of this.#g)
              (h.f & (ya | ca | Xo)) === 0 && Mi(h, u, i) && ((h.f & (Os | Ca)) !== 0 ? (zn(h, Fn), g.schedule(h)) : g.#c.add(h));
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
    this.#d || (this.#d = !0, Ua(() => {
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
    return (this.#i ??= Lu()).promise;
  }
  static ensure() {
    if (Yt === null) {
      const t = Yt = new Ir();
      !Sl && !fo && Ua(() => {
        t.#e || t.flush();
      });
    }
    return Yt;
  }
  apply() {
    {
      Wa = null;
      return;
    }
  }
  /**
   *
   * @param {Effect} effect
   */
  schedule(t) {
    if (Ql = t, t.b?.is_pending && (t.f & (Ds | vl | Cu)) !== 0 && (t.f & hs) === 0) {
      t.b.defer_effect(t);
      return;
    }
    for (var a = t; a.parent !== null; ) {
      a = a.parent;
      var r = a.f;
      if (As !== null && a === Kt && (tn === null || (tn.f & Kn) === 0))
        return;
      if ((r & (yr | Ia)) !== 0) {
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
      t === null ? xl = a : t.#t = a, a === null ? ys = t : a.#n = t, this.linked = !1;
    }
  }
}
function xv(n) {
  var t = fo;
  fo = !0;
  try {
    for (var a; ; ) {
      if (cv(), Yt === null)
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
function Sv() {
  try {
    Ff();
  } catch (n) {
    Or(n, Ql);
  }
}
let vr = null;
function oc(n) {
  var t = n.length;
  if (t !== 0) {
    for (var a = 0; a < t; ) {
      var r = n[a++];
      if ((r.f & (ya | ca)) === 0 && Mo(r) && (vr = /* @__PURE__ */ new Set(), Bs(r), r.deps === null && r.first === null && r.nodes === null && r.teardown === null && r.ac === null && ud(r), vr?.size > 0)) {
        is.clear();
        for (const s of vr) {
          if ((s.f & (ya | ca)) !== 0) continue;
          const o = [s];
          let l = s.parent;
          for (; l !== null; )
            vr.has(l) && (vr.delete(l), o.push(l)), l = l.parent;
          for (let i = o.length - 1; i >= 0; i--) {
            const c = o[i];
            (c.f & (ya | ca)) === 0 && Bs(c);
          }
        }
        vr.clear();
      }
    }
    vr = null;
  }
}
function Qu(n, t, a, r) {
  if (!a.has(n) && (a.add(n), n.reactions !== null))
    for (const s of n.reactions) {
      const o = s.f;
      (o & Kn) !== 0 ? Qu(
        /** @type {Derived} */
        s,
        t,
        a,
        r
      ) : (o & (Os | Ca)) !== 0 && (o & Fn) === 0 && Mi(s, t, r) && (zn(s, Fn), Ei(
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
      if (Vo.call(t, s))
        return !0;
      if ((s.f & Kn) !== 0 && Mi(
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
function $u(n, t) {
  if (!((n.f & Ia) !== 0 && (n.f & jn) !== 0)) {
    (n.f & Fn) !== 0 ? t.d.push(n) : (n.f & Ka) !== 0 && t.m.push(n), zn(n, jn);
    for (var a = n.first; a !== null; )
      $u(a, t), a = a.next;
  }
}
function ed(n) {
  zn(n, jn);
  for (var t = n.first; t !== null; )
    ed(t), t = t.next;
}
let Qo = /* @__PURE__ */ new Set();
const is = /* @__PURE__ */ new Map();
let td = !1;
function fs(n, t) {
  var a = {
    f: 0,
    // TODO ideally we could skip this altogether, but it causes type errors
    v: n,
    reactions: null,
    equals: Bu,
    rv: 0,
    wv: 0
  };
  return a;
}
// @__NO_SIDE_EFFECTS__
function Z(n, t) {
  const a = fs(n);
  return vd(a), a;
}
// @__NO_SIDE_EFFECTS__
function Mv(n, t = !1, a = !0) {
  const r = fs(n);
  return t || (r.equals = Hu), r;
}
function p(n, t, a = !1) {
  tn !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ya || (tn.f & Xo) !== 0) && qu() && (tn.f & (Kn | Ca | Os | Xo)) !== 0 && (ar === null || !ar.has(n)) && Uf();
  let r = a ? qt(t) : t;
  return Fs(n, r, Ho);
}
function Fs(n, t, a = null) {
  if (!n.equals(t)) {
    is.set(n, xr ? t : n.v);
    var r = Ir.ensure();
    if (r.capture(n, t), (n.f & Kn) !== 0) {
      const s = (
        /** @type {Derived} */
        n
      );
      (n.f & Fn) !== 0 && Si(s), Wa === null && xi(s);
    }
    n.wv = gd(), nd(n, Fn, a), Kt !== null && (Kt.f & jn) !== 0 && (Kt.f & (Ia | yr)) === 0 && (Pa === null ? Dv([n]) : Pa.push(n)), !r.is_fork && Qo.size > 0 && !td && Ev();
  }
  return t;
}
function Ev() {
  td = !1;
  for (const n of Qo) {
    (n.f & jn) !== 0 && zn(n, Ka);
    let t;
    try {
      t = Mo(n);
    } catch {
      t = !0;
    }
    t && Bs(n);
  }
  Qo.clear();
}
function Ti(n, t = 1) {
  var a = e(n), r = t === 1 ? a++ : a--;
  return p(n, a), r;
}
function vo(n) {
  p(n, n.v + 1);
}
function nd(n, t, a) {
  var r = n.reactions;
  if (r !== null)
    for (var s = r.length, o = 0; o < s; o++) {
      var l = r[o], i = l.f, c = (i & Fn) === 0;
      if (c && zn(l, t), (i & Xo) !== 0)
        Qo.add(
          /** @type {Effect} */
          l
        );
      else if ((i & Kn) !== 0) {
        var u = (
          /** @type {Derived} */
          l
        );
        Wa?.delete(u), (i & ds) === 0 && (i & Na && (Kt === null || (Kt.f & Jo) === 0) && (l.f |= ds), nd(u, Ka, a));
      } else if (c) {
        var d = (
          /** @type {Effect} */
          l
        );
        (i & Ca) !== 0 && vr !== null && vr.add(d), a !== null ? a.push(d) : Ei(d);
      }
    }
}
function qt(n) {
  if (typeof n != "object" || n === null || Nr in n)
    return n;
  const t = yi(n);
  if (t !== Ou && t !== Af)
    return n;
  var a = /* @__PURE__ */ new Map(), r = dl(n), s = /* @__PURE__ */ Z(0), o = us, l = (i) => {
    if (us === o)
      return i();
    var c = tn, u = us;
    Da(null), cc(o);
    var d = i();
    return Da(c), cc(u), d;
  };
  return r && a.set("length", /* @__PURE__ */ Z(
    /** @type {any[]} */
    n.length
  )), new Proxy(
    /** @type {any} */
    n,
    {
      defineProperty(i, c, u) {
        (!("value" in u) || u.configurable === !1 || u.enumerable === !1 || u.writable === !1) && Hf();
        var d = a.get(c);
        return d === void 0 ? l(() => {
          var g = /* @__PURE__ */ Z(u.value);
          return a.set(c, g), g;
        }) : p(d, u.value, !0), !0;
      },
      deleteProperty(i, c) {
        var u = a.get(c);
        if (u === void 0) {
          if (c in i) {
            const d = l(() => /* @__PURE__ */ Z(Dn));
            a.set(c, d), vo(s);
          }
        } else
          p(u, Dn), vo(s);
        return !0;
      },
      get(i, c, u) {
        if (c === Nr)
          return n;
        var d = a.get(c), g = c in i;
        if (d === void 0 && (!g || Lr(i, c)?.writable) && (d = l(() => {
          var w = qt(g ? i[c] : Dn), x = /* @__PURE__ */ Z(w);
          return x;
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
        if (c === Nr)
          return !0;
        var u = a.get(c), d = u !== void 0 && u.v !== Dn || Reflect.has(i, c);
        if (u !== void 0 || Kt !== null && (!d || Lr(i, c)?.writable)) {
          u === void 0 && (u = l(() => {
            var h = d ? qt(i[c]) : Dn, w = /* @__PURE__ */ Z(h);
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
            var x = a.get(w + "");
            x !== void 0 ? p(x, Dn) : w in i && (x = l(() => /* @__PURE__ */ Z(Dn)), a.set(w + "", x));
          }
        if (g === void 0)
          (!h || Lr(i, c)?.writable) && (g = l(() => /* @__PURE__ */ Z(void 0)), p(g, qt(u)), a.set(c, g));
        else {
          h = g.v !== Dn;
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
        qf();
      }
    }
  );
}
function lc(n) {
  try {
    if (n !== null && typeof n == "object" && Nr in n)
      return n[Nr];
  } catch {
  }
  return n;
}
function Tv(n, t) {
  return Object.is(lc(n), lc(t));
}
var yn, ad, rd, sd, od;
function Av() {
  if (yn === void 0) {
    yn = window, ad = document, rd = /Firefox/.test(navigator.userAgent);
    var n = Element.prototype, t = Node.prototype, a = Text.prototype;
    sd = Lr(t, "firstChild").get, od = Lr(t, "nextSibling").get, nc(n) && (n[Vl] = void 0, n[Iu] = null, n[Xl] = void 0, n.__e = void 0), nc(a) && (a[Jl] = void 0);
  }
}
function wr(n = "") {
  return document.createTextNode(n);
}
// @__NO_SIDE_EFFECTS__
function hr(n) {
  return (
    /** @type {TemplateNode | null} */
    sd.call(n)
  );
}
// @__NO_SIDE_EFFECTS__
function ko(n) {
  return (
    /** @type {TemplateNode | null} */
    od.call(n)
  );
}
function f(n, t) {
  return /* @__PURE__ */ hr(n);
}
function Ye(n, t = !1) {
  {
    var a = /* @__PURE__ */ hr(n);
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
function Rv(n) {
  n.textContent = "";
}
function ld() {
  return !1;
}
function Pv(n, t, a) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    a ? document.createElement(n, { is: a }) : document.createElement(n)
  );
}
function zv(n) {
  Kt === null && (tn === null && jf(), Df()), xr && If();
}
function Ov(n, t) {
  var a = t.last;
  a === null ? t.last = t.first = n : (a.next = n, n.prev = a, t.last = n);
}
function Sr(n, t) {
  var a = Kt;
  a !== null && (a.f & ca) !== 0 && (n |= ca);
  var r = {
    ctx: ea,
    deps: null,
    nodes: null,
    f: n | Fn | Na,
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
  if ((n & Ds) !== 0)
    As !== null ? As.push(r) : Ir.ensure().schedule(r);
  else if (t !== null) {
    try {
      Bs(r);
    } catch (l) {
      throw wa(r), l;
    }
    s.deps === null && s.teardown === null && s.nodes === null && s.first === s.last && // either `null`, or a singular child
    (s.f & Ks) === 0 && (s = s.first, (n & Ca) !== 0 && (n & kr) !== 0 && s !== null && (s.f |= kr));
  }
  if (s !== null && (s.parent = a, a !== null && Ov(s, a), tn !== null && (tn.f & Kn) !== 0 && (n & yr) === 0)) {
    var o = (
      /** @type {Derived} */
      tn
    );
    (o.effects ??= []).push(s);
  }
  return r;
}
function Ai() {
  return tn !== null && !Ya;
}
function xo(n) {
  const t = Sr(vl, null);
  return zn(t, jn), t.teardown = n, t;
}
function Tt(n) {
  zv();
  var t = (
    /** @type {Effect} */
    Kt.f
  ), a = !tn && (t & Ia) !== 0 && ea !== null && !ea.i;
  if (a) {
    var r = (
      /** @type {ComponentContext} */
      ea
    );
    (r.e ??= []).push(n);
  } else
    return id(n);
}
function id(n) {
  return Sr(Ds | zf, n);
}
function Lv(n) {
  Ir.ensure();
  const t = Sr(yr | Ks, n);
  return (a = {}) => new Promise((r) => {
    a.outro ? cs(t, () => {
      wa(t), r(void 0);
    }) : (wa(t), r(void 0));
  });
}
function Gs(n) {
  return Sr(Ds, n);
}
function Cv(n) {
  return Sr(Os | Ks, n);
}
function So(n, t = 0) {
  return Sr(vl | t, n);
}
function N(n, t = [], a = [], r = []) {
  mv(r, t, a, (s) => {
    Sr(vl, () => {
      n(...s.map(e));
    });
  });
}
function Vs(n, t = 0) {
  var a = Sr(Ca | t, n);
  return a;
}
function Oa(n) {
  return Sr(Ia | Ks, n);
}
function cd(n) {
  var t = n.teardown;
  if (t !== null) {
    const a = xr, r = tn;
    ic(!0), Da(null);
    try {
      t.call(null);
    } finally {
      ic(a), Da(r);
    }
  }
}
function Ri(n, t = !1) {
  var a = n.first;
  for (n.first = n.last = null; a !== null; ) {
    const s = a.ac;
    s !== null && sr(() => {
      s.abort(bo);
    });
    var r = a.next;
    (a.f & yr) !== 0 ? a.parent = null : wa(a, t), a = r;
  }
}
function Nv(n) {
  for (var t = n.first; t !== null; ) {
    var a = t.next;
    (t.f & Ia) === 0 && wa(t), t = a;
  }
}
function wa(n, t = !0) {
  var a = !1;
  (t || (n.f & Pf) !== 0) && n.nodes !== null && n.nodes.end !== null && (Iv(
    n.nodes.start,
    /** @type {TemplateNode} */
    n.nodes.end
  ), a = !0), n.f |= Gl, Ri(n, t && !a), mo(n, 0);
  var r = n.nodes && n.nodes.t;
  if (r !== null)
    for (const o of r)
      o.stop();
  cd(n), n.f ^= Gl, n.f |= ya;
  var s = n.parent;
  s !== null && s.first !== null && ud(n), n.next = n.prev = n.teardown = n.ctx = n.deps = n.fn = n.nodes = n.ac = n.b = null;
}
function Iv(n, t) {
  for (; n !== null; ) {
    var a = n === t ? null : /* @__PURE__ */ ko(n);
    n.remove(), n = a;
  }
}
function ud(n) {
  var t = n.parent, a = n.prev, r = n.next;
  a !== null && (a.next = r), r !== null && (r.prev = a), t !== null && (t.first === n && (t.first = r), t.last === n && (t.last = a));
}
function cs(n, t, a = !0) {
  var r = [];
  dd(n, r, !0);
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
function dd(n, t, a) {
  if ((n.f & ca) === 0) {
    n.f ^= ca;
    var r = n.nodes && n.nodes.t;
    if (r !== null)
      for (const i of r)
        (i.is_global || a) && t.push(i);
    for (var s = n.first; s !== null; ) {
      var o = s.next;
      if ((s.f & yr) === 0) {
        var l = (s.f & kr) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (s.f & Ia) !== 0 && (n.f & Ca) !== 0;
        dd(s, t, l ? a : !1);
      }
      s = o;
    }
  }
}
function $o(n) {
  fd(n, !0);
}
function fd(n, t) {
  if ((n.f & ca) !== 0) {
    n.f ^= ca, (n.f & jn) === 0 && (zn(n, Fn), Ir.ensure().schedule(n));
    for (var a = n.first; a !== null; ) {
      var r = a.next, s = (a.f & kr) !== 0 || (a.f & Ia) !== 0;
      fd(a, s ? t : !1), a = r;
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
function ic(n) {
  xr = n;
}
let tn = null, Ya = !1;
function Da(n) {
  tn = n;
}
let Kt = null;
function rr(n) {
  Kt = n;
}
let ar = null;
function vd(n) {
  tn !== null && (ar ??= /* @__PURE__ */ new Set()).add(n);
}
let ma = null, ba = 0, Pa = null;
function Dv(n) {
  Pa = n;
}
let hd = 1, rs = 0, us = rs;
function cc(n) {
  us = n;
}
function gd() {
  return ++hd;
}
function Mo(n) {
  var t = n.f;
  if ((t & Fn) !== 0)
    return !0;
  if (t & Kn && (n.f &= ~ds), (t & Ka) !== 0) {
    for (var a = (
      /** @type {Value[]} */
      n.deps
    ), r = a.length, s = 0; s < r; s++) {
      var o = a[s];
      if (Mo(
        /** @type {Derived} */
        o
      ) && Ju(
        /** @type {Derived} */
        o
      ), o.wv > n.wv)
        return !0;
    }
    (t & Na) !== 0 && // During time traveling we don't want to reset the status so that
    // traversal of the graph in the other batches still happens
    Wa === null && zn(n, jn);
  }
  return !1;
}
function pd(n, t, a = !0) {
  var r = n.reactions;
  if (r !== null && !(ar !== null && ar.has(n)))
    for (var s = 0; s < r.length; s++) {
      var o = r[s];
      (o.f & Kn) !== 0 ? pd(
        /** @type {Derived} */
        o,
        t,
        !1
      ) : t === o && (a ? zn(o, Fn) : (o.f & jn) !== 0 && zn(o, Ka), Ei(
        /** @type {Effect} */
        o
      ));
    }
}
function md(n) {
  var t = ma, a = ba, r = Pa, s = tn, o = ar, l = ea, i = Ya, c = us, u = n.f;
  ma = /** @type {null | Value[]} */
  null, ba = 0, Pa = null, tn = (u & (Ia | yr)) === 0 ? n : null, ar = null, js(n.ctx), Ya = !1, us = ++rs, n.ac !== null && (sr(() => {
    n.ac.abort(bo);
  }), n.ac = null);
  try {
    n.f |= Jo;
    var d = (
      /** @type {Function} */
      n.fn
    ), g = d();
    n.f |= hs;
    var h = n.deps, w = Yt?.is_fork;
    if (ma !== null) {
      var x;
      if (w || mo(n, ba), h !== null && ba > 0)
        for (h.length = ba + ma.length, x = 0; x < ma.length; x++)
          h[ba + x] = ma[x];
      else
        n.deps = h = ma;
      if (Ai() && (n.f & Na) !== 0)
        for (x = ba; x < h.length; x++)
          (h[x].reactions ??= []).push(n);
    } else !w && h !== null && ba < h.length && (mo(n, ba), h.length = ba);
    if (qu() && Pa !== null && !Ya && h !== null && (n.f & (Kn | Ka | Fn)) === 0)
      for (x = 0; x < /** @type {Source[]} */
      Pa.length; x++)
        pd(
          Pa[x],
          /** @type {Effect} */
          n
        );
    if (s !== null && s !== n) {
      if (rs++, s.deps !== null)
        for (let b = 0; b < a; b += 1)
          s.deps[b].rv = rs;
      if (t !== null)
        for (const b of t)
          b.rv = rs;
      Pa !== null && (r === null ? r = Pa : r.push(.../** @type {Source[]} */
      Pa));
    }
    return (n.f & Cr) !== 0 && (n.f ^= Cr), g;
  } catch (b) {
    return Wu(b);
  } finally {
    n.f ^= Jo, ma = t, ba = a, Pa = r, tn = s, ar = o, js(l), Ya = i, us = c;
  }
}
function jv(n, t) {
  let a = t.reactions;
  if (a !== null) {
    var r = Mf.call(a, n);
    if (r !== -1) {
      var s = a.length - 1;
      s === 0 ? a = t.reactions = null : (a[r] = a[s], a.pop());
    }
  }
  if (a === null && (t.f & Kn) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (ma === null || !Vo.call(ma, t))) {
    var o = (
      /** @type {Derived} */
      t
    );
    (o.f & Na) !== 0 && (o.f ^= Na, o.f &= ~ds), o.v !== Dn && xi(o), o.ac !== null && sr(() => {
      o.ac.abort(bo), o.ac = null, zn(o, Fn);
    }), yv(o), mo(o, 0);
  }
}
function mo(n, t) {
  var a = n.deps;
  if (a !== null)
    for (var r = t; r < a.length; r++)
      jv(n, a[r]);
}
function Bs(n) {
  var t = n.f;
  if ((t & ya) === 0) {
    zn(n, jn);
    var a = Kt, r = qo;
    Kt = n, qo = (t & (Ia | yr)) === 0;
    try {
      (t & (Ca | Cu)) !== 0 ? Nv(n) : Ri(n), cd(n);
      var s = md(n);
      n.teardown = typeof s == "function" ? s : null, n.wv = hd;
      var o;
    } finally {
      qo = r, Kt = a;
    }
  }
}
async function Dr() {
  await Promise.resolve(), xv();
}
function e(n) {
  var t = n.f, a = (t & Kn) !== 0;
  if (tn !== null && !Ya) {
    var r = Kt !== null && (Kt.f & ya) !== 0;
    if (!r && (ar === null || !ar.has(n))) {
      var s = tn.deps;
      if ((tn.f & Jo) !== 0)
        n.rv < rs && (n.rv = rs, ma === null && s !== null && s[ba] === n ? ba++ : ma === null ? ma = [n] : ma.push(n));
      else {
        tn.deps ??= [], Vo.call(tn.deps, n) || tn.deps.push(n);
        var o = n.reactions;
        o === null ? n.reactions = [tn] : Vo.call(o, tn) || o.push(tn);
      }
    }
  }
  if (xr && is.has(n))
    return is.get(n);
  if (a) {
    var l = (
      /** @type {Derived} */
      n
    );
    if (xr) {
      var i = l.v;
      return ((l.f & jn) === 0 && l.reactions !== null || _d(l)) && (i = Si(l)), is.set(l, i), i;
    }
    var c = (l.f & Na) === 0 && !Ya && tn !== null && (qo || (tn.f & Na) !== 0), u = (l.f & hs) === 0;
    Mo(l) && (c && (l.f |= Na), Ju(l)), c && !u && (Zu(l), wd(l));
  }
  if (Wa?.has(n))
    return Wa.get(n);
  if ((n.f & Cr) !== 0)
    throw n.v;
  return n.v;
}
function wd(n) {
  if (n.f |= Na, n.deps !== null)
    for (const t of n.deps)
      (t.reactions ??= []).push(n), (t.f & Kn) !== 0 && (t.f & Na) === 0 && (Zu(
        /** @type {Derived} */
        t
      ), wd(
        /** @type {Derived} */
        t
      ));
}
function _d(n) {
  if (n.v === Dn) return !0;
  if (n.deps === null) return !1;
  for (const t of n.deps)
    if (is.has(t) || (t.f & Kn) !== 0 && _d(
      /** @type {Derived} */
      t
    ))
      return !0;
  return !1;
}
function bn(n) {
  var t = Ya;
  try {
    return Ya = !0, n();
  } finally {
    Ya = t;
  }
}
const Fv = ["touchstart", "touchmove"];
function Bv(n) {
  return Fv.includes(n);
}
const so = Symbol("events"), bd = /* @__PURE__ */ new Set(), $l = /* @__PURE__ */ new Set();
function yd(n, t, a, r = {}) {
  function s(o) {
    if (r.capture || ei.call(t, o), !o.cancelBubble)
      return sr(() => a?.call(this, o));
  }
  return n.startsWith("pointer") || n.startsWith("touch") || n === "wheel" ? Ua(() => {
    t.addEventListener(n, s, r);
  }) : t.addEventListener(n, s, r), s;
}
function Hv(n, t, a, r = {}) {
  var s = yd(t, n, a, r);
  return () => {
    n.removeEventListener(t, s, r);
  };
}
function Ct(n, t, a, r, s) {
  var o = { capture: r, passive: s }, l = yd(n, t, a, o);
  (t === document.body || // @ts-ignore
  t === window || // @ts-ignore
  t === document || // Firefox has quirky behavior, it can happen that we still get "canplay" events when the element is already removed
  t instanceof HTMLMediaElement) && xo(() => {
    t.removeEventListener(n, l, o);
  });
}
function V(n, t, a) {
  (t[so] ??= {})[n] = a;
}
function Ht(n) {
  for (var t = 0; t < n.length; t++)
    bd.add(n[t]);
  for (var a of $l)
    a(n);
}
let uc = null;
function ei(n) {
  var t = this, a = (
    /** @type {Node} */
    t.ownerDocument
  ), r = n.type, s = n.composedPath?.() || [], o = (
    /** @type {null | Element} */
    s[0] || n.target
  );
  uc = n;
  var l = 0, i = uc === n && n[so];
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
    Ef(n, "currentTarget", {
      configurable: !0,
      get() {
        return o || a;
      }
    });
    var d = tn, g = Kt;
    Da(null), rr(null);
    try {
      for (var h, w = []; o !== null && o !== t; ) {
        try {
          var x = o[so]?.[r];
          x != null && (!/** @type {any} */
          o.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
          // -> the target could not have been disabled because it emits the event in the first place
          n.target === o) && x.call(o, n);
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
      n[so] = t, delete n.currentTarget, Da(d), rr(g);
    }
  }
}
const qv = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (n) => n
  })
);
function Uv(n) {
  return (
    /** @type {string} */
    qv?.createHTML(n) ?? n
  );
}
function kd(n) {
  var t = Pv("template");
  return t.innerHTML = Uv(n.replaceAll("<!>", "<!---->")), t.content;
}
function Hs(n, t) {
  var a = (
    /** @type {Effect} */
    Kt
  );
  a.nodes === null && (a.nodes = { start: n, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function M(n, t) {
  var a = (t & Fu) !== 0, r = (t & nv) !== 0, s, o = !n.startsWith("<!>");
  return () => {
    s === void 0 && (s = kd(o ? n : "<!>" + n), a || (s = /** @type {TemplateNode} */
    /* @__PURE__ */ hr(s)));
    var l = (
      /** @type {TemplateNode} */
      r || rd ? document.importNode(s, !0) : s.cloneNode(!0)
    );
    if (a) {
      var i = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ hr(l)
      ), c = (
        /** @type {TemplateNode} */
        l.lastChild
      );
      Hs(i, c);
    } else
      Hs(l, l);
    return l;
  };
}
// @__NO_SIDE_EFFECTS__
function Wv(n, t, a = "svg") {
  var r = !n.startsWith("<!>"), s = (t & Fu) !== 0, o = `<${a}>${r ? n : "<!>" + n}</${a}>`, l;
  return () => {
    if (!l) {
      var i = (
        /** @type {DocumentFragment} */
        kd(o)
      ), c = (
        /** @type {Element} */
        /* @__PURE__ */ hr(i)
      );
      if (s)
        for (l = document.createDocumentFragment(); /* @__PURE__ */ hr(c); )
          l.appendChild(
            /** @type {TemplateNode} */
            /* @__PURE__ */ hr(c)
          );
      else
        l = /** @type {Element} */
        /* @__PURE__ */ hr(c);
    }
    var u = (
      /** @type {TemplateNode} */
      l.cloneNode(!0)
    );
    if (s) {
      var d = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ hr(u)
      ), g = (
        /** @type {TemplateNode} */
        u.lastChild
      );
      Hs(d, g);
    } else
      Hs(u, u);
    return u;
  };
}
// @__NO_SIDE_EFFECTS__
function ta(n, t) {
  return /* @__PURE__ */ Wv(n, t, "svg");
}
function hn(n = "") {
  {
    var t = wr(n + "");
    return Hs(t, t), t;
  }
}
function aa() {
  var n = document.createDocumentFragment(), t = document.createComment(""), a = wr();
  return n.append(t, a), Hs(t, a), n;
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
function Yv(n, t) {
  return Kv(n, t);
}
const zo = /* @__PURE__ */ new Map();
function Kv(n, { target: t, anchor: a, props: r = {}, events: s, context: o, intro: l = !0, transformError: i }) {
  Av();
  var c = void 0, u = Lv(() => {
    var d = a ?? t.appendChild(wr());
    gv(
      /** @type {TemplateNode} */
      d,
      {
        pending: () => {
        }
      },
      (w) => {
        Dt({});
        var x = (
          /** @type {ComponentContext} */
          ea
        );
        o && (x.c = o), s && (r.$$events = s), ti = l, c = n(w, r) || {}, ti = !0, jt();
      },
      i
    );
    var g = /* @__PURE__ */ new Set(), h = (w) => {
      for (var x = 0; x < w.length; x++) {
        var b = w[x];
        if (!g.has(b)) {
          g.add(b);
          var m = Bv(b);
          for (const A of [t, document]) {
            var y = zo.get(A);
            y === void 0 && (y = /* @__PURE__ */ new Map(), zo.set(A, y));
            var S = y.get(b);
            S === void 0 ? (A.addEventListener(b, ei, { passive: m }), y.set(b, 1)) : y.set(b, S + 1);
          }
        }
      }
    };
    return h(fl(bd)), $l.add(h), () => {
      for (var w of g)
        for (const m of [t, document]) {
          var x = (
            /** @type {Map<string, number>} */
            zo.get(m)
          ), b = (
            /** @type {number} */
            x.get(w)
          );
          --b == 0 ? (m.removeEventListener(w, ei), x.delete(w), x.size === 0 && zo.delete(m)) : x.set(w, b);
        }
      $l.delete(h), d !== a && d.parentNode?.removeChild(d);
    };
  });
  return Gv.set(c, u), c;
}
let Gv = /* @__PURE__ */ new WeakMap();
class gl {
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
        $o(r), this.#l.delete(a);
      else {
        var s = this.#t.get(a);
        s && ($o(s.effect), this.#n.set(a, s.effect), this.#t.delete(a), s.fragment.lastChild.remove(), this.anchor.before(s.fragment), r = s.effect);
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
            Pi(l, u), u.append(wr()), this.#t.set(o, { effect: l, fragment: u });
          } else
            wa(l);
          this.#l.delete(o), this.#n.delete(o);
        };
        this.#r || !r ? (this.#l.add(o), cs(l, i, !1)) : i();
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
    ), s = ld();
    if (a && !this.#n.has(t) && !this.#t.has(t))
      if (s) {
        var o = document.createDocumentFragment(), l = wr();
        o.append(l), this.#t.set(t, {
          effect: Oa(() => a(l)),
          fragment: o
        });
      } else
        this.#n.set(
          t,
          Oa(() => a(this.anchor))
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
function U(n, t, a = !1) {
  var r = new gl(n), s = a ? kr : 0;
  function o(l, i) {
    r.ensure(l, i);
  }
  Vs(() => {
    var l = !1;
    t((i, c = 0) => {
      l = !0, o(c, i);
    }), l || o(-1, null);
  }, s);
}
const Vv = Symbol("NaN");
function wo(n, t, a) {
  var r = new gl(n);
  Vs(() => {
    var s = t();
    s !== s && (s = /** @type {any} */
    Vv), r.ensure(s, a);
  });
}
function qa(n, t) {
  return t;
}
function Xv(n, t, a) {
  for (var r = [], s = t.length, o, l = t.length, i = 0; i < s; i++) {
    let g = t[i];
    cs(
      g,
      () => {
        if (o) {
          if (o.pending.delete(g), o.done.add(g), o.pending.size === 0) {
            var h = (
              /** @type {Set<EachOutroGroup>} */
              n.outrogroups
            );
            ni(n, fl(o.done)), h.delete(o), h.size === 0 && (n.outrogroups = null);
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
      Rv(d), d.append(u), n.items.clear();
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
      o.f |= er;
      const l = document.createDocumentFragment();
      Pi(o, l);
    } else
      wa(t[s], a);
  }
}
var dc;
function yt(n, t, a, r, s, o = null) {
  var l = n, i = /* @__PURE__ */ new Map(), c = (t & ju) !== 0;
  if (c) {
    var u = (
      /** @type {Element} */
      n
    );
    l = u.appendChild(wr());
  }
  var d = null, g = /* @__PURE__ */ yo(() => {
    var A = a();
    return (
      /** @type {V[]} */
      dl(A) ? A : A == null ? [] : fl(A)
    );
  }), h, w = /* @__PURE__ */ new Map(), x = !0;
  function b(A) {
    (S.effect.f & ya) === 0 && (S.pending.delete(A), S.fallback = d, Jv(S, h, l, t, r), d !== null && (h.length === 0 ? (d.f & er) === 0 ? $o(d) : (d.f ^= er, oo(d, null, l)) : cs(d, () => {
      d = null;
    })));
  }
  function m(A) {
    S.pending.delete(A);
  }
  var y = Vs(() => {
    h = /** @type {V[]} */
    e(g);
    for (var A = h.length, z = /* @__PURE__ */ new Set(), I = (
      /** @type {Batch} */
      Yt
    ), E = ld(), T = 0; T < A; T += 1) {
      var D = h[T], j = r(D, T), L = x ? null : i.get(j);
      L ? (L.v && Fs(L.v, D), L.i && Fs(L.i, T), E && I.unskip_effect(L.e)) : (L = Zv(
        i,
        x ? l : dc ??= wr(),
        D,
        j,
        T,
        s,
        t,
        a
      ), x || (L.e.f |= er), i.set(j, L)), z.add(j);
    }
    if (A === 0 && o && !d && (x ? d = Oa(() => o(l)) : (d = Oa(() => o(dc ??= wr())), d.f |= er)), A > z.size && Nf(), !x)
      if (w.set(I, z), E) {
        for (const [G, P] of i)
          z.has(G) || I.skip_effect(P.e);
        I.oncommit(b), I.ondiscard(m);
      } else
        b(I);
    e(g);
  }), S = { effect: y, items: i, pending: w, outrogroups: null, fallback: d };
  x = !1;
}
function to(n) {
  for (; n !== null && (n.f & Ia) === 0; )
    n = n.next;
  return n;
}
function Jv(n, t, a, r, s) {
  var o = (r & Gf) !== 0, l = t.length, i = n.items, c = to(n.effect.first), u, d = null, g, h = [], w = [], x, b, m, y;
  if (o)
    for (y = 0; y < l; y += 1)
      x = t[y], b = s(x, y), m = /** @type {EachItem} */
      i.get(b).e, (m.f & er) === 0 && (m.nodes?.a?.measure(), (g ??= /* @__PURE__ */ new Set()).add(m));
  for (y = 0; y < l; y += 1) {
    if (x = t[y], b = s(x, y), m = /** @type {EachItem} */
    i.get(b).e, n.outrogroups !== null)
      for (const L of n.outrogroups)
        L.pending.delete(m), L.done.delete(m);
    if ((m.f & ca) !== 0 && ($o(m), o && (m.nodes?.a?.unfix(), (g ??= /* @__PURE__ */ new Set()).delete(m))), (m.f & er) !== 0)
      if (m.f ^= er, m === c)
        oo(m, null, a);
      else {
        var S = d ? d.next : c;
        m === n.effect.last && (n.effect.last = m.prev), m.prev && (m.prev.next = m.next), m.next && (m.next.prev = m.prev), Rr(n, d, m), Rr(n, m, S), oo(m, S, a), d = m, h = [], w = [], c = to(d.next);
        continue;
      }
    if (m !== c) {
      if (u !== void 0 && u.has(m)) {
        if (h.length < w.length) {
          var A = w[0], z;
          d = A.prev;
          var I = h[0], E = h[h.length - 1];
          for (z = 0; z < h.length; z += 1)
            oo(h[z], A, a);
          for (z = 0; z < w.length; z += 1)
            u.delete(w[z]);
          Rr(n, I.prev, E.next), Rr(n, d, I), Rr(n, E, A), c = A, d = E, y -= 1, h = [], w = [];
        } else
          u.delete(m), oo(m, c, a), Rr(n, m.prev, m.next), Rr(n, m, d === null ? n.effect.first : d.next), Rr(n, d, m), d = m;
        continue;
      }
      for (h = [], w = []; c !== null && c !== m; )
        (u ??= /* @__PURE__ */ new Set()).add(c), w.push(c), c = to(c.next);
      if (c === null)
        continue;
    }
    (m.f & er) === 0 && h.push(m), d = m, c = to(m.next);
  }
  if (n.outrogroups !== null) {
    for (const L of n.outrogroups)
      L.pending.size === 0 && (ni(n, fl(L.done)), n.outrogroups?.delete(L));
    n.outrogroups.size === 0 && (n.outrogroups = null);
  }
  if (c !== null || u !== void 0) {
    var T = [];
    if (u !== void 0)
      for (m of u)
        (m.f & ca) === 0 && T.push(m);
    for (; c !== null; )
      (c.f & ca) === 0 && c !== n.fallback && T.push(c), c = to(c.next);
    var D = T.length;
    if (D > 0) {
      var j = (r & ju) !== 0 && l === 0 ? a : null;
      if (o) {
        for (y = 0; y < D; y += 1)
          T[y].nodes?.a?.measure();
        for (y = 0; y < D; y += 1)
          T[y].nodes?.a?.fix();
      }
      Xv(n, T, j);
    }
  }
  o && Ua(() => {
    if (g !== void 0)
      for (m of g)
        m.nodes?.a?.apply();
  });
}
function Zv(n, t, a, r, s, o, l, i) {
  var c = (l & Yf) !== 0 ? (l & Vf) === 0 ? /* @__PURE__ */ Mv(a, !1, !1) : fs(a) : null, u = (l & Kf) !== 0 ? fs(s) : null;
  return {
    v: c,
    i: u,
    e: Oa(() => (o(t, c ?? a, u ?? s, i), () => {
      n.delete(r);
    }))
  };
}
function oo(n, t, a) {
  if (n.nodes)
    for (var r = n.nodes.start, s = n.nodes.end, o = t && (t.f & er) === 0 ? (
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
function Rr(n, t, a) {
  t === null ? n.effect.first = a : t.next = a, a === null ? n.effect.last = t : a.prev = t;
}
function Eo(n, t, ...a) {
  var r = new gl(n);
  Vs(() => {
    const s = t() ?? null;
    r.ensure(s, s && ((o) => s(o, ...a)));
  }, kr);
}
function Qv(n, t, a) {
  var r = new gl(n);
  Vs(() => {
    var s = t() ?? null;
    r.ensure(s, s && ((o) => a(o, s)));
  }, kr);
}
const $v = () => performance.now(), gr = {
  // don't access requestAnimationFrame eagerly outside method
  // this allows basic testing of user code without JSDOM
  // bunder will eval and remove ternary when the user's app is built
  tick: (
    /** @param {any} _ */
    (n) => requestAnimationFrame(n)
  ),
  now: () => $v(),
  tasks: /* @__PURE__ */ new Set()
};
function xd() {
  const n = gr.now();
  gr.tasks.forEach((t) => {
    t.c(n) || (gr.tasks.delete(t), t.f());
  }), gr.tasks.size !== 0 && gr.tick(xd);
}
function eh(n) {
  let t;
  return gr.tasks.size === 0 && gr.tick(xd), {
    promise: new Promise((a) => {
      gr.tasks.add(t = { c: n, f: a });
    }),
    abort() {
      gr.tasks.delete(t);
    }
  };
}
function Oo(n, t) {
  sr(() => {
    n.dispatchEvent(new CustomEvent(t));
  });
}
function th(n) {
  if (n === "float") return "cssFloat";
  if (n === "offset") return "cssOffset";
  if (n.startsWith("--")) return n;
  const t = n.split("-");
  return t.length === 1 ? t[0] : t[0] + t.slice(1).map(
    /** @param {any} word */
    (a) => a[0].toUpperCase() + a.slice(1)
  ).join("");
}
function fc(n) {
  const t = {}, a = n.split(";");
  for (const r of a) {
    const [s, o] = r.split(":");
    if (!s || o === void 0) break;
    const l = th(s.trim());
    t[l] = o.trim();
  }
  return t;
}
const nh = (n) => n;
function ah(n, t, a) {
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
        i = el(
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
            var x = `translate(${o.left - w.left}px, ${o.top - w.top}px)`;
            h.transform = h.transform ? `${h.transform} ${x}` : x;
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
  var s = (n & $f) !== 0, o = (n & ev) !== 0, l = s && o, i = (n & tv) !== 0, c = l ? "both" : s ? "in" : "out", u, d = t.inert, g = t.style.overflow, h, w;
  function x() {
    return sr(() => u ??= a()(t, r?.() ?? /** @type {P} */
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
      o || h?.abort(), h = el(
        t,
        x(),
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
    out(A) {
      if (!o) {
        A?.(), u = void 0;
        return;
      }
      t.inert = !0, w = el(
        t,
        x(),
        h,
        0,
        () => {
          Oo(t, "outrostart");
        },
        () => {
          Oo(t, "outroend"), A?.();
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
  if ((m.nodes.t ??= []).push(b), s && ti) {
    var y = i;
    if (!y) {
      for (var S = (
        /** @type {Effect | null} */
        m.parent
      ); S && (S.f & kr) !== 0; )
        for (; (S = S.parent) && (S.f & Ca) === 0; )
          ;
      y = !S || (S.f & hs) !== 0;
    }
    y && Gs(() => {
      bn(() => b.in());
    });
  }
}
function el(n, t, a, r, s, o) {
  var l = r === 1;
  if (Ts(t)) {
    var i, c = !1;
    return Ua(() => {
      if (!c) {
        var y = t({ direction: l ? "in" : "out" });
        i = el(n, y, a, r, s, o);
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
  const { delay: u = 0, css: d, tick: g, easing: h = nh } = t;
  var w = [];
  if (l && a === void 0 && (g && g(0, 1), d)) {
    var x = fc(d(0, 1));
    w.push(x, x);
  }
  var b = () => 1 - r, m = n.animate(w, { duration: u, fill: "forwards" });
  return m.onfinish = () => {
    m.cancel(), s();
    var y = a?.t() ?? 1 - r;
    a?.abort();
    var S = r - y, A = (
      /** @type {number} */
      t.duration * Math.abs(S)
    ), z = [];
    if (A > 0) {
      var I = !1;
      if (d)
        for (var E = Math.ceil(A / 16.666666666666668), T = 0; T <= E; T += 1) {
          var D = y + S * h(T / E), j = fc(d(D, 1 - D));
          z.push(j), I ||= j.overflow === "hidden";
        }
      I && (n.style.overflow = "hidden"), b = () => {
        var L = (
          /** @type {number} */
          /** @type {globalThis.Animation} */
          m.currentTime
        );
        return y + S * h(L / A);
      }, g && eh(() => {
        if (m.playState !== "running") return !1;
        var L = b();
        return g(L, 1 - L), !0;
      });
    }
    m = n.animate(z, { duration: A, fill: "forwards" }), m.onfinish = () => {
      b = () => r, g?.(r, 1 - r), o();
    };
  }, {
    abort: () => {
      m && (m.cancel(), m.effect = null, m.onfinish = Qt);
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
function On(n, t, a) {
  Gs(() => {
    var r = bn(() => t(n, a?.()) || {});
    if (r?.destroy)
      return () => (
        /** @type {Function} */
        r.destroy()
      );
  });
}
function Sd(n) {
  var t, a, r = "";
  if (typeof n == "string" || typeof n == "number") r += n;
  else if (typeof n == "object") if (Array.isArray(n)) {
    var s = n.length;
    for (t = 0; t < s; t++) n[t] && (a = Sd(n[t])) && (r && (r += " "), r += a);
  } else for (a in n) n[a] && (r && (r += " "), r += a);
  return r;
}
function rh() {
  for (var n, t, a = 0, r = "", s = arguments.length; a < s; a++) (n = arguments[a]) && (t = Sd(n)) && (r && (r += " "), r += t);
  return r;
}
function pl(n) {
  return typeof n == "object" ? rh(n) : n ?? "";
}
const vc = [...` 	
\r\f \v\uFEFF`];
function sh(n, t, a) {
  var r = n == null ? "" : "" + n;
  if (t && (r = r ? r + " " + t : t), a) {
    for (var s of Object.keys(a))
      if (a[s])
        r = r ? r + " " + s : s;
      else if (r.length)
        for (var o = s.length, l = 0; (l = r.indexOf(s, l)) >= 0; ) {
          var i = l + o;
          (l === 0 || vc.includes(r[l - 1])) && (i === r.length || vc.includes(r[i])) ? r = (l === 0 ? "" : r.substring(0, l)) + r.substring(i + 1) : l = i;
        }
  }
  return r === "" ? null : r;
}
function hc(n, t = !1) {
  var a = t ? " !important;" : ";", r = "";
  for (var s of Object.keys(n)) {
    var o = n[s];
    o != null && o !== "" && (r += " " + s + ": " + o + a);
  }
  return r;
}
function oh(n, t) {
  if (t) {
    var a = "", r, s;
    return Array.isArray(t) ? (r = t[0], s = t[1]) : r = t, r && (a += hc(r)), s && (a += hc(s, !0)), a = a.trim(), a === "" ? null : a;
  }
  return String(n);
}
function Ke(n, t, a, r, s, o) {
  var l = (
    /** @type {any} */
    n[Vl]
  );
  if (l !== a || l === void 0) {
    var i = sh(a, r, o);
    i == null ? n.removeAttribute("class") : t ? n.className = i : n.setAttribute("class", i), n[Vl] = a;
  } else if (o && s !== o)
    for (var c in o) {
      var u = !!o[c];
      (s == null || u !== !!s[c]) && n.classList.toggle(c, u);
    }
  return o;
}
function Ml(n, t = {}, a, r) {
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
    var o = oh(t, r);
    o == null ? n.removeAttribute("style") : n.style.cssText = o, n[Xl] = t;
  } else r && (Array.isArray(r) ? (Ml(n, a?.[0], r[0]), Ml(n, a?.[1], r[1], "important")) : Ml(n, a, r));
  return r;
}
function lo(n, t, a = !1) {
  if (n.multiple) {
    if (t == null)
      return;
    if (!dl(t))
      return sv();
    for (var r of n.options)
      r.selected = t.includes(gc(r));
    return;
  }
  for (r of n.options) {
    var s = gc(r);
    if (Tv(s, t)) {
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
  }), xo(() => {
    t.disconnect();
  });
}
function gc(n) {
  return "__value" in n ? n.__value : n.value;
}
const lh = Symbol("is custom element"), ih = Symbol("is html"), ch = Lf ? "progress" : "PROGRESS";
function pr(n, t) {
  var a = zi(n);
  a.value === (a.value = // treat null and undefined the same for the initial value
  t ?? void 0) || // @ts-expect-error
  // `progress` elements always need their value set when it's `0`
  n.value === t && (t !== 0 || n.nodeName !== ch) || (n.value = t ?? "");
}
function uh(n, t) {
  var a = zi(n);
  a.checked !== (a.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && (n.checked = t);
}
function ve(n, t, a, r) {
  var s = zi(n);
  s[t] !== (s[t] = a) && (t === "loading" && (n[Of] = a), a == null ? n.removeAttribute(t) : typeof a != "string" && dh(n).includes(t) ? n[t] = a : n.setAttribute(t, a));
}
function zi(n) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    n[Iu] ??= {
      [lh]: n.nodeName.includes("-"),
      [ih]: n.namespaceURI === av
    }
  );
}
var pc = /* @__PURE__ */ new Map();
function dh(n) {
  var t = n.getAttribute("is") || n.nodeName, a = pc.get(t);
  if (a) return a;
  pc.set(t, a = []);
  for (var r, s = n, o = Element.prototype; o !== s; ) {
    r = Tf(s);
    for (var l in r)
      r[l].set && // better safe than sorry, we don't want spread attributes to mess with HTML content
      l !== "innerHTML" && l !== "textContent" && l !== "innerText" && a.push(l);
    s = yi(s);
  }
  return a;
}
function vs(n, t, a = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Gu(n, "input", async (s) => {
    var o = s ? n.defaultValue : n.value;
    if (o = El(n) ? Tl(o) : o, a(o), Yt !== null && r.add(Yt), await Dr(), o !== (o = t())) {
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
  bn(t) == null && n.value && (a(El(n) ? Tl(n.value) : n.value), Yt !== null && r.add(Yt)), So(() => {
    var s = t();
    if (n === document.activeElement) {
      var o = (
        /** @type {Batch} */
        Yt
      );
      if (r.has(o))
        return;
    }
    El(n) && s === Tl(n.value) || n.type === "date" && !s && !n.value || s !== n.value && (n.value = s ?? "");
  });
}
function fh(n, t, a = t) {
  Gu(n, "change", (r) => {
    var s = r ? n.defaultChecked : n.checked;
    a(s);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  bn(t) == null && a(n.checked), So(() => {
    var r = t();
    n.checked = !!r;
  });
}
function El(n) {
  var t = n.type;
  return t === "number" || t === "range";
}
function Tl(n) {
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
var vh = /* @__PURE__ */ new Oi({
  box: "border-box"
});
function jr(n, t, a) {
  var r = vh.observe(n, () => a(n[t]));
  Gs(() => (bn(() => a(n[t])), r));
}
function Al(n, t) {
  return n === t || n?.[Nr] === t;
}
function Gn(n = {}, t, a, r) {
  var s = (
    /** @type {ComponentContext} */
    ea.r
  ), o = (
    /** @type {Effect} */
    Kt
  );
  return Gs(() => {
    var l, i;
    return So(() => {
      l = i, i = [], bn(() => {
        Al(a(...i), n) || (t(n, ...i), l && Al(a(...l), n) && t(null, ...l));
      });
    }), () => {
      let c = o;
      for (; c !== s && c.parent !== null && c.parent.f & Gl; )
        c = c.parent;
      const u = () => {
        i && Al(a(...i), n) && t(null, ...i);
      }, d = c.teardown;
      c.teardown = () => {
        u(), d?.();
      };
    };
  }), n;
}
function hh(n, t, a = t) {
  var r = n === "x", s = () => sr(() => {
    o = !0, clearTimeout(l), l = setTimeout(i, 100), a(window[r ? "scrollX" : "scrollY"]);
  });
  addEventListener("scroll", s, {
    passive: !0
  });
  var o = !1, l, i = () => {
    o = !1;
  }, c = !0;
  So(() => {
    var u = t();
    c ? c = !1 : !o && u != null && (o = !0, clearTimeout(l), scrollTo(window.scrollX, u), l = setTimeout(i, 100));
  }), Gs(s), xo(() => {
    removeEventListener("scroll", s);
  });
}
function Md(n, t) {
  vv(window, ["resize"], () => sr(() => t(window[n])));
}
const gh = {
  get(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ts(r) && (r = r()), typeof r == "object" && r !== null && t in r) return r[t];
    }
  },
  set(n, t, a) {
    let r = n.props.length;
    for (; r--; ) {
      let s = n.props[r];
      Ts(s) && (s = s());
      const o = Lr(s, t);
      if (o && o.set)
        return o.set(a), !0;
    }
    return !1;
  },
  getOwnPropertyDescriptor(n, t) {
    let a = n.props.length;
    for (; a--; ) {
      let r = n.props[a];
      if (Ts(r) && (r = r()), typeof r == "object" && r !== null && t in r) {
        const s = Lr(r, t);
        return s && !s.configurable && (s.configurable = !0), s;
      }
    }
  },
  has(n, t) {
    if (t === Nr || t === Nu) return !1;
    for (let a of n.props)
      if (Ts(a) && (a = a()), a != null && t in a) return !0;
    return !1;
  },
  ownKeys(n) {
    const t = [];
    for (let a of n.props)
      if (Ts(a) && (a = a()), !!a) {
        for (const r in a)
          t.includes(r) || t.push(r);
        for (const r of Object.getOwnPropertySymbols(a))
          t.includes(r) || t.push(r);
      }
    return t;
  }
};
function ph(...n) {
  return new Proxy({ props: n }, gh);
}
function re(n, t, a, r) {
  var s = !0, o = (a & Zf) !== 0, l = (a & Qf) !== 0, i = (
    /** @type {V} */
    r
  ), c = !0, u = (
    /** @type {Derived<V> | undefined} */
    void 0
  ), d = () => l && s ? (u ??= /* @__PURE__ */ po(
    /** @type {() => V} */
    r
  ), e(u)) : (c && (c = !1, i = l ? bn(
    /** @type {() => V} */
    r
  ) : (
    /** @type {V} */
    r
  )), i);
  let g;
  if (o) {
    var h = Nr in n || Nu in n;
    g = Lr(n, t)?.set ?? (h && t in n ? (z) => n[t] = z : void 0);
  }
  var w, x = !1;
  o ? [w, x] = dv(() => (
    /** @type {V} */
    n[t]
  )) : w = /** @type {V} */
  n[t], w === void 0 && r !== void 0 && (w = d(), g && (Bf(), g(w)));
  var b;
  if (b = () => {
    var z = (
      /** @type {V} */
      n[t]
    );
    return z === void 0 ? d() : (c = !0, z);
  }, (a & Jf) === 0)
    return b;
  if (g) {
    var m = n.$$legacy;
    return (
      /** @type {() => V} */
      (function(z, I) {
        return arguments.length > 0 ? ((!I || m || x) && g(I ? b() : z), z) : b();
      })
    );
  }
  var y = !1, S = ((a & Xf) !== 0 ? po : yo)(() => (y = !1, b()));
  o && e(S);
  var A = (
    /** @type {Effect} */
    Kt
  );
  return (
    /** @type {() => V} */
    (function(z, I) {
      if (arguments.length > 0) {
        const E = I ? e(S) : o ? qt(z) : z;
        return p(S, E), y = !0, i !== void 0 && (i = E), z;
      }
      return xr && y || (A.f & ya) !== 0 ? S.v : e(S);
    })
  );
}
function kn(n) {
  ea === null && Du(), Tt(() => {
    const t = bn(n);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
function mh(n) {
  ea === null && Du(), kn(() => () => bn(n));
}
const wh = "5";
typeof window < "u" && ((window.__svelte ??= {}).v ??= /* @__PURE__ */ new Set()).add(wh);
const ai = "http://www.w3.org/2000/svg", $r = {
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
}, mr = {
  ...$r,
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
}, _h = [
  { dark: "tint", light: "tintLight", base: $r },
  { dark: "sheet", light: "sheetLight", base: mr },
  { dark: "control", light: "controlLight", base: mr },
  { dark: "ink", light: "inkLight", base: mr },
  { dark: "tally", light: "tallyLight", base: mr },
  { dark: "tallyInk", light: "tallyInkLight", base: mr }
], ri = /* @__PURE__ */ new Set();
let La = { ...mr };
function bh() {
  return La;
}
function Rl(n) {
  La = xh(n), Li();
  for (const t of ri) t(La);
  return La;
}
function yh(n) {
  return ri.add(n), () => ri.delete(n);
}
function io(n, t) {
  const a = typeof n == "number" ? n : Number.parseFloat(n);
  return Number.isFinite(a) ? a : t;
}
function kh(n, t) {
  return !n || typeof n != "object" ? { ...t } : {
    r: Wn(io(n.r, t.r), 0, 255),
    g: Wn(io(n.g, t.g), 0, 255),
    b: Wn(io(n.b, t.b), 0, 255),
    a: Wn(io(n.a, t.a), 0, 1)
  };
}
function xh(n) {
  const t = n && typeof n == "object" ? n : {}, a = {};
  for (const [r, s] of Object.entries(mr))
    typeof s == "boolean" ? a[r] = t[r] === void 0 ? s : !!t[r] : typeof s == "object" ? a[r] = kh(t[r], s) : a[r] = io(t[r], s);
  return a;
}
function Ra({ r: n, g: t, b: a, a: r }) {
  return `rgba(${Math.round(n)}, ${Math.round(t)}, ${Math.round(a)}, ${Pn(r, 3)})`;
}
function Pn(n, t = 2) {
  const a = 10 ** t;
  return Math.round(n * a) / a;
}
function mc(n, t) {
  const a = 0.4 + Wn(n, 0, 100) / 100 * 5;
  return { width: a, blur: a * (1 - Wn(t, 0, 100) / 100) };
}
function wc(n, t) {
  const a = (n - Math.PI / 4 + t.glareAngle * (Math.PI / 180)) * 2, s = 1.2 * (a > Math.PI * 1.5 && a < Math.PI * 3.5 || a < Math.PI * -0.5 ? Wn(t.glareOppositeFactor, 0, 100) / 100 : 1), o = (0.5 + Math.sin(a) * 0.5) * s * Math.max(t.glareFactor, 0) / 100;
  return Wn(o ** (0.1 + Wn(t.glareConvergence, 0, 100) / 100 * 2), 0, 1);
}
const Sh = [
  [1, -1, !0],
  [1, 1, !1],
  [-1, 1, !0],
  [-1, -1, !1]
];
function Mh(n, t, a) {
  const r = Wn(a.shapeRoundness, 2, 7), s = n / 2, o = t / 2, l = Math.min(a.shapeRadius, s, o), i = s - l, c = o - l, u = 8, d = [];
  for (let w = 0; w <= u; w++) {
    const x = w / u * (Math.PI / 2);
    d.push([l * Math.cos(x) ** (2 / r), l * Math.sin(x) ** (2 / r)]);
  }
  const g = [], h = (w, x, b, m) => {
    let y = Math.atan2(w, -x);
    y < 0 && (y += Math.PI * 2);
    let S = Math.atan2(m, b);
    S < 0 && (S += Math.PI * 2);
    const A = Pn(wc(S, a), 3);
    g.push(`rgba(255, 255, 255, ${A}) ${Pn(y / (Math.PI * 2) * 100, 2)}%`);
  };
  h(0, -o, 0, 1);
  for (const [w, x, b] of Sh)
    for (let m = 0; m <= u; m++) {
      const [y, S] = d[b ? u - m : m];
      h(w * (i + y), x * (c + S), w * y ** (r - 1), -x * S ** (r - 1));
    }
  return g.push(`rgba(255, 255, 255, ${Pn(wc(Math.PI / 2, a), 3)}) 100%`), `conic-gradient(${g.join(", ")})`;
}
function Li() {
  const n = La, t = document.documentElement.style, a = mc(n.refFresnelRange, n.refFresnelHardness), r = mc(n.glareRange, n.glareHardness);
  t.setProperty("--glass-blur", `${Pn(n.blurRadius)}px`), t.setProperty("--glass-saturate", `${Pn(Math.max(n.saturation, 0))}%`), t.setProperty("--glass-tint-dark", Ra(n.tint)), t.setProperty("--glass-tint-light", Ra(n.tintLight)), t.setProperty("--glass-tint-sheet-dark", Ra(n.sheet)), t.setProperty("--glass-tint-sheet-light", Ra(n.sheetLight)), t.setProperty("--glass-ctl-dark", Ra(n.control)), t.setProperty("--glass-ctl-light", Ra(n.controlLight)), t.setProperty("--glass-text-dark", Ra(n.ink)), t.setProperty("--glass-text-light", Ra(n.inkLight)), t.setProperty("--glass-tint-tally-dark", Ra(n.tally)), t.setProperty("--glass-tint-tally-light", Ra(n.tallyLight)), t.setProperty("--glass-text-tally-dark", Ra(n.tallyInk)), t.setProperty("--glass-text-tally-light", Ra(n.tallyInkLight)), t.setProperty("--glass-tally-h", `${Pn(Math.max(n.tallyHeight, 0))}px`), t.setProperty("--header-top", `${Pn(Math.max(n.headerTop, 0))}px`), t.setProperty("--header-side", `${Pn(Math.max(n.headerSide, 0))}px`), t.setProperty("--page-top", `${Pn(Math.max(n.pageTop, 0))}px`), t.setProperty(
    "--glass-shadow-geometry",
    `${Pn(n.shadowX)}px ${Pn(-n.shadowY)}px ${Pn(n.shadowExpand)}px`
  ), t.setProperty(
    "--glass-shadow-alpha",
    String(Pn(Wn(n.shadowFactor, 0, 100) / 100, 3))
  ), t.setProperty("--glass-radius", `${Pn(n.shapeRadius, 1)}px`), t.setProperty("--glass-roundness", String(Pn(Math.log2(Wn(n.shapeRoundness, 2, 7)), 3))), t.setProperty("--glass-fresnel-w", `${Pn(a.width)}px`), t.setProperty("--glass-fresnel-blur", `${Pn(a.blur)}px`), t.setProperty(
    "--glass-fresnel",
    `rgba(255, 255, 255, ${Pn(Wn(n.refFresnelFactor, 0, 100) / 100 * 0.55, 3)})`
  ), t.setProperty("--glass-glare-w", `${Pn(r.width)}px`), t.setProperty("--glass-glare-blur", `${Pn(r.blur)}px`);
}
function Wn(n, t, a) {
  return n < t ? t : n > a ? a : n;
}
function Eh(n, t, a, r, s, o) {
  const l = Math.abs(n) - a + s, i = Math.abs(t) - r + s, c = Math.max(l, 0), u = Math.max(i, 0), d = o === 2 ? Math.hypot(c, u) : (c ** o + u ** o) ** (1 / o);
  return Math.min(Math.max(l, i), 0) + d - s;
}
const Th = 0.75;
function Ah(n, t, a) {
  const r = n / 2, s = t / 2, o = Wn(a.shapeRoundness, 2, 7), l = Math.min(a.shapeRadius, Math.min(n, t) / 2), i = Math.max(1, Math.min(a.refThickness, Math.min(n, t) / 2.5)), c = Math.max(1.0001, a.refFactor), u = (h, w) => Eh(h - r, w - s, r, s, l, o), d = 256, g = new Float32Array(d + 1);
  for (let h = 0; h <= d; h++) {
    const w = 1 - h / d, x = Math.asin(Wn(w * w, 0, 1)), b = Math.asin(Wn(Math.sin(x) / c, 0, 1));
    g[h] = Math.tan(x - b) * i;
  }
  return (h, w) => {
    const x = Math.max(-u(h, w), Th);
    if (x >= i) return null;
    const b = g[Math.round(x / i * d)];
    if (b === 0) return null;
    const m = 0.75, y = u(h + m, w) - u(h - m, w), S = u(h, w + m) - u(h, w - m), A = Math.hypot(y, S);
    if (A === 0) return null;
    const z = -b / A;
    return { dx: y * z, dy: S * z };
  };
}
function Rh(n, t, a, r) {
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
      const A = Math.hypot(y.dx, y.dy);
      A > w && (w = A);
    }
  const x = w > 0 ? 127 / w : 0;
  for (let b = 0; b < d; b++) {
    const m = b * 4;
    u[m] = 128 + Wn(Math.round(g[b] * x), -127, 127), u[m + 1] = 128 + Wn(Math.round(h[b] * x), -127, 127), u[m + 2] = 128, u[m + 3] = 255;
  }
  return i.putImageData(c, 0, 0), { url: l.toDataURL(), scale: w * 2 };
}
const Pl = [
  "1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0",
  "0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
];
function zl(n, t, a) {
  return `<feDisplacementMap in="SourceGraphic" in2="map" scale="${Pn(n, 3)}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${t}" result="${a}"/>`;
}
const Ph = "0 0 0 0 0 0 .04 .16 .3 .37 .4";
let ks = null, zh = 0;
function Oh() {
  if (ks) return ks;
  const n = document.createElementNS(ai, "svg");
  return n.setAttribute("aria-hidden", "true"), n.setAttribute("width", "0"), n.setAttribute("height", "0"), n.classList.add("glass-defs"), ks = document.createElementNS(ai, "defs"), n.appendChild(ks), document.body.appendChild(n), ks.innerHTML = `<filter id="glass-shade" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  .2126 .7152 .0722 0 0"/><feComponentTransfer result="shade"><feFuncA type="table" tableValues="${Ph}"/></feComponentTransfer><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="shade"/></feMerge></filter>`, ks;
}
function Ln(n) {
  const t = `glass-refract-${++zh}`, a = document.createElementNS(ai, "filter");
  a.setAttribute("color-interpolation-filters", "sRGB"), a.setAttribute("filterUnits", "userSpaceOnUse"), Oh().appendChild(a);
  let r = 0, s = 0, o = 1, l = 0, i = 0;
  const c = ["refThickness", "refFactor", "refDispersion", "shapeRadius", "shapeRoundness"];
  let u = null, d = "";
  const g = matchMedia("(pointer: coarse)").matches;
  function h() {
    n.style.setProperty("--glass-pre", La.blurEdge ? "" : d), n.style.setProperty("--glass-post", La.blurEdge ? d : "");
  }
  function w() {
    const I = getComputedStyle(n), E = I.borderTopLeftRadius, T = Number.parseFloat(I.getPropertyValue("--glass-roundness"));
    return {
      ...La,
      shapeRadius: E.endsWith("px") ? Number.parseFloat(E) : La.shapeRadius,
      shapeRoundness: T ? 2 ** T : La.shapeRoundness
    };
  }
  function x() {
    r < 2 || s < 2 || n.style.setProperty("--glass-glare", Mh(r, s, w()));
  }
  function b() {
    if (r < 2 || s < 2) return;
    const I = w(), E = Rh(r, s, o, Ah(r, s, I)), T = I.refDispersion * 2 / 100;
    a.setAttribute("x", "0"), a.setAttribute("y", "0"), a.setAttribute("width", String(r)), a.setAttribute("height", String(s)), a.innerHTML = `<feImage x="0" y="0" width="${r}" height="${s}" preserveAspectRatio="none" href="${E.url}" result="map"/>` + zl(E.scale * (1 + T), Pl[0], "r") + zl(E.scale, Pl[1], "g") + zl(E.scale * (1 - T), Pl[2], "b") + '<feBlend in="r" in2="g" mode="screen"/><feBlend in2="b" mode="screen"/>', a.id = `${t}-${++l}`, d = `url(#${a.id})`, h();
    const D = getComputedStyle(n).backdropFilter.includes("url(");
    D || (d = "", h()), n.classList.toggle("bends", D), u = c.map((j) => La[j]).join(" ");
  }
  function m() {
    g || i || (i = requestAnimationFrame(() => {
      i = 0, b();
    }));
  }
  const y = new ResizeObserver(([I]) => {
    const E = I.borderBoxSize?.[0], T = E ? { w: Math.round(E.inlineSize), h: Math.round(E.blockSize) } : { w: Math.round(I.contentRect.width), h: Math.round(I.contentRect.height) };
    T.w === r && T.h === s || (r = T.w, s = T.h, x(), m());
  });
  y.observe(n);
  let S = null;
  function A() {
    S?.removeEventListener("change", A), o = devicePixelRatio, S = matchMedia(`(resolution: ${o}dppx)`), S.addEventListener("change", A), m();
  }
  A();
  const z = yh(() => {
    x(), c.map((I) => La[I]).join(" ") !== u ? m() : h();
  });
  return {
    destroy() {
      i && cancelAnimationFrame(i), z(), y.disconnect(), S.removeEventListener("change", A), a.remove(), n.classList.remove("bends"), n.style.removeProperty("--glass-pre"), n.style.removeProperty("--glass-post"), n.style.removeProperty("--glass-glare");
    }
  };
}
const Ed = "photos.theme", Td = "dark", Lh = { dark: "#000000", light: "#ffffff" };
function Ad(n) {
  return document.documentElement.dataset.theme = n, document.querySelector('meta[name="theme-color"]')?.setAttribute("content", Lh[n]), n;
}
function Ci() {
  return document.documentElement.dataset.theme === "light" ? "light" : Td;
}
function Ch() {
  const n = localStorage.getItem(Ed);
  return Ad(n === "dark" || n === "light" ? n : Td);
}
function Ni(n) {
  return localStorage.setItem(Ed, n), Ad(n);
}
var Nh = /* @__PURE__ */ ta('<circle cx="8" cy="8" r="2.9"></circle><path d="M8 1.2v1.6M8 13.2v1.6M1.2 8h1.6M13.2 8h1.6M3.2 3.2l1.1 1.1M11.7 11.7l1.1 1.1M3.2 12.8l1.1-1.1M11.7 4.3l1.1-1.1"></path>', 1), Ih = /* @__PURE__ */ ta('<path d="M13.6 9.7A6 6 0 1 1 6.3 2.4a4.8 4.8 0 0 0 7.3 7.3z"></path>'), Dh = /* @__PURE__ */ M('<button class="menu round"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1u2cpa8"><!></svg></button>');
function si(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ Z(qt(Ci()));
  const r = /* @__PURE__ */ q(() => e(a) === "dark" ? "White background" : "Black background");
  var s = Dh(), o = f(s), l = f(o);
  {
    var i = (u) => {
      var d = Nh();
      _(u, d);
    }, c = (u) => {
      var d = Ih();
      _(u, d);
    };
    U(l, (u) => {
      e(a) === "dark" ? u(i) : u(c, -1);
    });
  }
  N(() => {
    ve(s, "title", e(r)), ve(s, "aria-label", e(r));
  }), V("click", s, () => p(a, Ni(e(a) === "dark" ? "light" : "dark"), !0)), _(n, s), jt();
}
Ht(["click"]);
var jh = /* @__PURE__ */ M('<h1 class="svelte-1i8pk67"> </h1>'), Fh = /* @__PURE__ */ M('<div><div class="glass lifts bar svelte-1i8pk67"><div class="end svelte-1i8pk67"><button class="menu"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Library</button></div> <div class="middle svelte-1i8pk67"><!></div> <div class="end last svelte-1i8pk67"><!></div></div></div>');
function To(n, t) {
  Dt(t, !0);
  let a = re(t, "title", 3, "Add photos"), r = re(t, "children", 3, void 0), s = re(t, "wide", 3, !1), o = re(t, "height", 15, 0);
  var l = Fh();
  let i;
  var c = f(l), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  {
    var w = (y) => {
      var S = aa(), A = Ye(S);
      Eo(A, r), _(y, S);
    }, x = (y) => {
      var S = jh(), A = f(S);
      N(() => C(A, a())), _(y, S);
    };
    U(h, (y) => {
      r() ? y(w) : y(x, -1);
    });
  }
  var b = v(g, 2), m = f(b);
  si(m, {}), On(c, (y) => Ln?.(y)), Gs(() => jr(c, "clientHeight", o)), N(() => i = Ke(l, 1, "topbar svelte-1i8pk67", null, i, { wide: s() })), V("click", d, () => location.assign("/")), _(n, l), jt();
}
Ht(["click"]);
const Bh = (n) => `lists-${n}`, Hh = "X-Keep", qh = "X-Stay", ml = 1 / 0, Ao = (n) => n === ml ? "full" : String(n), Rd = (n) => n === "full" ? ml : Number(n), Uh = (n) => n <= 384 ? 64 : n <= 768 ? 32 : n <= 1536 ? 12 : 4;
function Wh(n, t) {
  const a = [];
  for (let r = 0; r < n.length; r += t) a.push(n.slice(r, r + t));
  return a;
}
function Yh(n, t) {
  const a = new Set(n), r = t.filter(({ ids: o }) => o.every((l) => a.has(l))), s = new Set(r.flatMap(({ ids: o }) => o));
  return { good: r, missing: n.filter((o) => !s.has(o)) };
}
function Kh({ photos: n, bytes: t, full: a }) {
  const r = Object.keys(t).map((o) => ({ edge: Number(o), bytes: t[o], photos: n })).sort((o, l) => o.edge - l.edge);
  if (!a) return r;
  const s = new Set(a.without);
  return [...r, { edge: ml, bytes: a.bytes, photos: n.filter((o) => !s.has(o)) }];
}
function Gh(n) {
  let t = 0;
  return n.map(({ edge: a, bytes: r }) => ({ edge: a, bytes: t += r })).slice(1);
}
const Vh = (n = "") => /^\/as\/[0-9a-f]{16}(?=\/)/.exec(n)?.[0] ?? "", Fr = Vh(globalThis.location?.pathname), tr = globalThis.document?.documentElement?.dataset.as ?? "", Ls = [768, 1536], Pd = 0.9, _n = globalThis.document?.documentElement.dataset.hosted !== void 0, ss = globalThis.document?.documentElement.dataset.hosted === "out", Ii = /* @__PURE__ */ new Set();
function Xh(n = []) {
  for (const t of n) Ii.add(t);
}
const Di = (n, t) => `/${n}/${t}.webp${Ii.has(t) ? "?hidden" : ""}`, Rs = (n, t = _n) => t ? `${Fr}/p/384/${n}` : Di("t", n), _c = (n, t = _n) => t ? `${Fr}/p/160/${n}` : Di("t", n), es = (n) => Ls.find((t) => n * Pd <= t) ?? Ls[Ls.length - 1], tl = (n, t = 1 / 0, a = _n) => a ? `${Fr}/p/${es(t)}/${n}` : Di(es(t) === Ls[0] ? "m" : "d", n), zd = Ls[Ls.length - 1], Jh = (n) => n * Pd > zd, Zh = (n, t = _n) => t ? `${Fr}/p/full/${n}` : `/x/${n}.avif${Ii.has(n) ? "?hidden" : ""}`;
function Qh(n) {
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
const oi = (n, t = {}) => n + Qh(t);
async function ia(n, t = {}) {
  const a = await fetch(Fr + oi(n, t));
  if (a.status === 401 && location.replace("/login"), !a.ok) {
    const s = await a.json().catch(() => ({}));
    throw new Error(`${n} ${a.status}${s.error ? " (" + s.error + ")" : ""}`);
  }
  const r = await a.json();
  return Array.isArray(r.hidden) && Xh(r.hidden), r;
}
async function pa(n, t) {
  const a = await fetch(Fr + n, {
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
function bc(n) {
  return n ? {
    column: n.column,
    op: n.op,
    value: Array.isArray(n.value) ? n.value.join(",") : n.value,
    decision: n.decision
  } : {};
}
const Wt = {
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
  counts: (n, t) => ia("/api/triage/counts", { ...bc(n), at: t }),
  // Distinct content, ~2.9 s. Once per screen, never per keystroke.
  files: () => ia("/api/triage/files"),
  screen: (n, t = {}) => ia("/api/triage/screen", { name: n, ...t }),
  // One directory node's still-kept children. Lazy per node because there are
  // 315,680 directories and the tree only ever shows the opened ones: 23-54 ms
  // for an ordinary node, and 1.7-3.3 s for the root and the two arch backups,
  // which hold most of those directories between them.
  tree: (n) => ia("/api/triage/tree", { path: n }),
  page: (n, t, a = 500) => ia("/api/triage/page", { ...bc(n), limit: a, ...t || {} }),
  // How much work the probe has. It does not run the probe: that opens files on
  // the USB HDD and writes the catalog, neither of which belongs in a request.
  probe: () => ia("/api/triage/probe"),
  // --- writes, all of which land in state.sqlite3 and nowhere else
  addRule: (n, t) => pa("/api/triage/rules/add", { ...n, at: t }),
  deleteRule: (n) => pa("/api/triage/rules/delete", { id: n }),
  moveRule: (n, t) => pa("/api/triage/rules/move", { id: n, at: t }),
  override: (n, t) => pa("/api/triage/override", { sha256: n, decision: t }),
  // Everybody named and the groups nobody has, one of them's faces, and the owner's answer.
  people: () => ia("/api/people"),
  faces: (n) => ia("/api/people/faces", n),
  name: (n) => pa("/api/people", n),
  // The grid's, on both sites: who is in these photographs, that somebody is in none of them, and never mind.
  whoIn: (n) => pa("/api/people/in", { photos: n }),
  notIn: (n, t) => pa("/api/people/photos", { action: "not", person: n, photos: t }),
  undoNotIn: (n) => pa("/api/people/photos", n),
  // What was triaged out, a page at a time, and which of it Claude may never look at.
  out: (n) => ia("/api/out", n),
  hide: (n, t) => pa("/api/out", { photos: n, hidden: t }),
  /** Correct a stack; the bodies are built in `fixes.js`. */
  fixStack: (n) => pa("/api/stack", n),
  // The hosted site's: leave these photographs out of everything, or put them back.
  takeOut: (n, t) => pa("/api/take-out", { photos: n, out: t }),
  // The hosted site's: who else may see some of it, how many photographs some people are in, and a change.
  accounts: () => ia("/api/accounts"),
  accountPhotos: (n) => ia("/api/accounts/count", { person: n }),
  account: (n) => pa("/api/accounts", n),
  // The hosted site's. Its answer has the browser drop every picture it has. On a phone that keeps
  // some they stay, and `sw.js` locks them.
  /** @param {boolean} stay */
  signOut: async (n) => {
    if (!navigator.onLine) throw new TypeError("Failed to fetch");
    const t = document.documentElement;
    t.classList.add("leaving");
    try {
      const a = await fetch("/logout", { method: "POST", headers: n ? { [qh]: "1" } : {} });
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
  rebuildStatus: () => ia("/api/triage/rebuild")
};
function $h() {
  let n = 0, t = 0;
  return async function(r) {
    const s = ++n, o = await r();
    return s <= t ? { stale: !0, value: void 0 } : (t = s, { stale: !1, value: o });
  };
}
function Od(n, t) {
  let a = 0;
  const r = (...s) => {
    clearTimeout(a), a = setTimeout(() => n(...s), t);
  };
  return r.cancel = () => clearTimeout(a), r.now = (...s) => {
    clearTimeout(a), n(...s);
  }, r;
}
const yc = ["B", "KB", "MB", "GB", "TB"];
function ra(n) {
  let t = Number(n) || 0, a = 0;
  for (; t >= 1e3 && a < yc.length - 1; )
    t /= 1e3, a++;
  return `${t < 10 && a > 0 ? t.toFixed(2) : Math.round(t).toLocaleString()} ${yc[a]}`;
}
function dt(n) {
  return (Number(n) || 0).toLocaleString();
}
const eg = "bdfghjkmnprstvwz", tg = "aeiou", kc = 5;
function xc(n = (t) => crypto.getRandomValues(new Uint32Array(t))) {
  const t = (r) => eg[r % 16] + tg[Math.floor(r / 16) % 5], a = Array.from(n(kc * 2), t);
  return Array.from({ length: kc }, (r, s) => a[2 * s] + a[2 * s + 1]).join("-");
}
function ng(n, t) {
  const a = t.filter((r) => n.includes(r.id)).map((r) => r.name);
  return a.length < 2 ? a[0] ?? "" : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`;
}
const Sc = (
  /** @type {const} */
  [["day", 86400], ["hour", 3600], ["minute", 60]]
);
function ag(n, t) {
  const a = t - n, [r, s] = Sc.find(([, o]) => a >= o) ?? Sc[2];
  return a < 360 ? "just now" : new Intl.RelativeTimeFormat("en", { numeric: "auto" }).format(-Math.floor(a / s), r);
}
const rg = (n, t) => `${n}
Password: ${t}`;
function Mc({ message: n }, t) {
  return / 409 \(password\)/.test(n) ? "That password is already used here. Choose another one." : / 409 \(full\)/.test(n) ? "There is no room for more accounts. Remove one first." : / 400 \(password\)/.test(n) ? `A password has at least ${t} characters, and not the same few over and over.` : / 400 \(name\)/.test(n) ? "Give the account a name of up to 60 characters." : / 400 \(people\)/.test(n) ? "Somebody you chose is no longer named. Load the page again." : / 400 \(id\)/.test(n) ? "That account is no longer there. Load the page again." : / 400 \(session\)/.test(n) ? "That device is no longer signed in. Load the page again." : / 503 /.test(n) ? "The site is busy. Try again in a moment." : `That did not work: ${n}`;
}
var sg = /* @__PURE__ */ M("<button>Sign out</button>"), og = /* @__PURE__ */ M('<li class="svelte-a2hlo7"><span class="svelte-a2hlo7"> <small class="svelte-a2hlo7"> </small></span> <!></li>'), lg = /* @__PURE__ */ M('<button class="all svelte-a2hlo7"> </button>'), ig = /* @__PURE__ */ M('<ul class="svelte-a2hlo7"></ul> <!>', 1), cg = /* @__PURE__ */ M('<p class="svelte-a2hlo7">Not signed in anywhere.</p>');
function Ec(n, t) {
  Dt(t, !0);
  let a = re(t, "busy", 3, !1);
  const r = Date.now() / 1e3, s = /* @__PURE__ */ q(() => t.devices.filter((g) => !g.here)), o = /* @__PURE__ */ q(() => [
    ...t.devices.filter((g) => g.here),
    ...e(s)
  ]), l = (g) => new Date(g * 1e3).toLocaleDateString("en-GB", { day: "numeric", month: "long" });
  var i = aa(), c = Ye(i);
  {
    var u = (g) => {
      var h = ig(), w = Ye(h);
      yt(w, 21, () => e(o), (m) => m.id, (m, y) => {
        var S = og(), A = f(S), z = f(A), I = v(z), E = f(I), T = v(A, 2);
        {
          var D = (j) => {
            var L = sg();
            N(() => {
              L.disabled = a(), ve(L, "aria-label", `Sign out ${(e(y).device || "the unknown device") ?? ""}`);
            }), V("click", L, () => t.onend(e(y))), _(j, L);
          };
          U(T, (j) => {
            e(y).here || j(D);
          });
        }
        N(
          (j, L) => {
            C(z, `${(e(y).device || "Unknown device") ?? ""} `), C(E, `${j ?? ""} · signed in ${L ?? ""}`);
          },
          [
            () => e(y).here ? "This device" : `Last used ${ag(e(y).used, r)}`,
            () => l(e(y).started)
          ]
        ), _(m, S);
      });
      var x = v(w, 2);
      {
        var b = (m) => {
          var y = lg(), S = f(y);
          N(() => {
            y.disabled = a(), C(S, e(s).length < t.devices.length ? "Sign out all other devices" : "Sign out everywhere");
          }), V("click", y, function(...A) {
            t.onendall?.apply(this, A);
          }), _(m, y);
        };
        U(x, (m) => {
          e(s).length > 1 && m(b);
        });
      }
      _(g, h);
    }, d = (g) => {
      var h = cg();
      _(g, h);
    };
    U(c, (g) => {
      t.devices.length ? g(u) : g(d, -1);
    });
  }
  _(n, i), jt();
}
Ht(["click"]);
const Tc = 40;
function ug(n) {
  return {
    likely: n.filter((t) => t.friend && !t.animal),
    pets: n.filter((t) => t.friend && t.animal),
    others: n.filter((t) => !t.friend)
  };
}
const nr = (n) => n.trim().split(/\s+/).join(" ");
function dg(n, t, a, r) {
  return r.size ? { action: "name", name: nr(n), faces: a.filter((s) => !r.has(s.id)).map((s) => s.id) } : { action: "name", name: nr(n), grp: t.grp };
}
const fg = [
  { level: "unsure", title: "Unsure", about: "Looks a little like them. Expect strangers here." },
  { level: "clothes", title: "By clothes and build", about: "Too little of the face shows. They look like this within the hour." },
  { level: "likely", title: "Likely", about: "A good match, now and then somebody who looks like them." },
  { level: "certain", title: "Nearly certain", about: "Rarely wrong." },
  { level: "said", title: "Confirmed", about: "You named these." }
];
function vg(n) {
  return fg.map((t) => ({ ...t, faces: n.filter((a) => a.level === t.level) })).filter((t) => t.faces.length);
}
function Ac(n, t) {
  return new Set(t.map((a) => a.id).filter((a) => n.has(a)));
}
function li(n, t) {
  const a = new Set(n);
  return a.delete(t) || a.add(t), a;
}
var hg = /* @__PURE__ */ M('<button type="button"> <span class="svelte-1wjmhws"> </span></button>'), gg = /* @__PURE__ */ M(' <a target="_blank" rel="noopener" class="svelte-1wjmhws">Look through them</a>', 1), pg = /* @__PURE__ */ M('<p class="failed svelte-1wjmhws" role="alert"> </p>'), mg = /* @__PURE__ */ M('<form autocomplete="off" class="svelte-1wjmhws"><label class="field svelte-1wjmhws"><span class="svelte-1wjmhws">Name</span> <input placeholder="Who it is for" maxlength="60" autocomplete="off" class="svelte-1wjmhws"/></label> <fieldset class="svelte-1wjmhws"><legend class="svelte-1wjmhws">Photos of</legend> <div class="people svelte-1wjmhws"></div> <label class="check svelte-1wjmhws"><input type="checkbox" class="svelte-1wjmhws"/> <span> <small class="svelte-1wjmhws">Some of these can be photos of somebody else.</small></span></label> <p aria-live="polite" class="svelte-1wjmhws"><!></p></fieldset> <label class="field svelte-1wjmhws"><span class="svelte-1wjmhws"> </span> <span class="with svelte-1wjmhws"><input class="mono svelte-1wjmhws" name="account-password" maxlength="1024" autocomplete="off" autocapitalize="none" spellcheck="false" aria-describedby="long"/> <button type="button" class="svelte-1wjmhws">Suggest</button></span></label> <p id="long"> </p> <!> <div class="row svelte-1wjmhws"><button class="go svelte-1wjmhws"> </button> <button type="button" class="svelte-1wjmhws">Cancel</button></div></form>');
function Rc(n, t) {
  Dt(t, !0);
  let a = re(t, "account", 3, null), r = re(t, "busy", 3, !1), s = re(t, "failed", 3, "");
  const o = a();
  let l = /* @__PURE__ */ Z(qt(o?.name ?? "")), i = /* @__PURE__ */ Z(qt(o?.people.filter((te) => t.people.some((pe) => pe.id === te)) ?? [])), c = /* @__PURE__ */ Z(qt(o?.unsure ?? !1)), u = /* @__PURE__ */ Z(qt(o ? "" : xc())), d = /* @__PURE__ */ Z(
    null
    // how many photographs that is: `{sure, all}`
  );
  const g = /* @__PURE__ */ q(() => e(i).join(",")), h = /* @__PURE__ */ q(() => e(u) !== "" && e(u).length < t.shortest), w = /* @__PURE__ */ q(() => nr(e(l)) && e(i).length && !e(h) && (o || e(u))), x = (te) => `${dt(te)} ${te === 1 ? "photo" : "photos"}`;
  Tt(() => {
    const te = e(g);
    if (p(d, null), !te) return;
    let pe = !0;
    return Wt.accountPhotos(te).then(
      (ue) => pe && p(d, ue),
      () => {
      }
      // the number is only not shown
    ), () => pe = !1;
  });
  const b = (te) => p(
    i,
    e(i).includes(te) ? e(i).filter((pe) => pe !== te) : [...e(i), te],
    !0
  );
  function m(te) {
    te.preventDefault(), !(!e(w) || r()) && t.onsave({
      ...o && { id: o.id },
      name: nr(e(l)),
      people: e(i),
      unsure: e(c),
      ...e(u) && { password: e(u) }
    });
  }
  var y = mg(), S = f(y), A = v(f(S), 2);
  hl(A, !o);
  var z = v(S, 2), I = v(f(z), 2);
  yt(I, 21, () => t.people, (te) => te.id, (te, pe) => {
    const ue = /* @__PURE__ */ q(() => e(i).includes(e(pe).id));
    var me = hg();
    let Je;
    var tt = f(me), Fe = v(tt), Pe = f(Fe);
    N(
      ($e) => {
        ve(me, "aria-pressed", e(ue)), Je = Ke(me, 1, "svelte-1wjmhws", null, Je, { on: e(ue) }), C(tt, e(pe).name), C(Pe, $e);
      },
      [
        () => dt(e(c) ? e(pe).all : e(pe).sure)
      ]
    ), V("click", me, () => b(e(pe).id)), _(te, me);
  });
  var E = v(I, 2), T = f(E), D = v(T, 2), j = f(D), L = v(E, 2), G = f(L);
  {
    var P = (te) => {
      var pe = hn("Choose one or more people. A photo is shown if any of them is in it.");
      _(te, pe);
    }, F = (te) => {
      var pe = gg(), ue = Ye(pe), me = v(ue);
      N(
        (Je) => {
          C(ue, `They will see ${Je ?? ""}. `), ve(me, "href", `/?person=${e(g) ?? ""}`);
        },
        [
          () => x(e(c) ? e(d).all : e(d).sure)
        ]
      ), _(te, pe);
    }, B = (te) => {
      var pe = hn(" ");
      _(te, pe);
    };
    U(G, (te) => {
      e(i).length ? e(d) ? te(F, 1) : te(B, -1) : te(P);
    });
  }
  var Q = v(z, 2), ne = f(Q), J = f(ne), se = v(ne, 2), he = f(se), K = v(he, 2), Y = v(Q, 2);
  let ee;
  var X = f(Y), ke = v(Y, 2);
  {
    var Te = (te) => {
      var pe = pg(), ue = f(pe);
      N(() => C(ue, s())), _(te, pe);
    };
    U(ke, (te) => {
      s() && te(Te);
    });
  }
  var ce = v(ke, 2), de = f(ce), we = f(de), Be = v(de, 2);
  N(
    (te) => {
      C(j, `Include matches that are less sure${te ?? ""} `), C(J, o ? "New password" : "Password"), ve(he, "placeholder", o ? "Unchanged" : ""), ee = Ke(Y, 1, "svelte-1wjmhws", null, ee, { failed: e(h) }), C(X, `At least ${t.shortest ?? ""} characters${o && e(u) ? ". It signs them out everywhere, until they use the new one" : ""}.`), de.disabled = !e(w) || r(), C(we, r() ? "Saving…" : o ? "Save" : "Create account");
    },
    [
      () => e(d) && e(d).all > e(d).sure ? `, ${dt(e(d).all - e(d).sure)} more` : ""
    ]
  ), Ct("submit", y, m), vs(A, () => e(l), (te) => p(l, te)), fh(T, () => e(c), (te) => p(c, te)), vs(he, () => e(u), (te) => p(u, te)), V("click", K, () => p(u, xc(), !0)), V("click", Be, function(...te) {
    t.oncancel?.apply(this, te);
  }), _(n, y), jt();
}
Ht(["click"]);
var wg = /* @__PURE__ */ M('<p class="ended svelte-9lrgvc"> </p>'), _g = /* @__PURE__ */ M('<div role="status"><!></div>'), bg = /* @__PURE__ */ M('<p class="failed svelte-9lrgvc" role="alert"> </p>'), yg = /* @__PURE__ */ M('<section class="made svelte-9lrgvc" role="status"><h2 class="svelte-9lrgvc"> </h2> <p class="svelte-9lrgvc">Send them this. The password is not kept anywhere you can read it, so copy it before you leave this page.</p> <dl class="svelte-9lrgvc"><dt class="svelte-9lrgvc">Address</dt> <dd class="svelte-9lrgvc"> </dd> <dt class="svelte-9lrgvc">Password</dt> <dd class="mono svelte-9lrgvc"> </dd></dl> <div class="row svelte-9lrgvc"><button class="go svelte-9lrgvc"> </button> <button>Done</button></div> <p class="quiet svelte-9lrgvc">To see what they see, press View beside their name. There is no need to sign in as them, which would remove the photos kept on this device.</p></section>'), kg = /* @__PURE__ */ M('<p class="svelte-9lrgvc">Loading…</p>'), xg = /* @__PURE__ */ M('<h1 class="svelte-9lrgvc">Nobody has a name yet</h1> <p class="svelte-9lrgvc">Name the people in your photos on your computer, under People. They are here after the next backup.</p>', 1), Sg = /* @__PURE__ */ M("<button>New account</button>"), Mg = /* @__PURE__ */ M('<header class="svelte-9lrgvc"><h1 class="svelte-9lrgvc">Who can see your photos</h1> <!></header> <p class="svelte-9lrgvc">Each account has its own password and shows only the photos of the people you choose. New photos of them appear automatically.</p> <!>', 1), Eg = /* @__PURE__ */ M('<div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc"> </strong> <span class="svelte-9lrgvc"> </span></div> <button>View</button> <button>Change</button> <button>Remove</button></div> <!> <!>', 1), Tg = /* @__PURE__ */ M('<li class="svelte-9lrgvc"><!></li>'), Ag = /* @__PURE__ */ M(
  `<!> <ul class="svelte-9lrgvc"><li class="svelte-9lrgvc"><div class="account svelte-9lrgvc"><div class="about svelte-9lrgvc"><strong class="svelte-9lrgvc">You</strong><span class="svelte-9lrgvc">All your photos</span></div></div> <!> <!></li> <!></ul> <p class="after svelte-9lrgvc">A device you sign out can no longer load anything from the gallery. The photos it keeps are locked the next
      time it reaches the gallery. Until then, someone who can unlock the device can still see those.</p>`,
  1
), Rg = /* @__PURE__ */ M('<!> <main class="svelte-9lrgvc"><!> <!> <!></main>', 1);
function Pg(n, t) {
  Dt(t, !0);
  const a = (P, F = Qt) => {
    var B = _g(), Q = f(B);
    {
      var ne = (J) => {
        var se = wg(), he = f(se);
        N(() => C(he, e(u).said)), _(J, se);
      };
      U(Q, (J) => {
        e(u)?.id === F() && J(ne);
      });
    }
    _(P, B);
  };
  let r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(""), o = /* @__PURE__ */ Z(!1), l = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z(null), c = /* @__PURE__ */ Z(!1), u = /* @__PURE__ */ Z(null);
  const d = (P) => `${dt(P)} ${P === 1 ? "photo" : "photos"}`, g = location.origin;
  kn(async () => {
    try {
      p(r, await Wt.accounts());
    } catch (P) {
      p(s, Mc(P, 0), !0);
    }
  });
  async function h(P) {
    if (e(o)) return !1;
    p(o, !0), p(s, "");
    try {
      return p(r, await Wt.account(P)), !0;
    } catch (F) {
      return p(s, Mc(F, e(r).shortest), !0), !1;
    } finally {
      p(o, !1);
    }
  }
  async function w(P) {
    await h({ action: "save", ...P }) && (p(l, null), p(c, !1), p(i, P.password ? { name: P.name, password: P.password } : null), scrollTo(0, 0));
  }
  function x(P) {
    p(s, ""), p(u, null), p(i, null), p(l, P, !0);
  }
  async function b(P) {
    confirm(`Remove ${P.name}? They are signed out and their password stops working.`) && (p(i, null), p(u, null), await h({ action: "remove", id: P.id }));
  }
  async function m(P, F) {
    if (p(u, null), !await h({
      action: "sign-out",
      ...F ? { session: F.id } : P && { id: P.id }
    })) return;
    const B = F ? F.device || "The device" : P ? `${P.name}, on every device,` : "Every other device", Q = P ? "Their password still works. To keep them out, change it or remove the account." : "Your password still works. If somebody else may know it, change it on your computer.";
    p(u, { id: P?.id ?? "", said: `${B} is signed out. ${Q}` });
  }
  async function y() {
    try {
      await navigator.clipboard.writeText(rg(g, e(i).password)), p(c, !0);
    } catch {
      p(s, "It could not be copied. Select the password and copy it yourself.");
    }
  }
  document.title = "Accounts";
  var S = Rg(), A = Ye(S);
  To(A, { title: "Accounts" });
  var z = v(A, 2), I = f(z);
  {
    var E = (P) => {
      var F = bg(), B = f(F);
      N(() => C(B, e(s))), _(P, F);
    };
    U(I, (P) => {
      e(s) && !e(l) && P(E);
    });
  }
  var T = v(I, 2);
  {
    var D = (P) => {
      var F = yg(), B = f(F), Q = f(B), ne = v(B, 4), J = v(f(ne), 2), se = f(J), he = v(J, 4), K = f(he), Y = v(ne, 2), ee = f(Y), X = f(ee), ke = v(ee, 2);
      N(() => {
        C(Q, `${e(i).name ?? ""} can sign in now`), C(se, g), C(K, e(i).password), C(X, e(c) ? "Copied" : "Copy both");
      }), V("click", ee, y), V("click", ke, () => p(i, null)), _(P, F);
    };
    U(T, (P) => {
      e(i) && P(D);
    });
  }
  var j = v(T, 2);
  {
    var L = (P) => {
      var F = aa(), B = Ye(F);
      {
        var Q = (ne) => {
          var J = kg();
          _(ne, J);
        };
        U(B, (ne) => {
          e(s) || ne(Q);
        });
      }
      _(P, F);
    }, G = (P) => {
      var F = Ag(), B = Ye(F);
      {
        var Q = (ee) => {
          var X = xg();
          _(ee, X);
        }, ne = (ee) => {
          var X = Mg(), ke = Ye(X), Te = v(f(ke), 2);
          {
            var ce = (Be) => {
              var te = Sg();
              V("click", te, () => x("new")), _(Be, te);
            };
            U(Te, (Be) => {
              e(l) !== "new" && Be(ce);
            });
          }
          var de = v(ke, 4);
          {
            var we = (Be) => {
              Rc(Be, {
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
            U(de, (Be) => {
              e(l) === "new" && Be(we);
            });
          }
          _(ee, X);
        };
        U(B, (ee) => {
          e(r).people.length ? ee(ne, -1) : ee(Q);
        });
      }
      var J = v(B, 2), se = f(J), he = v(f(se), 2);
      Ec(he, {
        get devices() {
          return e(r).devices;
        },
        get busy() {
          return e(o);
        },
        onend: (ee) => m(null, ee),
        onendall: () => m(null, null)
      });
      var K = v(he, 2);
      a(K, () => "");
      var Y = v(se, 2);
      yt(Y, 17, () => e(r).accounts, (ee) => ee.id, (ee, X) => {
        var ke = Tg(), Te = f(ke);
        {
          var ce = (we) => {
            Rc(we, {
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
          }, de = (we) => {
            var Be = Eg(), te = Ye(Be), pe = f(te), ue = f(pe), me = f(ue), Je = v(ue, 2), tt = f(Je), Fe = v(pe, 2), Pe = v(Fe, 2), $e = v(Pe, 2), Ee = v(te, 2);
            Ec(Ee, {
              get devices() {
                return e(X).devices;
              },
              get busy() {
                return e(o);
              },
              onend: (et) => m(e(X), et),
              onendall: () => m(e(X), null)
            });
            var Ve = v(Ee, 2);
            a(Ve, () => e(X).id), N(
              (et, wt) => {
                C(me, e(X).name), C(tt, `${et ?? ""} · ${wt ?? ""}`), Pe.disabled = e(o), $e.disabled = e(o);
              },
              [
                () => ng(e(X).people, e(r).people) || "Nobody who is still named",
                () => d(e(X).photos)
              ]
            ), V("click", Fe, () => location.assign(`/as/${e(X).id}/`)), V("click", Pe, () => x(e(X).id)), V("click", $e, () => b(e(X))), _(we, Be);
          };
          U(Te, (we) => {
            e(l) === e(X).id ? we(ce) : we(de, -1);
          });
        }
        _(ee, ke);
      }), _(P, F);
    };
    U(j, (P) => {
      e(r) === null ? P(L) : P(G, -1);
    });
  }
  _(n, S), jt();
}
Ht(["click"]);
const [zg, Og] = (
  /** @type {const} */
  ["long", "short"].map(
    (n) => new Intl.DateTimeFormat(void 0, { weekday: n, day: "numeric", month: n, year: "numeric" })
  )
);
function _r(n, t = "long") {
  return (t === "long" ? zg : Og).format(wl(n));
}
const Lg = new Intl.DateTimeFormat(void 0, { month: "long" }), ji = new Intl.DateTimeFormat(void 0, { month: "short" }), Cg = new Intl.DateTimeFormat(void 0, { day: "numeric", month: "short" }), Ld = new Intl.DateTimeFormat(void 0, { weekday: "short" });
function wl(n) {
  const [t, a, r] = n.split("-").map(Number);
  return new Date(t, a - 1, r);
}
function Ng(n) {
  return n ? { name: ji.format(wl(n)), year: n.slice(0, 4) } : { name: "No date", year: "" };
}
function Ig(n, t) {
  if (!n) return { month: "No date", year: "", date: "", weekday: "" };
  const a = wl(n);
  return {
    month: ji.format(a),
    year: t ? n.slice(0, 4) : "",
    date: String(a.getDate()),
    weekday: Ld.format(a)
  };
}
function Dg(n, t, a) {
  if (!n) return [["No date", ""]];
  const r = wl(n), s = n.slice(0, 4), o = Cg.format(r), l = Ld.format(r);
  return t && a >= 164 ? [[(a >= 202 ? Lg : ji).format(r), s], [String(r.getDate()), l]] : a < 112 ? [[o, ""]] : [[o, t ? s : l]];
}
const Fi = [
  { value: "above", label: "Above" },
  { value: "beside", label: "Beside" },
  { value: "off", label: "Off" }
], Cd = "photos.days";
function jg() {
  const n = localStorage.getItem(Cd);
  return Fi.some(({ value: t }) => t === n) ? n : "above";
}
function Fg(n) {
  return localStorage.setItem(Cd, n), n;
}
async function dr(n, t) {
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
const Pc = 2e3, za = {
  status: () => dr(""),
  drives: () => dr("/drives"),
  shots: () => dr("/shots"),
  pick: () => dr("/pick", {}),
  scan: (n) => dr("/scan", n === void 0 ? {} : { source: n }),
  add: () => dr("/add", {}),
  stop: () => dr("/stop", {}),
  drop: () => dr("/drop", {}),
  choose: async (n, t) => {
    for (let a = 0; a < t.length; a += Pc)
      await dr("/choose", { [n]: t.slice(a, a + Pc) });
  }
}, ii = (n) => `/api/import/t/${n.s}.webp`, Bg = (n) => `/api/import/p/${n.s}.webp`, Hg = {
  screenshot: "Screenshot?",
  dark: "Nearly black?",
  blurry: "Blurry?",
  damaged: "Damaged?"
}, nl = (n) => Hg[n.hint], Nd = (n) => n.t && n.sure ? n.t.slice(0, 10) : "", ci = (n) => n ? _r(n) : "No reliable date";
function qg(n) {
  if (n == null) return "";
  if (n < 60) return "less than a minute left";
  const t = Math.round(n / 60);
  return t < 60 ? `about ${t} min left` : `about ${Math.floor(t / 60)} h ${t % 60} min left`;
}
function _l(n, t = 46) {
  if (n.length <= t) return n;
  const a = n.split("\\");
  let r = a.pop();
  for (; a.length > 1 && `${a[0]}\\…\\${a.at(-1)}\\${r}`.length <= t; )
    r = `${a.pop()}\\${r}`;
  return `${a[0]}\\…\\${r}`;
}
const ui = (n, t, a = t + "s") => `${dt(n)} ${n === 1 ? t : a}`, di = (n, t) => [n && ui(n, "photo"), t && ui(t, "video")].filter(Boolean).join(" and ");
var Ug = /* @__PURE__ */ M('<h2 class="svelte-6fjrsh"> </h2>'), Wg = /* @__PURE__ */ M("<section><!> <!></section>");
function Bi(n, t) {
  let a = re(t, "title", 3, ""), r = re(t, "middle", 3, !1);
  var s = Wg();
  let o;
  var l = f(s);
  {
    var i = (u) => {
      var d = Ug(), g = f(d);
      N(() => C(g, a())), _(u, d);
    };
    U(l, (u) => {
      a() && u(i);
    });
  }
  var c = v(l, 2);
  Eo(c, () => t.children), On(s, (u) => Ln?.(u)), N(() => o = Ke(s, 1, "glass popover svelte-6fjrsh", null, o, { middle: r() })), _(n, s);
}
var Yg = /* @__PURE__ */ M('<span class="where svelte-7wjaef"> </span>'), Kg = /* @__PURE__ */ ta('<path d="m15 25 6.5 6.5L34 18"></path>'), Gg = /* @__PURE__ */ ta('<path d="M24 14v13M24 33.5v.1"></path>'), Vg = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Everything is accounted for</h2> <p class="verdict svelte-7wjaef">Every photo and video in <!> is now either in the library or was turned down
      by you.</p>`,
  1
), Xg = /* @__PURE__ */ M(
  `<h2 class="svelte-7wjaef">Not checked</h2> <p class="verdict svelte-7wjaef"><!> was gone before the last check, so this cannot say whether everything on
      it arrived. Put it back and look again to find out.</p>`,
  1
), Jg = /* @__PURE__ */ M('<li class="svelte-7wjaef"><span class="mono"> </span> <span class="dim svelte-7wjaef"> </span></li>'), Zg = /* @__PURE__ */ M('<li class="dim svelte-7wjaef"> </li>'), Qg = /* @__PURE__ */ M('<h2 class="svelte-7wjaef">Not everything is accounted for</h2> <p class="verdict svelte-7wjaef"> <!> </p> <ul class="svelte-7wjaef"><!> <!></ul>', 1), $g = /* @__PURE__ */ M('<div class="svelte-7wjaef"><dt class="svelte-7wjaef"> </dt><dd class="svelte-7wjaef"> </dd></div>'), ep = /* @__PURE__ */ M('<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="22" class="svelte-7wjaef"></circle><!></svg> <!> <dl class="svelte-7wjaef"></dl> <footer class="svelte-7wjaef"><button class="menu">Add more</button> <button class="menu go"> </button></footer>', 1);
function tp(n, t) {
  Dt(t, !0);
  const a = (i) => {
    var c = Yg(), u = f(c);
    N(
      (d) => {
        ve(c, "title", t.batch.source), C(u, d);
      },
      [() => _l(t.batch.source)]
    ), _(i, c);
  }, r = /* @__PURE__ */ q(() => t.batch.summary), s = /* @__PURE__ */ q(() => Object.values(e(r).other).reduce((i, c) => i + c, 0)), o = /* @__PURE__ */ q(() => Object.keys(e(r).other).slice(0, 6).join(" ")), l = /* @__PURE__ */ q(() => [
    [
      "Added",
      di(e(r).photos, e(r).videos) || "Nothing new"
    ],
    [
      "Copied into the library and checked",
      e(r).bytes && ra(e(r).bytes)
    ],
    [
      "Turned down, and remembered for next time",
      e(r).discarded && dt(e(r).discarded)
    ],
    [
      "Already in the library",
      e(r).library && dt(e(r).library)
    ],
    [
      "Turned down before",
      e(r).turned_down && dt(e(r).turned_down)
    ],
    [
      "Repeats of another here",
      e(r).repeats && dt(e(r).repeats)
    ],
    [
      `Not photos or videos (${e(o)})`,
      e(s) && dt(e(s))
    ]
  ].filter((i) => i[1]));
  Bi(n, {
    middle: !0,
    children: (i, c) => {
      var u = ep(), d = Ye(u);
      let g;
      var h = v(f(d));
      {
        var w = (D) => {
          var j = Kg();
          _(D, j);
        }, x = (D) => {
          var j = Gg();
          _(D, j);
        };
        U(h, (D) => {
          e(r).complete ? D(w) : D(x, -1);
        });
      }
      var b = v(d, 2);
      {
        var m = (D) => {
          var j = Vg(), L = v(Ye(j), 2), G = v(f(L));
          a(G), _(D, j);
        }, y = (D) => {
          var j = Xg(), L = v(Ye(j), 2), G = f(L);
          a(G), _(D, j);
        }, S = (D) => {
          var j = Qg(), L = v(Ye(j), 2), G = f(L), P = v(G);
          a(P);
          var F = v(P), B = v(L, 2), Q = f(B);
          yt(Q, 17, () => e(r).problems, (se) => se.name + se.why, (se, he) => {
            var K = Jg(), Y = f(K), ee = f(Y), X = v(Y, 2), ke = f(X);
            N(() => {
              C(ee, e(he).name), C(ke, e(he).why);
            }), _(se, K);
          });
          var ne = v(Q, 2);
          {
            var J = (se) => {
              var he = Zg(), K = f(he);
              N((Y) => C(K, `and ${Y ?? ""} more`), [
                () => dt(e(r).problem_count - e(r).problems.length)
              ]), _(se, he);
            };
            U(ne, (se) => {
              e(r).problem_count > e(r).problems.length && se(J);
            });
          }
          N(
            (se) => {
              C(G, `${se ?? ""} in `), C(F, ` ${e(r).problem_count === 1 ? "is" : "are"} neither in the library nor turned down.`);
            },
            [() => ui(e(r).problem_count, "file")]
          ), _(D, j);
        };
        U(b, (D) => {
          e(r).complete ? D(m) : e(r).checked ? D(S, -1) : D(y, 1);
        });
      }
      var A = v(b, 2);
      yt(A, 21, () => e(l), ([D, j]) => D, (D, j) => {
        var L = /* @__PURE__ */ q(() => ls(e(j), 2));
        let G = () => e(L)[0], P = () => e(L)[1];
        var F = $g(), B = f(F), Q = f(B), ne = v(B), J = f(ne);
        N(() => {
          C(Q, G()), C(J, P());
        }), _(D, F);
      });
      var z = v(A, 2), I = f(z), E = v(I, 2), T = f(E);
      N(() => {
        g = Ke(d, 0, "mark svelte-7wjaef", null, g, { bad: !e(r).complete }), C(T, e(r).photos || e(r).videos ? "See them in the library" : "Go to the library");
      }), V("click", I, function(...D) {
        t.onread?.apply(this, D);
      }), V("click", E, () => {
        t.onread(), location.assign("/");
      }), _(i, u);
    },
    $$slots: { default: !0 }
  }), jt();
}
Ht(["click"]);
const Un = (
  /** @type {any} */
  globalThis.photosApp ?? null
), ts = [];
Un && addEventListener("photosback", () => {
  const n = ts.pop();
  Un.over(ts.length), n?.();
});
function np(n) {
  const t = () => n();
  return ts.push(t), Un.over(ts.length), () => {
    const a = ts.indexOf(t);
    a < 0 || (ts.splice(a, 1), Un.over(ts.length));
  };
}
function qs(n) {
  if (Un) return np(n);
  const { CloseWatcher: t } = (
    /** @type {any} */
    globalThis
  );
  if (!t || !matchMedia("(pointer: coarse) and (hover: none)").matches) return () => {
  };
  const a = new t();
  return a.onclose = n, () => a.destroy();
}
const ap = { ArrowDown: ["y", 1], ArrowUp: ["y", -1], ArrowRight: ["x", 1], ArrowLeft: ["x", -1] };
function bl(n) {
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
    const [c, u] = ap[n.key] ?? [];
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
      i = w.find((x) => x.dataset.current === "true") ?? w[0];
    }
  }
  n.preventDefault(), i?.focus();
}
function no(n) {
  return [...n.querySelectorAll("[data-item]:not(:disabled)")];
}
function al(n, { duration: t = 170 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => {
      const s = (1 - r) ** 3;
      return `opacity: ${r}; transform: translateY(${-10 * s}px) scale(${1 - 0.04 * s})`;
    }
  };
}
function Us(n, { duration: t = 180 } = {}) {
  return {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : t,
    css: (r) => `opacity: ${r}; transform: translateY(${8 * (1 - r) ** 3}px)`
  };
}
var rp = /* @__PURE__ */ M('<button class="item" role="menuitem" data-item=""><span class="name"> </span></button>'), sp = /* @__PURE__ */ M('<div class="glass popover menu svelte-jroghn" role="menu" tabindex="-1" data-col=""></div>');
function Hi(n, t) {
  Dt(t, !0);
  let a = re(t, "items", 19, () => []), r = re(t, "onclose", 3, () => {
  }), s = /* @__PURE__ */ Z(null), o = /* @__PURE__ */ Z(0), l = /* @__PURE__ */ Z(0);
  Tt(() => {
    p(o, Math.max(8, Math.min(t.x, document.documentElement.clientWidth - e(s).offsetWidth - 8)), !0), p(l, Math.max(8, Math.min(t.y, window.innerHeight - e(s).offsetHeight - 8)), !0);
  }), kn(() => {
    const d = (
      /** @type {HTMLElement | null} */
      document.activeElement
    );
    return e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }), () => {
      e(s)?.contains(document.activeElement) && d?.focus({ preventScroll: !0 });
    };
  }), kn(() => qs(() => r()()));
  function i(d) {
    r()(), d.run();
  }
  var c = sp();
  Ct("pointerdown", yn, (d) => e(s) && !e(s).contains(d.target) && r()()), Ct("scroll", yn, () => r()()), Ct("blur", yn, () => r()()), Ct("keydown", yn, (d) => (d.key === "Escape" || d.key === "Tab") && r()());
  let u;
  yt(c, 21, a, (d) => d.label, (d, g) => {
    var h = rp(), w = f(h), x = f(w);
    N(() => C(x, e(g).label)), V("click", h, () => i(e(g))), _(d, h);
  }), Gn(c, (d) => p(s, d), () => e(s)), On(c, (d) => Ln?.(d)), N(() => u = Xt(c, "", u, { left: `${e(o) ?? ""}px`, top: `${e(l) ?? ""}px` })), V("keydown", c, function(...d) {
    bl?.apply(this, d);
  }), V("contextmenu", c, (d) => d.preventDefault()), ka(1, c, () => al, () => ({ duration: 140 })), ka(2, c, () => al, () => ({ duration: 90 })), _(n, c), jt();
}
Ht(["keydown", "contextmenu", "click"]);
var op = /* @__PURE__ */ M('<button class="menu svelte-boz1c"> </button>'), lp = /* @__PURE__ */ M('<dialog class="glass popover svelte-boz1c"><div class="inside svelte-boz1c"><h2 class="svelte-boz1c"> </h2> <!> <footer class="svelte-boz1c"><!> <button> </button></footer></div></dialog>');
function Uo(n, t) {
  Dt(t, !0);
  let a = re(t, "no", 3, "Keep reviewing"), r = re(t, "lasting", 3, !1), s = re(t, "onaway", 19, () => t.onno), o = /* @__PURE__ */ Z(void 0);
  Tt(() => {
    e(o).showModal(), e(o).querySelector(r() ? "footer button" : "footer button:last-child").focus();
  });
  var l = lp(), i = f(l), c = f(i), u = f(c), d = v(c, 2);
  Eo(d, () => t.children);
  var g = v(d, 2), h = f(g);
  {
    var w = (y) => {
      var S = op(), A = f(S);
      N(() => C(A, a())), V("click", S, function(...z) {
        t.onno?.apply(this, z);
      }), _(y, S);
    };
    U(h, (y) => {
      a() && y(w);
    });
  }
  var x = v(h, 2);
  let b;
  var m = f(x);
  On(l, (y) => Ln?.(y)), Gn(l, (y) => p(o, y), () => e(o)), N(() => {
    ve(l, "aria-label", t.title), C(u, t.title), b = Ke(x, 1, "menu svelte-boz1c", null, b, { go: !r(), lasting: r() }), C(m, t.yes);
  }), Ct("cancel", l, (y) => {
    y.preventDefault(), t.onno();
  }), V("click", l, (y) => y.target === e(o) && s()()), V("keydown", l, (y) => y.stopPropagation()), V("click", x, function(...y) {
    t.onyes?.apply(this, y);
  }), _(n, l), jt();
}
Ht(["click", "keydown"]);
const Xr = 236, ip = 300, Ps = 6, Wo = 8, fi = 12, cp = 42, zc = 58, Id = (n) => n.w && n.h ? Math.min(Math.max(n.w / n.h, 0.5), 2.4) : 1;
function Dd(n) {
  const t = /* @__PURE__ */ new Map();
  return n.forEach((a, r) => {
    t.has(a.g) || t.set(a.g, { g: a.g, day: Nd(a), items: [], twins: [] });
    const s = t.get(a.g);
    s.items.push({ index: r, w: a.w, h: a.h }), a.twin && !s.twins.some((o) => o.s === a.twin.s) && s.twins.push(a.twin);
  }), [...t.values()].map(({ twins: a, ...r }) => ({
    ...r,
    size: r.items.length,
    // One is enough to compare against; a burst can match a burst.
    items: [...r.items, ...a.slice(0, 1).map((s) => ({ twin: s, w: s.w, h: s.h }))]
  }));
}
function up(n, t) {
  const a = [];
  let r = 0, s = [];
  const o = () => {
    s.length && (r = Oc(a, s, r, t)), s = [];
  }, l = Dd(n);
  for (const i of new Set(l.map((c) => c.day))) {
    const c = l.filter((d) => d.day === i), u = c.flatMap((d) => d.items.flatMap((g) => g.index ?? []));
    a.push({ day: i, top: r, height: zc, indices: u }), r += zc;
    for (const d of c) {
      const g = { unit: d, items: d.items, first: !0, last: !0 };
      if (Jr([g], t) < Xr * 0.8) {
        o();
        const x = [[]];
        for (const m of d.items)
          Jr([{ unit: d, items: x.at(-1) }], t) <= Xr && x.push([]), x.at(-1).push(m);
        const b = Jr([{ unit: d, items: x[0] }], t);
        x.forEach((m, y) => {
          const S = y === x.length - 1;
          r = Oc(a, [{ unit: d, items: m, first: !y, last: S }], r, t, b);
        });
        continue;
      }
      const h = Jr(s, t), w = Jr([...s, g], t);
      s.length && w < Xr && Xr / w > h / Xr && o(), s.push(g), Jr(s, t) <= Xr && o();
    }
    o();
  }
  return { rows: a, height: r };
}
const Cs = (n) => n.unit.items.length > 1;
function jd(n, t) {
  return Cs(n) || Cs(t) ? fi : Ps;
}
function Jr(n, t) {
  let a = t, r = 0;
  return n.forEach((s, o) => {
    a -= Ps * (s.items.length - 1) + (Cs(s) ? Wo * 2 : 0), o && (a -= jd(n[o - 1], s));
    for (const l of s.items) r += Id(l);
  }), r ? a / r : 1 / 0;
}
function Oc(n, t, a, r, s = 0) {
  const o = Jr(t, r), l = s ? Math.min(o, s) : o <= ip ? o : Xr, i = Math.round(l), c = t.some(Cs), { first: u, last: d } = t[0], g = c && u ? cp : 0, h = d ? Wo : Ps;
  c && n.at(-1)?.panels?.length === 0 && (a += fi - Ps);
  const w = [], x = [];
  let b = 0;
  t.forEach((y, S) => {
    S && (b += jd(t[S - 1], y));
    const A = Math.round(b);
    if (Cs(y) && (b += Wo), y.items.forEach((z, I) => {
      I && (b += Ps);
      const E = Math.round(b);
      b += Id(z) * l, w.push({ index: z.index, twin: z.twin, x: E, y: g, w: Math.round(b) - E, h: i });
    }), Cs(y)) {
      b += Wo;
      const { g: z, size: I } = y.unit, E = s ? r : Math.round(b) - A;
      x.push({ g: z, size: I, x: A, w: E, h: g + i + h, label: u, last: d });
    }
  });
  const m = g + i + (c ? h : 0);
  return n.push({ top: a, height: m, tiles: w, panels: x }), a + m + (c ? d ? fi : 0 : Ps);
}
function dp(n, t, a) {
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
function fp(n, t, a) {
  let r = t;
  for (; n[r]?.g === n[t].g; ) r += a;
  if (!n[r]) return t;
  for (; a < 0 && n[r - 1]?.g === n[r].g; ) r -= 1;
  return r;
}
function Ol(n) {
  return n.reduce((t, a) => (a.score ?? -1e9) > (t.score ?? -1e9) ? a : t);
}
const Yo = {
  all: { label: "All", has: (n) => !n.old },
  alike: { label: "Look-alikes", has: (n, t) => !n.old && (t.get(n.g).length > 1 || n.twin) },
  check: { label: "Worth a check", has: (n) => !n.old && n.hint },
  discarded: { label: "Discarded", has: (n, t, a) => !n.old && !a[n.s] },
  old: { label: "Turned down before", has: (n) => n.old }
};
function Fd(n) {
  const t = /* @__PURE__ */ new Map();
  for (const a of n)
    t.has(a.g) ? t.get(a.g).push(a) : t.set(a.g, [a]);
  return t;
}
const vp = (n) => n.map((t) => t.old ? { ...t, g: `old ${t.g}` } : t);
function Lc(n, t, a, r = Fd(t)) {
  const s = t.filter((l) => Yo[n].has(l, r, a)), o = Dd(s);
  return [...new Set(o.map((l) => l.day))].flatMap(
    (l) => o.filter((i) => i.day === l).flatMap((i) => i.items.flatMap((c) => s[c.index] ?? []))
  );
}
function hp(n) {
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
    const t = Uint8Array.from(atob(n), (P) => P.charCodeAt(0)), a = t[0] | t[1] << 8 | t[2] << 16, r = t[3] | t[4] << 8, s = (a & 63) / 63, o = (a >> 6 & 63) / 31.5 - 1, l = (a >> 12 & 63) / 31.5 - 1, i = (a >> 18 & 31) / 31, c = a >> 23, u = (r >> 3 & 63) / 63, d = (r >> 9 & 63) / 63, g = r >> 15, h = Math.max(3, g ? c ? 5 : 7 : r & 7), w = Math.max(3, g ? r & 7 : c ? 5 : 7);
    let x = c ? 6 : 5, b = 0;
    const m = (P, F, B) => {
      const Q = [];
      for (let ne = 0; ne < F; ne++)
        for (let J = ne ? 0 : 1; J * F < P * (F - ne); J++) {
          const se = t[x + (b >> 1)] >> ((b++ & 1) << 2) & 15;
          Q.push((se / 7.5 - 1) * B);
        }
      return Q;
    }, y = m(h, w, i), S = m(3, 3, u * 1.25), A = m(3, 3, d * 1.25), z = h / w, I = Math.max(1, Math.round(z > 1 ? 32 : 32 * z)), E = Math.max(1, Math.round(z > 1 ? 32 / z : 32)), T = document.createElement("canvas");
    T.width = I, T.height = E;
    const D = T.getContext("2d", { willReadFrequently: !0 }), j = D.createImageData(I, E), L = [], G = [];
    for (let P = 0, F = 0; P < E; P++)
      for (let B = 0; B < I; B++, F += 4) {
        let Q = s, ne = o, J = l;
        for (let Y = 0; Y < h; Y++) L[Y] = Math.cos(Math.PI / I * (B + 0.5) * Y);
        for (let Y = 0; Y < w; Y++) G[Y] = Math.cos(Math.PI / E * (P + 0.5) * Y);
        for (let Y = 0, ee = 0; Y < w; Y++)
          for (let X = Y ? 0 : 1; X * w < h * (w - Y); X++, ee++)
            Q += y[ee] * L[X] * G[Y] * 2;
        for (let Y = 0, ee = 0; Y < 3; Y++)
          for (let X = Y ? 0 : 1; X < 3 - Y; X++, ee++) {
            const ke = L[X] * G[Y] * 2;
            ne += S[ee] * ke, J += A[ee] * ke;
          }
        const se = Q - 2 / 3 * ne, he = (3 * Q - se + J) / 2, K = he - J;
        j.data[F] = Math.max(0, Math.min(255, Math.round(255 * he))), j.data[F + 1] = Math.max(0, Math.min(255, Math.round(255 * K))), j.data[F + 2] = Math.max(0, Math.min(255, Math.round(255 * se))), j.data[F + 3] = 255;
      }
    return D.putImageData(j, 0, 0), T.toDataURL();
  } catch {
    return null;
  }
}
var gp = /* @__PURE__ */ M("<span> </span>"), pp = /* @__PURE__ */ M('<span class="rest svelte-1q5l86f"> </span> <span class="keep svelte-1q5l86f">Keep</span>', 1), mp = /* @__PURE__ */ M('<div role="presentation"><button class="open svelte-1q5l86f" tabindex="-1"><img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-1q5l86f"/></button> <div class="chips svelte-1q5l86f"></div> <button class="flip svelte-1q5l86f" tabindex="-1"><!></button></div>');
function wp(n, t) {
  Dt(t, !0);
  const a = /* @__PURE__ */ q(() => [
    t.best && "Best",
    nl(t.shot),
    t.shot.k === "video" && "Video",
    t.shot.files.length > 1 && "RAW + JPEG"
  ].filter(Boolean));
  var r = mp();
  let s, o;
  var l = f(r), i = f(l), c = v(l, 2);
  yt(c, 20, () => e(a), (w) => w, (w, x) => {
    var b = gp();
    let m;
    var y = f(b);
    N(
      (S) => {
        m = Ke(b, 1, "svelte-1q5l86f", null, m, S), C(y, x);
      },
      [
        () => ({ best: x === "Best", hint: x === nl(t.shot) })
      ]
    ), _(w, b);
  });
  var u = v(c, 2), d = f(u);
  {
    var g = (w) => {
      var x = hn("Discard");
      _(w, x);
    }, h = (w) => {
      var x = pp(), b = Ye(x), m = f(b);
      N(() => C(m, t.shot.old ? "Turned down before" : "Discarded")), _(w, x);
    };
    U(d, (w) => {
      t.kept ? w(g) : w(h, -1);
    });
  }
  N(
    (w, x) => {
      s = Ke(r, 1, "shot svelte-1q5l86f", null, s, { out: !t.kept, focused: t.focused }), ve(r, "data-shot", t.shot.s), ve(r, "data-at", t.box.index), o = Xt(r, "", o, w), ve(l, "aria-label", t.shot.files[0]), ve(i, "src", x), ve(u, "title", t.kept ? "Discard (X)" : "Keep (K)");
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
  ), V("contextmenu", r, function(...w) {
    t.onmenu?.apply(this, w);
  }), V("click", l, function(...w) {
    t.onopen?.apply(this, w);
  }), V("click", u, function(...w) {
    t.onflip?.apply(this, w);
  }), _(n, r), jt();
}
Ht(["contextmenu", "click"]);
var _p = /* @__PURE__ */ M('<span class="hint svelte-nogjv9"> </span>'), bp = /* @__PURE__ */ M('<img alt="" decoding="sync" draggable="false"/>'), yp = /* @__PURE__ */ M('<figcaption class="svelte-nogjv9">New</figcaption>'), kp = /* @__PURE__ */ M('<figure class="svelte-nogjv9"><div class="box svelte-nogjv9"><img class="now svelte-nogjv9" alt="" draggable="false"/></div> <figcaption class="svelte-nogjv9"> </figcaption></figure>'), xp = /* @__PURE__ */ M('<button><img alt="" draggable="false" class="svelte-nogjv9"/></button>'), Sp = /* @__PURE__ */ M('<span class="best svelte-nogjv9">Best</span> ', 1), Mp = /* @__PURE__ */ M('<span class="which svelte-nogjv9"><!> alike</span>'), Ep = /* @__PURE__ */ M('<button class="menu svelte-nogjv9">Keep only the best <kbd class="svelte-nogjv9">B</kbd></button>'), Tp = /* @__PURE__ */ M('<dialog class="viewer svelte-nogjv9" tabindex="-1"><header class="svelte-nogjv9"><strong class="svelte-nogjv9"> </strong> <span class="dim svelte-nogjv9"> </span> <!> <span class="space svelte-nogjv9"></span> <span class="dim svelte-nogjv9"> </span> <button class="glass puck svelte-nogjv9" title="Close (Esc)" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></header> <div class="stage svelte-nogjv9"><button class="glass puck svelte-nogjv9" title="Previous (←)" aria-label="Previous"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <figure><div class="box svelte-nogjv9"></div> <!></figure> <!> <button class="glass puck svelte-nogjv9" title="Next (→)" aria-label="Next"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-nogjv9"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <footer class="svelte-nogjv9"><div class="strip svelte-nogjv9"></div> <div class="glass acts svelte-nogjv9"><!> <span> </span> <button class="menu flip svelte-nogjv9"> <kbd class="svelte-nogjv9"> </kbd></button> <!></div></footer></dialog>');
function Ap(n, t) {
  Dt(t, !0);
  const a = 15, r = /* @__PURE__ */ q(() => t.members[t.index]), s = /* @__PURE__ */ q(() => e(r).twin ?? t.group.find((ue) => ue.twin)?.twin), o = /* @__PURE__ */ q(() => {
    const ue = t.members.findIndex((Fe) => Fe.g === e(r).g), me = t.members.filter((Fe) => Fe.g === e(r).g).length, Je = me > a ? t.index : ue + Math.floor((me - 1) / 2), tt = Math.max(0, Math.min(Je - Math.floor(a / 2), t.members.length - a));
    return t.members.slice(tt, tt + a).map((Fe, Pe) => ({ item: Fe, at: tt + Pe }));
  }), l = /* @__PURE__ */ q(() => t.members.map((ue, me) => ({ item: ue, at: me })).filter(({ item: ue, at: me }) => Math.abs(me - t.index) < 2 || ue.g === e(r).g && Math.abs(me - t.index) < 12));
  let i = /* @__PURE__ */ Z(0), c = /* @__PURE__ */ Z(0);
  function u(ue) {
    if (!ue.w || !ue.h) return { w: e(i), h: e(c) };
    const me = Math.min(e(i) / ue.w, e(c) / ue.h);
    return { w: Math.round(ue.w * me), h: Math.round(ue.h * me) };
  }
  let d = /* @__PURE__ */ Z(null);
  Tt(() => {
    e(d).showModal(), e(d).focus();
  });
  let g = /* @__PURE__ */ Z(null);
  Tt(() => {
    t.index, e(g)?.querySelector(".now")?.scrollIntoView({ inline: "center", block: "nearest" });
  });
  var h = Tp(), w = f(h), x = f(w), b = f(x), m = v(x, 2), y = f(m), S = v(m, 2);
  {
    var A = (ue) => {
      var me = _p(), Je = f(me);
      N((tt) => C(Je, tt), [() => nl(e(r))]), _(ue, me);
    }, z = /* @__PURE__ */ q(() => nl(e(r)));
    U(S, (ue) => {
      e(z) && ue(A);
    });
  }
  var I = v(S, 4), E = f(I), T = v(I, 2);
  On(T, (ue) => Ln?.(ue));
  var D = v(w, 2), j = f(D);
  On(j, (ue) => Ln?.(ue));
  var L = v(j, 2);
  let G;
  var P = f(L);
  yt(P, 21, () => e(l), ({ item: ue, at: me }) => ue.s, (ue, me) => {
    let Je = () => e(me).item, tt = () => e(me).at;
    const Fe = /* @__PURE__ */ q(() => u(Je()));
    var Pe = bp();
    let $e, Ee;
    N(
      (Ve, et) => {
        ve(Pe, "src", Ve), $e = Ke(Pe, 1, "svelte-nogjv9", null, $e, { now: tt() === t.index }), Ee = Xt(Pe, "", Ee, et);
      },
      [
        () => Bg(Je()),
        () => ({
          width: `${e(Fe).w ?? ""}px`,
          height: `${e(Fe).h ?? ""}px`,
          "background-image": `url(${ii(Je()) ?? ""})`
        })
      ]
    ), _(ue, Pe);
  });
  var F = v(P, 2);
  {
    var B = (ue) => {
      var me = yp();
      _(ue, me);
    };
    U(F, (ue) => {
      e(s) && ue(B);
    });
  }
  var Q = v(L, 2);
  {
    var ne = (ue) => {
      const me = /* @__PURE__ */ q(() => u(e(s)));
      var Je = kp(), tt = f(Je), Fe = f(tt);
      let Pe;
      var $e = v(tt, 2), Ee = f($e);
      N(
        (Ve) => {
          ve(Fe, "src", `/d/${e(s).s ?? ""}.webp?now`), Pe = Xt(Fe, "", Pe, {
            width: `${e(me).w ?? ""}px`,
            height: `${e(me).h ?? ""}px`
          }), C(Ee, `Already in your library${Ve ?? ""}`);
        },
        [
          () => e(s).t ? `, ${ci(e(s).t.slice(0, 10))}` : ""
        ]
      ), _(ue, Je);
    };
    U(Q, (ue) => {
      e(s) && ue(ne);
    });
  }
  var J = v(Q, 2);
  On(J, (ue) => Ln?.(ue));
  var se = v(D, 2), he = f(se);
  yt(he, 21, () => e(o), ({ item: ue, at: me }) => ue.s, (ue, me) => {
    let Je = () => e(me).item, tt = () => e(me).at;
    var Fe = xp();
    let Pe;
    var $e = f(Fe);
    N(
      (Ee) => {
        Pe = Ke(Fe, 1, "small svelte-nogjv9", null, Pe, {
          now: tt() === t.index,
          out: !t.kept[Je().s],
          linked: tt() > 0 && t.members[tt() - 1].g === Je().g
        }), ve(Fe, "aria-label", Je().files[0]), ve($e, "src", Ee);
      },
      [() => ii(Je())]
    ), V("click", Fe, () => t.ongo(tt() - t.index)), _(ue, Fe);
  }), Gn(he, (ue) => p(g, ue), () => e(g));
  var K = v(he, 2), Y = f(K);
  {
    var ee = (ue) => {
      var me = Mp(), Je = f(me);
      {
        var tt = (Pe) => {
          var $e = Sp(), Ee = v(Ye($e));
          N(() => C(Ee, ` of ${t.group.length ?? ""}`)), _(Pe, $e);
        }, Fe = (Pe) => {
          var $e = hn();
          N((Ee) => C($e, `${Ee ?? ""} of ${t.group.length ?? ""}`), [() => t.group.indexOf(e(r)) + 1]), _(Pe, $e);
        };
        U(Je, (Pe) => {
          t.best ? Pe(tt) : Pe(Fe, -1);
        });
      }
      _(ue, me);
    };
    U(Y, (ue) => {
      t.group.length > 1 && ue(ee);
    });
  }
  var X = v(Y, 2);
  let ke;
  var Te = f(X), ce = v(X, 2), de = f(ce), we = v(de), Be = f(we), te = v(ce, 2);
  {
    var pe = (ue) => {
      var me = Ep();
      V("click", me, function(...Je) {
        t.onbest?.apply(this, Je);
      }), _(ue, me);
    };
    U(te, (ue) => {
      t.group.length > 1 && ue(pe);
    });
  }
  On(K, (ue) => Ln?.(ue)), Gn(h, (ue) => p(d, ue), () => e(d)), N(
    (ue, me, Je, tt) => {
      ve(h, "aria-label", e(r).files[0]), C(b, ue), C(y, `${me ?? ""}${Je ?? ""} · ${tt ?? ""}`), C(E, `${t.index + 1} of ${t.members.length ?? ""}`), j.disabled = t.index === 0, G = Ke(L, 1, "svelte-nogjv9", null, G, { out: !t.kept[e(r).s] }), J.disabled = t.index === t.members.length - 1, ke = Ke(X, 1, "state svelte-nogjv9", null, ke, { gone: !t.kept[e(r).s] }), C(Te, t.kept[e(r).s] ? "Keeping" : "Discarded"), C(de, `${t.kept[e(r).s] ? "Discard" : "Keep"} `), C(Be, t.kept[e(r).s] ? "X" : "K");
    },
    [
      () => ci(Nd(e(r))),
      () => e(r).sure ? e(r).t.slice(11, 16) + " · " : "",
      () => e(r).files.join(" + "),
      () => ra(e(r).bytes)
    ]
  ), Ct("cancel", h, (ue) => {
    ue.preventDefault(), t.onclose();
  }), Ct("wheel", h, (ue) => ue.preventDefault()), V("click", T, function(...ue) {
    t.onclose?.apply(this, ue);
  }), V("click", j, () => t.ongo(-1)), jr(P, "clientWidth", (ue) => p(i, ue)), jr(P, "clientHeight", (ue) => p(c, ue)), V("click", J, () => t.ongo(1)), V("click", ce, function(...ue) {
    t.onflip?.apply(this, ue);
  }), _(n, h), jt();
}
Ht(["click"]);
var Rp = /* @__PURE__ */ M('<button> <span class="size svelte-1bn1j5r"> </span></button>'), Pp = /* @__PURE__ */ M('<button class="best svelte-1bn1j5r" title="Keep the sharpest and best exposed, and discard the rest (B)">Keep best</button> <button title="Keep all (A)" class="svelte-1bn1j5r">Keep all</button> <button title="Discard all (Shift X)" class="svelte-1bn1j5r">Discard all</button>', 1), zp = /* @__PURE__ */ M('<span class="label svelte-1bn1j5r"><strong class="svelte-1bn1j5r"> </strong> <!></span> <!>', 1), Op = /* @__PURE__ */ M("<div><!></div>"), Lp = /* @__PURE__ */ M('<figure class="svelte-1bn1j5r"><img alt="" draggable="false" class="svelte-1bn1j5r"/> <figcaption class="svelte-1bn1j5r">In your library</figcaption></figure>'), Cp = /* @__PURE__ */ M('<div class="row svelte-1bn1j5r"><!> <!></div>'), Np = /* @__PURE__ */ M('<h2 class="svelte-1bn1j5r"> <span class="svelte-1bn1j5r"> </span></h2>'), Ip = /* @__PURE__ */ M('<p class="empty svelte-1bn1j5r"> </p>'), Dp = /* @__PURE__ */ M('<p class="error svelte-1bn1j5r" role="alert"> </p>'), jp = /* @__PURE__ */ M('<div class="tray svelte-1bn1j5r"><!> <div class="glass popover bar svelte-1bn1j5r"><p class="tally svelte-1bn1j5r" aria-live="polite">Keeping <strong class="svelte-1bn1j5r"> </strong> <span class="dot svelte-1bn1j5r">·</span> Discarding <strong> </strong></p> <button class="menu plain svelte-1bn1j5r">Cancel import</button> <button class="menu plain svelte-1bn1j5r" title="Keyboard shortcuts (?)">Keys</button> <button class="menu svelte-1bn1j5r" title="Undo (U)">Undo</button> <button class="menu go svelte-1bn1j5r"> </button></div></div>'), Cc = /* @__PURE__ */ M("<li> </li>"), Fp = /* @__PURE__ */ M('<ul class="svelte-1bn1j5r"><!> <!> <li>Nothing in <span> </span> is changed.</li></ul>'), Bp = /* @__PURE__ */ M("<p>What you decided here is forgotten. The library and the photos stay as they are.</p>"), Hp = /* @__PURE__ */ M('<kbd class="svelte-1bn1j5r"> </kbd>'), qp = /* @__PURE__ */ M('<dt class="svelte-1bn1j5r"></dt> <dd class="svelte-1bn1j5r"> </dd>', 1), Up = /* @__PURE__ */ M('<dl class="svelte-1bn1j5r"></dl> <p class="hint svelte-1bn1j5r">They act on the photo you are pointing at, or the one with the ring.</p>', 1), Wp = /* @__PURE__ */ M('<!> <main class="svelte-1bn1j5r"><div class="canvas svelte-1bn1j5r" role="presentation"></div> <!></main> <!> <!> <!> <!>', 1);
function Yp(n, t) {
  Dt(t, !0);
  let a = re(t, "error", 3, "");
  const r = 900;
  let s = /* @__PURE__ */ Z([]), o = /* @__PURE__ */ Z(qt({})), l = /* @__PURE__ */ Z(!1), i = /* @__PURE__ */ Z(""), c = /* @__PURE__ */ Z("all"), u = /* @__PURE__ */ Z([]), d = /* @__PURE__ */ Z(
    0
    // what a key acts on
  ), g = /* @__PURE__ */ Z(
    !1
    // drawn round it once a key has been used
  ), h = !1, w = /* @__PURE__ */ Z(!1), x = /* @__PURE__ */ Z(
    ""
    // "add", "cancel" or "keys"
  ), b = /* @__PURE__ */ Z([]), m = /* @__PURE__ */ Z(
    null
    // `{x, y, shot}` under a right click
  ), y = /* @__PURE__ */ Z(0), S = /* @__PURE__ */ Z(0), A = /* @__PURE__ */ Z(800), z = /* @__PURE__ */ Z(56);
  const I = /* @__PURE__ */ q(() => Fd(e(s))), E = /* @__PURE__ */ q(() => new Set([...e(I).values()].filter((le) => le.length > 1).map((le) => Ol(le).s))), T = /* @__PURE__ */ q(() => up(e(u), e(y))), D = /* @__PURE__ */ q(() => e(T).rows.filter((le) => le.top + le.height > e(S) - r && le.top < e(S) + e(A) + r)), j = /* @__PURE__ */ q(() => {
    const le = { keeping: 0, discarding: 0, bytes: 0, videos: 0 };
    for (const ae of e(s))
      e(o)[ae.s] ? (le.keeping += 1, le.bytes += ae.bytes, ae.k === "video" && (le.videos += 1)) : ae.old || (le.discarding += 1);
    return le;
  }), L = /* @__PURE__ */ q(() => di(e(j).keeping - e(j).videos, e(j).videos)), G = /* @__PURE__ */ q(() => Object.keys(Yo).map((le) => [
    le,
    e(s).reduce((ae, Ae) => ae + (Yo[le].has(Ae, e(I), e(o)) ? 1 : 0), 0)
  ]));
  async function P() {
    try {
      p(s, vp((await za.shots()).shots)), p(o, Object.fromEntries(e(s).map((le) => [le.s, le.keep])), !0), e(l) ? p(u, Lc(e(c), e(s), e(o))) : await ne(B.view ?? e(c)), p(l, !0);
    } catch (le) {
      p(i, le.message, !0);
    }
  }
  const F = "photos.import.places";
  let B = {};
  const Q = () => {
    e(l) && (B = {
      ...B,
      of: t.batch.created_at,
      view: e(c),
      [e(c)]: scrollY
    }, sessionStorage.setItem(F, JSON.stringify(B)));
  };
  kn(() => {
    const le = JSON.parse(sessionStorage.getItem(F) ?? "{}");
    le.of === t.batch.created_at && (B = le), P();
  });
  async function ne(le) {
    Q();
    const ae = le === e(c) && e(l) ? 0 : B[le] ?? 0;
    p(c, le, !0), p(u, Lc(le, e(s), e(o), e(I))), p(d, 0), p(g, h = !1, !0), await Dr(), scrollTo(0, ae);
  }
  let J = Promise.resolve();
  function se(le) {
    for (const [ae, Ae] of le) e(o)[ae] = Ae;
    J = J.then(async () => {
      try {
        for (const ae of [!0, !1]) {
          const Ae = le.filter((Ie) => Ie[1] === ae).map((Ie) => Ie[0]);
          Ae.length && await za.choose(ae ? "keep" : "discard", Ae);
        }
        p(i, "");
      } catch (ae) {
        await P(), p(i, `That was not saved. ${ae.message}`);
      }
    });
  }
  function he(le) {
    const ae = le.filter(([Ae, Ie]) => e(o)[Ae.s] !== Ie).map(([Ae, Ie]) => [Ae.s, Ie]);
    return ae.length ? (p(b, [
      ...e(b),
      ae.map(([Ae, Ie]) => [Ae, !Ie])
    ]), se(ae), !0) : !1;
  }
  function K() {
    const le = e(b).at(-1);
    if (!le) return;
    p(b, e(b).slice(0, -1)), se(le);
    const ae = e(u).findIndex((Ae) => Ae.s === le[0][0]);
    ae >= 0 && Te(ae);
  }
  const Y = (le, ae) => he(e(I).get(le).map((Ae) => [Ae, ae]));
  function ee(le) {
    const ae = Ol(e(I).get(le));
    he(e(I).get(le).map((Ae) => [Ae, Ae === ae])), e(w) && e(u).includes(ae) && Te(e(u).indexOf(ae));
  }
  function X(le) {
    p(d, le, !0), h = p(w, !0);
  }
  function ke(le) {
    const ae = [
      { label: "Open", run: () => X(e(u).indexOf(le)) },
      {
        label: e(o)[le.s] ? "Discard" : "Keep",
        run: () => he([[le, !e(o)[le.s]]])
      }
    ];
    return e(I).get(le.g).length < 2 ? ae : [
      ...ae,
      {
        label: "Keep only the best alike",
        run: () => ee(le.g)
      },
      { label: "Keep all alike", run: () => Y(le.g, !0) },
      { label: "Discard all alike", run: () => Y(le.g, !1) }
    ];
  }
  async function Te(le) {
    p(d, Math.min(Math.max(le, 0), e(u).length - 1), !0), p(g, h = !0, !0), e(
      w
      /** @type {HTMLElement} */
      // one place at a time
    ) || document.activeElement?.blur(), await Dr();
    const ae = ce(e(d));
    if (!ae) return;
    const Ae = e(z) + 30;
    ae.top < scrollY ? scrollTo({ top: ae.top - 12 }) : ae.top + ae.height + Ae > scrollY + innerHeight - 90 && scrollTo({ top: ae.top + ae.height + Ae - innerHeight + 90 });
  }
  const ce = (le) => e(T).rows.find((ae) => ae.tiles?.some((Ae) => Ae.index === le));
  function de() {
    const le = ce(e(d)), ae = le && le.top + e(z) + 30 - scrollY;
    return h && le && ae + le.height > e(z) && ae < innerHeight;
  }
  function we(le) {
    if (!le.movementX && !le.movementY) return;
    const ae = le.target.closest("[data-shot]");
    ae && (p(d, Number(ae.dataset.at), !0), h = !0, p(g, !1));
  }
  function Be(le) {
    if (e(x) || e(m) || !e(u).length || le.altKey || le.metaKey) return;
    const ae = le.key.length === 1 ? le.key.toLowerCase() : le.key, Ae = e(u)[e(d)];
    if (le.ctrlKey) {
      if (ae !== "z") return;
      K();
    } else if (ae === "Escape") p(w, !1);
    else if (ae === "?") p(x, "keys");
    else if (ae === "u") K();
    else {
      if ((ae === "Enter" || ae === " ") && le.target.closest?.("button:focus-visible:not([data-shot] *)"))
        return;
      if (te.has(ae)) {
        if (!e(w) && !de()) Te(ue());
        else if (e(w) && (ae === "ArrowUp" || ae === "ArrowDown"))
          Te(fp(e(u), e(d), ae === "ArrowDown" ? 1 : -1));
        else if (ae.startsWith("Arrow")) Te(dp(e(T).rows, e(d), ae));
        else if (ae === "Enter" || ae === " ")
          p(w, !e(w)), p(g, !0);
        else if (ae === "a") Y(Ae.g, !0);
        else if (ae === "b") ee(Ae.g);
        else if (ae === "k") he([[Ae, !0]]);
        else if ((ae === "x" || ae === "Delete") && le.shiftKey) Y(Ae.g, !1);
        else if (ae === "x" || ae === "Delete") {
          const Ie = e(o)[Ae.s];
          he([[Ae, !Ie]]), Ie && e(w) && Te(e(d) + 1);
        }
      } else return;
    }
    !e(w) && !le.ctrlKey && ae.length === 1 && p(g, h, !0), le.preventDefault();
  }
  const te = /* @__PURE__ */ new Set([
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
  function pe(le) {
    const ae = le.filter((Ae) => e(u)[Ae].k === "video").length;
    return di(le.length - ae, ae);
  }
  function ue() {
    return e(T).rows.find((ae) => ae.tiles?.some((Ae) => Ae.index !== void 0) && ae.top >= scrollY)?.tiles.find((ae) => ae.index !== void 0).index ?? 0;
  }
  function me(le) {
    const ae = e(I).get(le.g), Ae = ae.filter((ct) => e(o)[ct.s]), Ie = le.size < ae.length ? `${le.size} of ${ae.length} alike` : `${ae.length} alike`;
    return {
      several: ae.length > 1,
      says: ae.length > 1 ? Ie : "Like one you have",
      twin: ae.length > 1 && ae.some((ct) => ct.twin) ? "and like one you have" : "",
      keeping: Ae.length < ae.length ? `keeping ${Ae.length ? dt(Ae.length) : "none"}` : "",
      best: Ae.length === 1 && Ae[0] === Ol(ae),
      all: Ae.length === ae.length,
      none: !Ae.length
    };
  }
  var Je = Wp();
  Ct("keydown", yn, Be), Ct("pagehide", yn, Q);
  var tt = Ye(Je);
  To(tt, {
    wide: !0,
    get height() {
      return e(z);
    },
    set height(le) {
      p(z, le, !0);
    },
    children: (le, ae) => {
      var Ae = aa(), Ie = Ye(Ae);
      yt(Ie, 17, () => e(G), ([ct, bt]) => ct, (ct, bt) => {
        var qe = /* @__PURE__ */ q(() => ls(e(bt), 2));
        let Le = () => e(qe)[0], ut = () => e(qe)[1];
        var vt = aa(), xt = Ye(vt);
        {
          var gt = ($) => {
            var be = Rp();
            let je;
            var nt = f(be), pt = v(nt), mt = f(pt);
            N(
              (it) => {
                je = Ke(be, 1, "menu", null, je, { on: e(c) === Le() }), ve(be, "aria-pressed", e(c) === Le()), C(nt, `${Yo[Le()].label ?? ""} `), C(mt, it);
              },
              [() => dt(ut())]
            ), V("click", be, () => ne(Le())), _($, be);
          };
          U(xt, ($) => {
            (ut() || Le() === "all" || Le() === e(c)) && $(gt);
          });
        }
        _(ct, vt);
      }), _(le, Ae);
    },
    $$slots: { default: !0 }
  });
  var Fe = v(tt, 2);
  let Pe;
  var $e = f(Fe);
  let Ee;
  yt($e, 21, () => e(D), (le) => le.top, (le, ae) => {
    var Ae = aa(), Ie = Ye(Ae);
    {
      var ct = (qe) => {
        var Le = Cp();
        let ut;
        var vt = f(Le);
        yt(vt, 17, () => e(ae).panels, (gt) => gt.x, (gt, $) => {
          var be = Op();
          let je, nt;
          var pt = f(be);
          {
            var mt = (it) => {
              const Mt = /* @__PURE__ */ q(() => me(e($)));
              var Ce = zp(), ft = Ye(Ce), Ft = f(ft), Rt = f(Ft), kt = v(Ft, 2);
              {
                var Gt = (Se) => {
                  var Ze = hn();
                  N((De) => C(Ze, De), [
                    () => [e(Mt).twin, e(Mt).keeping].filter(Boolean).join(", ")
                  ]), _(Se, Ze);
                };
                U(kt, (Se) => {
                  e($).w > 480 && Se(Gt);
                });
              }
              var nn = v(ft, 2);
              {
                var ye = (Se) => {
                  var Ze = Pp(), De = Ye(Ze), Xe = v(De, 2), ot = v(Xe, 2);
                  N(() => {
                    De.disabled = e(Mt).best, Xe.disabled = e(Mt).all, ot.disabled = e(Mt).none;
                  }), V("click", De, () => ee(e($).g)), V("click", Xe, () => Y(e($).g, !0)), V("click", ot, () => Y(e($).g, !1)), _(Se, Ze);
                };
                U(nn, (Se) => {
                  e(Mt).several && Se(ye);
                });
              }
              N(() => C(Rt, e(Mt).says)), _(it, Ce);
            };
            U(pt, (it) => {
              e($).label && it(mt);
            });
          }
          N(() => {
            je = Ke(be, 1, "panel svelte-1bn1j5r", null, je, { first: e($).label, last: e($).last }), nt = Xt(be, "", nt, {
              left: `${e($).x ?? ""}px`,
              width: `${e($).w ?? ""}px`,
              height: `${e($).h ?? ""}px`
            });
          }), _(gt, be);
        });
        var xt = v(vt, 2);
        yt(xt, 17, () => e(ae).tiles, (gt) => gt.twin ? `twin ${gt.x}` : e(u)[gt.index].s, (gt, $) => {
          var be = aa(), je = Ye(be);
          {
            var nt = (mt) => {
              var it = Lp();
              let Mt;
              var Ce = f(it);
              N(() => {
                Mt = Xt(it, "", Mt, {
                  left: `${e($).x ?? ""}px`,
                  top: `${e($).y ?? ""}px`,
                  width: `${e($).w ?? ""}px`,
                  height: `${e($).h ?? ""}px`
                }), ve(Ce, "src", `/t/${e($).twin.s ?? ""}.webp?now`);
              }), _(mt, it);
            }, pt = (mt) => {
              const it = /* @__PURE__ */ q(() => e(u)[e($).index]);
              {
                let Mt = /* @__PURE__ */ q(() => e(E).has(e(it).s)), Ce = /* @__PURE__ */ q(() => e(g) && e(d) === e($).index);
                wp(mt, {
                  get shot() {
                    return e(it);
                  },
                  get box() {
                    return e($);
                  },
                  get kept() {
                    return e(o)[e(it).s];
                  },
                  get best() {
                    return e(Mt);
                  },
                  get focused() {
                    return e(Ce);
                  },
                  onopen: () => X(e($).index),
                  onflip: () => he([[e(it), !e(o)[e(it).s]]]),
                  onmenu: (ft) => {
                    ft.preventDefault(), p(d, e($).index, !0), p(m, { x: ft.clientX, y: ft.clientY, shot: e(it) });
                  }
                });
              }
            };
            U(je, (mt) => {
              e($).twin ? mt(nt) : mt(pt, -1);
            });
          }
          _(gt, be);
        }), N(() => ut = Xt(Le, "", ut, {
          top: `${e(ae).top ?? ""}px`,
          height: `${e(ae).height ?? ""}px`
        })), _(qe, Le);
      }, bt = (qe) => {
        var Le = Np();
        let ut;
        var vt = f(Le), xt = v(vt), gt = f(xt);
        N(
          ($, be) => {
            ut = Xt(Le, "", ut, { top: `${e(ae).top ?? ""}px` }), C(vt, `${$ ?? ""} `), C(gt, be);
          },
          [
            () => ci(e(ae).day),
            () => pe(e(ae).indices)
          ]
        ), _(qe, Le);
      };
      U(Ie, (qe) => {
        e(ae).tiles ? qe(ct) : qe(bt, -1);
      });
    }
    _(le, Ae);
  });
  var Ve = v($e, 2);
  {
    var et = (le) => {
      var ae = Ip(), Ae = f(ae);
      N(() => C(Ae, e(c) === "all" ? "There is nothing new here. The library already knows every one of these." : "Nothing here now.")), _(le, ae);
    };
    U(Ve, (le) => {
      e(l) && !e(u).length && le(et);
    });
  }
  var wt = v(Fe, 2);
  {
    var Ne = (le) => {
      var ae = jp(), Ae = f(ae);
      {
        var Ie = (mt) => {
          var it = Dp(), Mt = f(it);
          N(() => C(Mt, e(i) || a())), _(mt, it);
        };
        U(Ae, (mt) => {
          (e(i) || a()) && mt(Ie);
        });
      }
      var ct = v(Ae, 2), bt = f(ct);
      let qe;
      var Le = v(f(bt)), ut = f(Le), vt = v(Le, 4);
      let xt;
      var gt = f(vt), $ = v(bt, 2), be = v($, 2), je = v(be, 2), nt = v(je, 2), pt = f(nt);
      On(ct, (mt) => Ln?.(mt)), N(
        (mt, it, Mt) => {
          qe = Xt(bt, "", qe, mt), C(ut, it), xt = Ke(vt, 1, "svelte-1bn1j5r", null, xt, { some: e(j).discarding }), C(gt, Mt), je.disabled = !e(b).length, nt.disabled = !e(l), C(pt, e(L) ? `Add ${e(L)}` : "Finish");
        },
        [
          () => ({ "--digits": `${dt(e(s).length).length ?? ""}ch` }),
          () => dt(e(j).keeping),
          () => dt(e(j).discarding)
        ]
      ), V("click", $, () => p(x, "cancel")), V("click", be, () => p(x, "keys")), V("click", je, K), V("click", nt, () => p(x, "add")), _(le, ae);
    };
    U(wt, (le) => {
      (e(l) || e(i)) && le(Ne);
    });
  }
  var Qe = v(wt, 2);
  {
    var ge = (le) => {
      {
        let ae = /* @__PURE__ */ q(() => ke(e(m).shot));
        Hi(le, {
          get x() {
            return e(m).x;
          },
          get y() {
            return e(m).y;
          },
          get items() {
            return e(ae);
          },
          onclose: () => p(m, null)
        });
      }
    };
    U(Qe, (le) => {
      e(m) && le(ge);
    });
  }
  var xe = v(Qe, 2);
  {
    var Re = (le) => {
      const ae = /* @__PURE__ */ q(() => e(I).get(e(u)[e(d)].g));
      {
        let Ae = /* @__PURE__ */ q(() => e(E).has(e(u)[e(d)].s));
        Ap(le, {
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
            return e(ae);
          },
          ongo: (Ie) => Te(e(d) + Ie),
          onflip: () => he([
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
    U(xe, (le) => {
      e(w) && e(u)[e(d)] && le(Re);
    });
  }
  var He = v(xe, 2);
  {
    var rt = (le) => {
      {
        let ae = /* @__PURE__ */ q(() => e(L) ? `Add ${e(L)}?` : "Finish without adding any?"), Ae = /* @__PURE__ */ q(() => e(L) ? `Add ${e(L)}` : "Finish");
        Uo(le, {
          get title() {
            return e(ae);
          },
          get yes() {
            return e(Ae);
          },
          onno: () => p(x, ""),
          onyes: async () => {
            p(x, ""), await J, t.onadd();
          },
          children: (Ie, ct) => {
            var bt = Fp(), qe = f(bt);
            {
              var Le = (be) => {
                var je = Cc(), nt = f(je);
                N((pt) => C(nt, `${pt ?? ""} will be copied into the library.`), [() => ra(e(j).bytes)]), _(be, je);
              };
              U(qe, (be) => {
                e(L) && be(Le);
              });
            }
            var ut = v(qe, 2);
            {
              var vt = (be) => {
                var je = Cc(), nt = f(je);
                N((pt) => C(nt, `The ${pt ?? ""} discarded will be remembered as turned down.`), [() => dt(e(j).discarding)]), _(be, je);
              };
              U(ut, (be) => {
                e(j).discarding && be(vt);
              });
            }
            var xt = v(ut, 2), gt = v(f(xt)), $ = f(gt);
            N(
              (be) => {
                ve(gt, "title", t.batch.source), C($, be);
              },
              [() => _l(t.batch.source)]
            ), _(Ie, bt);
          },
          $$slots: { default: !0 }
        });
      }
    }, ht = (le) => {
      Uo(le, {
        title: "Cancel this import?",
        yes: "Cancel import",
        lasting: !0,
        onno: () => p(x, ""),
        get onyes() {
          return t.oncancel;
        },
        children: (ae, Ae) => {
          var Ie = Bp();
          _(ae, Ie);
        },
        $$slots: { default: !0 }
      });
    }, At = (le) => {
      Uo(le, {
        title: "Keys",
        yes: "Got it",
        no: "",
        onno: () => p(x, ""),
        onyes: () => p(x, ""),
        children: (ae, Ae) => {
          var Ie = Up(), ct = Ye(Ie);
          yt(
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
            ([bt, qe]) => bt,
            (bt, qe) => {
              var Le = /* @__PURE__ */ q(() => ls(qe, 2));
              let ut = () => e(Le)[0], vt = () => e(Le)[1];
              var xt = qp(), gt = Ye(xt);
              yt(gt, 20, () => ut().split(" "), (je) => je, (je, nt) => {
                var pt = Hp(), mt = f(pt);
                N(() => C(mt, nt)), _(je, pt);
              });
              var $ = v(gt, 2), be = f($);
              N(() => C(be, vt())), _(bt, xt);
            }
          ), _(ae, Ie);
        },
        $$slots: { default: !0 }
      });
    };
    U(He, (le) => {
      e(x) === "add" ? le(rt) : e(x) === "cancel" ? le(ht, 1) : e(x) === "keys" && le(At, 2);
    });
  }
  N(() => {
    Pe = Xt(Fe, "", Pe, { "padding-top": `${e(z) + 30}px` }), Ee = Xt($e, "", Ee, { height: `${e(T).height ?? ""}px` });
  }), hh("y", () => e(S), (le) => p(S, le, !0)), Md("innerHeight", (le) => p(A, le, !0)), V("pointermove", $e, we), jr($e, "clientWidth", (le) => p(y, le)), _(n, Je), jt();
}
Ht(["click", "pointermove"]);
var Kp = /* @__PURE__ */ M('<button class="drive svelte-n43wxv"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-n43wxv"><path d="M9 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V7zM10 7v3M13 7v3M16 7v3"></path></svg> <span class="name svelte-n43wxv"><strong class="svelte-n43wxv"> </strong> <span class="dim svelte-n43wxv"> </span></span> <span class="look svelte-n43wxv"> </span></button>'), Gp = /* @__PURE__ */ M('<div class="drive none svelte-n43wxv"> </div>'), Vp = /* @__PURE__ */ M('<p class="error svelte-n43wxv" role="alert"> </p>'), Xp = /* @__PURE__ */ M(
  `<p class="lead svelte-n43wxv">Choose a card or a folder. Anything the library already has is skipped, and nothing on the
    card is ever changed.</p> <!> <form><label for="folder" class="svelte-n43wxv">Or a folder on this computer</label> <div class="row svelte-n43wxv"><input id="folder" placeholder="Paste its path" spellcheck="false" autocomplete="off" class="svelte-n43wxv"/> <button class="menu" type="button"> </button> <button> </button></div></form> <!>`,
  1
);
function Jp(n, t) {
  Dt(t, !0);
  let a = re(t, "error", 3, ""), r = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(
    null
    // until the first answer
  ), o = /* @__PURE__ */ Z(!1), l = /* @__PURE__ */ Z(""), i = /* @__PURE__ */ Z(""), c = /* @__PURE__ */ Z(void 0);
  async function u() {
    p(s, (await za.drives().catch(() => ({ drives: [] }))).drives, !0);
  }
  kn(() => {
    u();
    const h = setInterval(u, 4e3);
    return () => clearInterval(h);
  });
  async function d() {
    p(o, !0), p(i, "");
    try {
      const h = (await za.pick()).path;
      h && (p(r, h, !0), await Dr(), e(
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
  Bi(n, {
    title: "Where are the new photos?",
    children: (h, w) => {
      var x = Xp(), b = v(Ye(x), 2);
      yt(
        b,
        17,
        () => e(s) ?? [],
        (L) => L.path,
        (L, G) => {
          var P = Kp(), F = v(f(P), 2), B = f(F), Q = f(B), ne = v(B, 2), J = f(ne), se = v(F, 2), he = f(se);
          N(
            (K, Y) => {
              P.disabled = !!e(l), ve(P, "title", e(G).path), C(Q, e(G).label || "Card"), C(J, `${K ?? ""} · ${Y ?? ""} on it`), C(he, e(l) === e(G).path ? "Starting…" : "Find new photos");
            },
            [
              () => _l(e(G).path, 40),
              () => ra(e(G).used)
            ]
          ), V("click", P, () => g(e(G).path)), _(L, P);
        },
        (L) => {
          var G = Gp(), P = f(G);
          N(() => C(P, e(s) ? "Put a card in and it will show up here." : "")), _(L, G);
        }
      );
      var m = v(b, 2), y = v(f(m), 2), S = f(y);
      hl(S, !0);
      var A = v(S, 2), z = f(A), I = v(A, 2);
      let E;
      var T = f(I);
      Gn(I, (L) => p(c, L), () => e(c));
      var D = v(m, 2);
      {
        var j = (L) => {
          var G = Vp(), P = f(G);
          N(() => C(P, e(i) || a())), _(L, G);
        };
        U(D, (L) => {
          (e(i) || a()) && L(j);
        });
      }
      N(
        (L, G) => {
          ve(S, "title", e(r)), A.disabled = e(o), C(z, e(o) ? "Choosing…" : "Choose…"), E = Ke(I, 1, "menu", null, E, L), I.disabled = G, C(T, e(l) && e(l) === e(r) ? "Starting…" : "Find new photos");
        },
        [
          () => ({ go: e(r).trim() }),
          () => !e(r).trim() || !!e(l)
        ]
      ), Ct("submit", m, (L) => {
        L.preventDefault(), g(e(r));
      }), vs(S, () => e(r), (L) => p(r, L)), V("click", A, d), _(h, x);
    },
    $$slots: { default: !0 }
  }), jt();
}
Ht(["click"]);
var Zp = /* @__PURE__ */ M('<div role="progressbar"><div class="fill svelte-1p70u5a"></div></div>'), Qp = /* @__PURE__ */ ta('<svg viewBox="0 0 16 16" class="svelte-1p70u5a"><path d="m3.5 8.5 3 3 6-7"></path></svg>'), $p = /* @__PURE__ */ M('<li><span class="mark svelte-1p70u5a" aria-hidden="true"><!></span> </li>'), e1 = /* @__PURE__ */ M('<div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div>'), t1 = /* @__PURE__ */ M('<dl class="svelte-1p70u5a"><div><dt class="svelte-1p70u5a"> </dt><dd class="svelte-1p70u5a"> </dd></div> <!></dl>'), n1 = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p class="dim svelte-1p70u5a">You can leave this page. It carries on while the library is open.</p> <button class="menu">Stop</button></footer>'), a1 = /* @__PURE__ */ M('<button class="menu">Cancel import</button>'), r1 = /* @__PURE__ */ M('<footer class="svelte-1p70u5a"><p role="alert"> </p> <!> <button class="menu go">Continue</button></footer>'), s1 = /* @__PURE__ */ M('<!> <p class="figures dim svelte-1p70u5a"><span> </span> <span> </span></p> <ol class="svelte-1p70u5a"></ol> <!> <!>', 1), o1 = /* @__PURE__ */ M('<p class="source dim svelte-1p70u5a"> </p> <!>', 1);
function l1(n, t) {
  Dt(t, !0);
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
  ], s = /* @__PURE__ */ q(() => t.running === "add" || t.batch?.phase === "adding"), o = /* @__PURE__ */ q(() => e(s) ? ["copying", "arranging", "checking"] : ["finding", "reading", "dates", "previews", "comparing"]), l = /* @__PURE__ */ q(() => e(o).includes(t.batch?.progress?.step) ? t.batch.progress : null), i = /* @__PURE__ */ q(() => e(l) ? e(o).indexOf(e(l).step) : 0), c = /* @__PURE__ */ q(() => e(l)?.step === "reading" || e(l)?.step === "copying"), u = (x) => e(c) ? ra(x) : dt(x), d = /* @__PURE__ */ q(() => e(l)?.total ? Math.min(e(l).done / e(l).total, 1) : null), g = /* @__PURE__ */ q(() => e(d) > 0.05 ? qg(e(l).left) : ""), h = /* @__PURE__ */ q(() => r.filter(([x]) => x === "new" || t.batch?.counts[x])), w = /* @__PURE__ */ q(() => t.error || "This was interrupted. Everything done so far is kept.");
  {
    let x = /* @__PURE__ */ q(() => t.running === "drop" ? "Cancelling the import…" : e(s) ? "Adding your photos" : "Looking for new photos");
    Bi(n, {
      get title() {
        return e(x);
      },
      children: (b, m) => {
        var y = o1(), S = Ye(y), A = f(S), z = v(S, 2);
        {
          var I = (E) => {
            var T = s1(), D = Ye(T);
            wo(D, () => e(i), (K) => {
              var Y = Zp();
              let ee;
              var X = f(Y);
              let ke;
              N(
                (Te) => {
                  ee = Ke(Y, 1, "track svelte-1p70u5a", null, ee, { unknown: t.running && !e(d) }), ve(Y, "aria-label", a[e(o)[e(i)]]), ve(Y, "aria-valuenow", Te), ke = Xt(X, "", ke, {
                    width: `${(e(d) || (t.running ? 0.3 : 0)) * 100}%`
                  });
                },
                [
                  () => e(d) === null ? void 0 : Math.round(e(d) * 100)
                ]
              ), _(K, Y);
            });
            var j = v(D, 2), L = f(j), G = f(L), P = v(L, 2), F = f(P), B = v(j, 2);
            yt(B, 22, () => e(o), (K) => K, (K, Y, ee) => {
              var X = $p();
              let ke;
              var Te = f(X), ce = f(Te);
              {
                var de = (Be) => {
                  var te = Qp();
                  _(Be, te);
                };
                U(ce, (Be) => {
                  e(ee) < e(i) && Be(de);
                });
              }
              var we = v(Te);
              N(() => {
                ve(X, "aria-current", e(ee) === e(i) ? "step" : void 0), ke = Ke(X, 1, "svelte-1p70u5a", null, ke, {
                  done: e(ee) < e(i),
                  now: e(ee) === e(i),
                  still: !t.running
                }), C(we, ` ${a[Y] ?? ""}`);
              }), _(K, X);
            });
            var Q = v(B, 2);
            {
              var ne = (K) => {
                var Y = t1(), ee = f(Y), X = f(ee), ke = f(X), Te = v(X), ce = f(Te), de = v(ee, 2);
                yt(de, 17, () => e(h), ([we, Be]) => we, (we, Be) => {
                  var te = /* @__PURE__ */ q(() => ls(e(Be), 2));
                  let pe = () => e(te)[0], ue = () => e(te)[1];
                  var me = e1(), Je = f(me), tt = f(Je), Fe = v(Je), Pe = f(Fe);
                  N(
                    ($e) => {
                      Ke(me, 1, pl(pe()), "svelte-1p70u5a"), C(tt, $e), C(Pe, ue());
                    },
                    [
                      () => t.batch?.files ? dt(t.batch.counts[pe()] ?? 0) : "–"
                    ]
                  ), _(we, me);
                }), N(
                  (we, Be) => {
                    C(ke, we), C(ce, `found${Be ?? ""}`);
                  },
                  [
                    () => t.batch?.files ? dt(t.batch.files) : "–",
                    () => t.batch?.files ? `, ${ra(t.batch.bytes)}` : ""
                  ]
                ), _(K, Y);
              };
              U(Q, (K) => {
                e(s) || K(ne);
              });
            }
            var J = v(Q, 2);
            {
              var se = (K) => {
                var Y = n1(), ee = v(f(Y), 2);
                V("click", ee, function(...X) {
                  t.onstop?.apply(this, X);
                }), _(K, Y);
              }, he = (K) => {
                var Y = r1(), ee = f(Y);
                let X;
                var ke = f(ee), Te = v(ee, 2);
                {
                  var ce = (we) => {
                    var Be = a1();
                    V("click", Be, function(...te) {
                      t.oncancel?.apply(this, te);
                    }), _(we, Be);
                  };
                  U(Te, (we) => {
                    e(s) || we(ce);
                  });
                }
                var de = v(Te, 2);
                N(
                  (we) => {
                    X = Ke(ee, 1, "svelte-1p70u5a", null, X, we), C(ke, e(w));
                  },
                  [
                    () => ({ error: !/^(Stopped|This was)/.test(e(w)) })
                  ]
                ), V("click", de, function(...we) {
                  t.oncontinue?.apply(this, we);
                }), _(K, Y);
              };
              U(J, (K) => {
                t.running ? K(se) : K(he, -1);
              });
            }
            N(
              (K) => {
                C(G, `${K ?? ""} `), C(F, t.running ? e(g) : "");
              },
              [
                () => e(l)?.total ? `${u(e(l).done)} of ${u(e(l).total)}` : ""
              ]
            ), _(E, T);
          };
          U(z, (E) => {
            t.running !== "drop" && E(I);
          });
        }
        N(
          (E) => {
            ve(S, "title", t.batch?.source), C(A, `${E ?? ""} `);
          },
          [
            () => t.batch ? _l(t.batch.source, 72) : ""
          ]
        ), _(b, y);
      },
      $$slots: { default: !0 }
    });
  }
  jt();
}
Ht(["click"]);
var i1 = /* @__PURE__ */ M('<p class="quiet svelte-1aecffl"> </p>'), c1 = /* @__PURE__ */ M("<p>The library needs updating before photos can be added. Close it, then run</p> <p><code>python -m photolib.migrate</code></p>", 1), u1 = /* @__PURE__ */ M('<!> <main class="svelte-1aecffl"><!></main>', 1);
function d1(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ Z(null), r = /* @__PURE__ */ Z("");
  const s = "photos.import.seen";
  let o = /* @__PURE__ */ Z(qt(localStorage.getItem(s)));
  const l = /* @__PURE__ */ q(() => e(a)?.batch ?? null), i = /* @__PURE__ */ q(() => !e(l) || e(l).phase === "done" && e(o) === e(l).created_at ? "start" : e(l).phase);
  async function c() {
    try {
      p(a, await za.status(), !0), p(r, "");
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
  Tt(() => {
    const b = { scan: "Looking for photos", add: "Adding photos" }[e(a)?.running], m = { review: "Ready to review", done: "Photos added" }[e(i)];
    document.title = b ? `${b}…` : m ?? "Add photos";
  }), kn(() => {
    let b = 0;
    const m = async () => {
      (e(a) === null || e(a).running || !e(r)) && await c(), b = setTimeout(m, e(a)?.running ? 600 : 5e3);
    };
    return m(), () => clearTimeout(b);
  });
  function d() {
    p(o, e(l).created_at, !0), localStorage.setItem(s, e(o));
  }
  var g = aa(), h = Ye(g);
  {
    var w = (b) => {
      {
        let m = /* @__PURE__ */ q(() => e(a).error || e(r));
        Yp(b, {
          get batch() {
            return e(l);
          },
          onadd: () => u(za.add),
          oncancel: () => u(za.drop),
          get error() {
            return e(m);
          }
        });
      }
    }, x = (b) => {
      var m = u1(), y = Ye(m);
      To(y, {});
      var S = v(y, 2), A = f(S);
      {
        var z = (j) => {
          var L = i1(), G = f(L);
          N(() => C(G, e(r) || "Loading…")), _(j, L);
        }, I = (j) => {
          var L = c1();
          _(j, L);
        }, E = (j) => {
          {
            let L = /* @__PURE__ */ q(() => e(r) || e(a).error);
            Jp(j, {
              onscan: (G) => u(() => za.scan(G)),
              get error() {
                return e(L);
              }
            });
          }
        }, T = (j) => {
          tp(j, {
            get batch() {
              return e(l);
            },
            onread: d
          });
        }, D = (j) => {
          {
            let L = /* @__PURE__ */ q(() => e(i) === "start" ? null : e(l)), G = /* @__PURE__ */ q(() => e(r) || e(a).error);
            l1(j, {
              get batch() {
                return e(L);
              },
              get running() {
                return e(a).running;
              },
              get error() {
                return e(G);
              },
              onstop: () => u(za.stop),
              oncontinue: () => u(() => e(i) === "adding" ? za.add() : za.scan()),
              oncancel: () => u(za.drop)
            });
          }
        };
        U(A, (j) => {
          e(a) === null ? j(z) : e(a).ready ? e(i) === "start" && e(a).running !== "scan" ? j(E, 2) : e(i) === "done" && !e(a).running ? j(T, 3) : j(D, -1) : j(I, 1);
        });
      }
      _(b, m);
    };
    U(h, (b) => {
      e(i) === "review" && !e(a).running ? b(w) : b(x, -1);
    });
  }
  _(n, g), jt();
}
class f1 {
  #e;
  #n;
  /**
   *
   * @param {() => T} fn
   * @param {(update: () => void) => void} onsubscribe
   */
  constructor(t, a) {
    this.#e = t, this.#n = Vu(a);
  }
  get current() {
    return this.#n(), this.#e();
  }
}
const v1 = /\(.+\)/, h1 = /* @__PURE__ */ new Set(["all", "print", "screen", "and", "or", "not", "only"]);
class g1 extends f1 {
  /**
   * @param {string} query A media query string
   * @param {boolean} [fallback] Fallback value for the server
   */
  constructor(t, a) {
    let r = v1.test(t) || // we need to use `some` here because technically this `window.matchMedia('random,screen')` still returns true
    t.split(/[\s,]+/).some((o) => h1.has(o.trim())) ? t : `(${t})`;
    const s = window.matchMedia(r);
    super(
      () => s.matches,
      (o) => Hv(s, "change", o)
    );
  }
}
const Ws = "G:\\photos", Nc = [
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
      value: t ? `${Ws}\\${t}\\${n.key}` : `${Ws}\\${n.key}`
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
function Bd(n) {
  const t = Math.max(n.lastIndexOf("\\"), n.lastIndexOf("/"));
  if (t <= 0) return "";
  const a = n.slice(0, t), r = Ws.toLowerCase();
  return a.toLowerCase().startsWith(r + "\\") ? a : "";
}
function Ui(n, t) {
  const a = t.toLowerCase();
  return n.some((r) => a === r || a.startsWith(r + "\\"));
}
function p1(n) {
  return n ? n.op === "is null" ? `${n.column} is null` : `${n.column} ${n.op} ${JSON.stringify(n.value)}` : "everything still kept";
}
const Ic = { width: "wide", height: "tall", long_edge: "on the long side" };
function rl(n) {
  const { column: t, op: a, value: r } = n;
  if (t in Ic)
    return a === "is null" ? "Files with no known size" : `Images ${a === "<=" ? `${r} px or less` : a === ">" ? `over ${r} px` : `${r} px`} ${Ic[t]}`;
  if (a === "is null") return "Files of unknown kind";
  const s = Array.isArray(r) ? r.join(", ") : r;
  return t === "dir_segment" ? `Every folder named “${r}”` : t === "dir_under" ? `Everything in ${r}` : t === "ext" ? r === "" ? "Files with no extension" : `All ${s} files` : t === "root" ? `Everything in the top folder ${s}` : t === "kind" ? `Files of kind ${s}` : t === "dims" ? `Images exactly ${r}` : Number(r) ? "Files with camera info" : "Files without camera info";
}
function m1(n, t) {
  return typeof n == "string" && typeof t == "string" ? n.toLowerCase() === t.toLowerCase() : n === t;
}
function Hd(n, t) {
  if (!t) return null;
  const a = n.find(
    (r) => r.term && r.term.column === t.column && r.term.op === t.op && m1(r.term.value, t.value)
  );
  return a ? a.decision : null;
}
const Co = (n, t = Qt, a = Qt, r = Qt, s = Qt) => {
  var o = w1(), l = f(o), i = f(l), c = v(l, 2), u = f(c), d = f(u), g = v(u, 2), h = f(g);
  N(
    (w, x) => {
      Ke(l, 1, pl(t()), "svelte-1vgp6n7"), C(i, a()), C(d, w), C(h, x);
    },
    [
      () => r() === void 0 ? "…" : dt(r()),
      () => r() === void 0 ? "" : ra(s())
    ]
  ), _(n, o);
};
var w1 = /* @__PURE__ */ M('<div class="figure svelte-1vgp6n7"><dt> </dt> <dd class="svelte-1vgp6n7"><strong class="svelte-1vgp6n7"> </strong> <span class="svelte-1vgp6n7"> </span></dd></div>'), _1 = /* @__PURE__ */ M('<div class="counts svelte-1vgp6n7"><section><h3 class="svelte-1vgp6n7">All files</h3> <dl class="svelte-1vgp6n7"><!> <!></dl></section> <section class="svelte-1vgp6n7"><h3 class="svelte-1vgp6n7">Counting duplicates once</h3> <div class="once svelte-1vgp6n7"><dl><!> <!></dl> <button class="svelte-1vgp6n7"> </button></div> <p><!></p></section></div>');
function b1(n, t) {
  Dt(t, !0);
  let a = re(t, "counts", 3, null), r = re(t, "files", 3, null), s = re(t, "filesAt", 3, null), o = re(t, "stale", 3, !1), l = re(t, "busy", 3, !1);
  const i = /* @__PURE__ */ q(() => r() === "loading");
  var c = _1(), u = f(c);
  let d;
  var g = v(f(u), 2), h = f(g);
  Co(h, () => "keep", () => "Kept", () => a()?.kept_paths, () => a()?.kept_bytes);
  var w = v(h, 2);
  Co(w, () => "drop", () => "Excluded", () => a()?.excluded_paths, () => a()?.excluded_bytes);
  var x = v(u, 2), b = v(f(x), 2), m = f(b);
  let y;
  var S = f(m);
  Co(S, () => "keep", () => "Kept", () => r()?.kept_files, () => r()?.kept_bytes);
  var A = v(S, 2);
  Co(A, () => "drop", () => "Excluded", () => r()?.excluded_files, () => r()?.excluded_bytes);
  var z = v(m, 2), I = f(z), E = v(b, 2);
  let T;
  var D = f(E);
  {
    var j = (F) => {
      var B = hn("This can take half a minute.");
      _(F, B);
    }, L = (F) => {
      var B = hn("Rules changed since this count. Recounting can take half a minute.");
      _(F, B);
    }, G = (F) => {
      var B = hn();
      N(() => C(B, `Saved rules only, counted at ${s() ?? ""}.`)), _(F, B);
    }, P = (F) => {
      var B = hn("Not counted yet.");
      _(F, B);
    };
    U(D, (F) => {
      e(i) ? F(j) : o() ? F(L, 1) : r() ? F(G, 2) : F(P, -1);
    });
  }
  N(() => {
    d = Ke(u, 1, "svelte-1vgp6n7", null, d, { busy: l() }), y = Ke(m, 1, "svelte-1vgp6n7", null, y, { outdated: o() || e(i) }), z.disabled = e(i), C(I, e(i) ? "Counting…" : "Recount"), T = Ke(E, 1, "svelte-1vgp6n7", null, T, { stale: o() });
  }), V("click", z, function(...F) {
    t.onfiles?.apply(this, F);
  }), _(n, c), jt();
}
Ht(["click"]);
function qd(n, t) {
  const a = ({ options: r }) => r.length > 1 || r.length === 1 && r[0].count < n.total;
  return (n?.dimensions ?? []).filter(
    (r) => a(r) || t[r.name]?.length
  );
}
function y1(n, t, a) {
  const r = t[n.name] ?? [];
  return n.one && !r.length ? a === n.options[0]?.value : r.includes(a);
}
function k1(n, t, a) {
  if (n.one) return a === n.options[0].value ? [] : [a];
  const r = t[n.name] ?? [];
  return r.includes(a) ? r.filter((s) => s !== a) : [...r, a];
}
function Ud(n, t) {
  return n.flatMap(
    (a) => (t[a.name] ?? []).map((r) => ({
      dimension: a.name,
      value: r,
      title: a.title,
      label: a.options.find((s) => s.value === r)?.label ?? String(r)
    }))
  );
}
let Dc = "";
var x1 = /* @__PURE__ */ M('<span class="badge"> </span>'), S1 = /* @__PURE__ */ M('<button role="tab" data-item=""><span class="name"> </span> <!></button>'), M1 = /* @__PURE__ */ M('<button class="link">Name people</button>'), E1 = /* @__PURE__ */ M('<button class="link">Share</button>'), T1 = /* @__PURE__ */ M('<button class="link">Clear</button>'), A1 = /* @__PURE__ */ M('<input type="search" data-item="" placeholder="Search" autocomplete="off" spellcheck="false" class="svelte-19tg5h7"/>'), R1 = /* @__PURE__ */ M('<span class="n"> </span>'), P1 = /* @__PURE__ */ M('<button data-item=""><span aria-hidden="true"></span> <span class="name"> </span> <!></button>'), z1 = /* @__PURE__ */ M('<p class="quiet svelte-19tg5h7"> </p>'), O1 = /* @__PURE__ */ M('<div class="values svelte-19tg5h7" data-col="" role="tabpanel"><header class="svelte-19tg5h7"><h2 class="svelte-19tg5h7"> </h2> <!> <!></header> <!> <div class="list svelte-19tg5h7"></div></div>'), L1 = /* @__PURE__ */ M('<div class="panel svelte-19tg5h7"><div class="kinds svelte-19tg5h7" data-col="" role="tablist" aria-label="Filter by"></div> <!></div>');
function Wd(n, t) {
  Dt(t, !0);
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
  }, i = (z) => {
    const [I, E] = [
      l[a()[z - 1]?.name],
      l[a()[z].name]
    ];
    return I !== void 0 && E !== void 0 && I !== E;
  };
  let c = /* @__PURE__ */ Z(qt(Dc)), u = /* @__PURE__ */ Z("");
  const d = (z) => r()[z] ?? [], g = /* @__PURE__ */ q(() => a().find((z) => z.name === e(c)) ?? a().find((z) => d(z.name).length > 0) ?? a().find(({ one: z, options: I }) => !z && I.length > 3) ?? // a list worth a look
  a()[0]), h = /* @__PURE__ */ q(() => e(u).trim().toLowerCase().split(/\s+/)), w = /* @__PURE__ */ q(() => (e(g)?.options ?? []).filter((z) => e(h).every((I) => z.label.toLowerCase().includes(I))));
  function x(z) {
    p(c, Dc = z, !0), p(u, "");
  }
  function b(z) {
    z.key !== "Escape" || !e(u) || (z.preventDefault(), z.stopPropagation(), p(u, ""));
  }
  var m = L1(), y = f(m);
  yt(y, 23, a, (z) => z.name, (z, I, E, T) => {
    const D = /* @__PURE__ */ q(() => d(e(I).name).length);
    var j = S1();
    let L;
    var G = f(j), P = f(G), F = v(G, 2);
    {
      var B = (Q) => {
        var ne = x1(), J = f(ne);
        N(() => C(J, e(D))), _(Q, ne);
      };
      U(F, (Q) => {
        e(D) && Q(B);
      });
    }
    N(
      (Q) => {
        L = Ke(j, 1, "item kind svelte-19tg5h7", null, L, Q), ve(j, "aria-selected", e(I) === e(g)), ve(j, "data-current", e(I) === e(g)), C(P, e(I).title);
      },
      [
        () => ({
          here: e(I) === e(g),
          starts: i(e(E))
        })
      ]
    ), V("click", j, () => x(e(I).name)), _(z, j);
  });
  var S = v(y, 2);
  {
    var A = (z) => {
      var I = O1(), E = f(I), T = f(E), D = f(T), j = v(T, 2);
      {
        var L = (se) => {
          var he = M1();
          V("click", he, () => location.assign("/people")), _(se, he);
        }, G = (se) => {
          var he = E1();
          V("click", he, () => location.assign("/accounts")), _(se, he);
        };
        U(j, (se) => {
          e(g).name === "person" && !_n ? se(L) : e(g).name === "person" && ss && se(G, 1);
        });
      }
      var P = v(j, 2);
      {
        var F = (se) => {
          var he = T1();
          V("click", he, () => s()(e(g).name, [])), _(se, he);
        }, B = /* @__PURE__ */ q(() => d(e(g).name).length);
        U(P, (se) => {
          e(B) && se(F);
        });
      }
      var Q = v(E, 2);
      {
        var ne = (se) => {
          var he = A1();
          N(() => ve(he, "aria-label", `Search ${e(g).title ?? ""}`)), V("keydown", he, b), vs(he, () => e(u), (K) => p(u, K)), _(se, he);
        };
        U(Q, (se) => {
          e(g).options.length > o && se(ne);
        });
      }
      var J = v(Q, 2);
      yt(
        J,
        21,
        () => e(w),
        (se) => se.value,
        (se, he) => {
          const K = /* @__PURE__ */ q(() => y1(e(g), r(), e(he).value));
          var Y = P1();
          let ee;
          var X = f(Y), ke = v(X, 2), Te = f(ke), ce = v(ke, 2);
          {
            var de = (we) => {
              var Be = R1(), te = f(Be);
              N((pe) => C(te, pe), [() => dt(e(he).count)]), _(we, Be);
            };
            U(ce, (we) => {
              e(he).count !== null && we(de);
            });
          }
          N(() => {
            ee = Ke(Y, 1, "item", null, ee, { on: e(K) }), ve(Y, "role", e(g).one ? "radio" : "checkbox"), ve(Y, "aria-checked", e(K)), ve(Y, "title", e(he).label), Ke(X, 1, pl(e(g).one ? "tickmark" : "box")), C(Te, e(he).label);
          }), V("click", Y, () => s()(e(g).name, k1(e(g), r(), e(he).value))), _(se, Y);
        },
        (se) => {
          var he = z1(), K = f(he);
          N((Y) => C(K, Y), [
            () => e(u) ? `Nothing matches “${e(u).trim()}”` : "Nothing here"
          ]), _(se, he);
        }
      ), N(() => {
        ve(I, "aria-label", e(g).title), C(D, e(g).title), ve(J, "role", e(g).one ? "radiogroup" : null), ve(J, "aria-label", e(g).one ? e(g).title : null);
      }), _(z, I);
    };
    U(S, (z) => {
      e(g) && z(A);
    });
  }
  _(n, m), jt();
}
Ht(["click", "keydown"]);
const Yd = "photolib.mix";
function C1(n, t) {
  return n[t.name] ?? t.start;
}
function N1(n, t, a) {
  const { [t.name]: r, ...s } = n;
  return a === t.start ? s : { ...s, [t.name]: a };
}
function Kd(n) {
  return Object.keys(n).length > 0;
}
function jc(n, t) {
  const a = new Set(t.flatMap((r) => r.sliders.map((s) => s.name)));
  return Object.fromEntries(Object.entries(n).filter(([r]) => a.has(r)));
}
function Fc(n) {
  const t = Object.keys(n).sort().map((a) => `${a}:${n[a]}`);
  return t.length ? t.join(",") : void 0;
}
function I1(n, t = Math.random) {
  const a = n.filter((s) => s.style), r = {};
  for (const s of n)
    s.name === "insta" && (r.insta = 0), s.name === "quality" && (r.quality = 100);
  for (let s = t() < 0.5 ? 2 : 3; s > 0 && a.length; s--) {
    const [o] = a.splice(Math.floor(t() * a.length), 1);
    r[o.name] = 40 + 5 * Math.floor(t() * 13);
  }
  return r;
}
function D1() {
  try {
    const n = JSON.parse(localStorage.getItem(Yd) ?? "{}"), t = Object.entries(n ?? {}).filter(([, a]) => Number.isInteger(a));
    return Object.fromEntries(t);
  } catch {
    return {};
  }
}
function j1(n) {
  try {
    localStorage.setItem(Yd, JSON.stringify(n));
  } catch {
  }
  return n;
}
var F1 = /* @__PURE__ */ M('<button class="link">Reset</button>'), B1 = /* @__PURE__ */ M('<label><span class="name"> </span> <span class="track svelte-1t49skv"><input type="range" data-item="" min="-100" max="100" step="5" class="svelte-1t49skv"/></span></label>'), H1 = /* @__PURE__ */ M('<section class="svelte-1t49skv"><h3 class="legend"> </h3> <!></section>'), q1 = /* @__PURE__ */ M('<div class="mix svelte-1t49skv"><header class="svelte-1t49skv"><h2 class="svelte-1t49skv">Style</h2> <button class="link">Surprise me</button> <!></header> <div class="scroll svelte-1t49skv" data-col=""></div></div>');
function Gd(n, t) {
  Dt(t, !0);
  let a = re(t, "groups", 19, () => []), r = re(t, "mix", 19, () => ({})), s = re(t, "onmix", 3, () => {
  }), o = /* @__PURE__ */ Z(qt({ ...r() }));
  const l = Od((y) => s()(y), 220);
  mh(() => l.now(ac(e(o))));
  const i = /* @__PURE__ */ q(() => a().flatMap((y) => y.sliders));
  function c(y, S) {
    p(o, N1(e(o), y, S), !0), l(ac(e(o)));
  }
  function u(y) {
    p(o, y, !0), l.now(y);
  }
  var d = q1(), g = f(d), h = v(f(g), 2), w = v(h, 2);
  {
    var x = (y) => {
      var S = F1();
      V("click", S, () => u({})), _(y, S);
    }, b = /* @__PURE__ */ q(() => Kd(e(o)));
    U(w, (y) => {
      e(b) && y(x);
    });
  }
  var m = v(g, 2);
  yt(m, 21, a, (y) => y.title, (y, S) => {
    var A = H1(), z = f(A), I = f(z), E = v(z, 2);
    yt(E, 17, () => e(S).sliders, (T) => T.name, (T, D) => {
      const j = /* @__PURE__ */ q(() => C1(e(o), e(D)));
      var L = B1();
      let G;
      var P = f(L), F = f(P), B = v(P, 2);
      let Q;
      var ne = f(B);
      N(
        (J) => {
          ve(L, "title", e(D).about), G = Ke(L, 1, "svelte-1t49skv", null, G, { moved: e(D).name in e(o) }), C(F, e(D).label), Q = Xt(B, "", Q, { "--at": (e(j) + 100) / 200 }), pr(ne, e(j)), ve(ne, "aria-label", e(D).label), ve(ne, "aria-valuetext", J);
        },
        [
          () => e(j) === 0 ? "Not counted" : `${Math.abs(e(j))}% ${e(j) < 0 ? "less" : "more"}`
        ]
      ), V("input", ne, (J) => c(e(D), J.currentTarget.valueAsNumber)), V("dblclick", ne, () => c(e(D), e(D).start)), _(T, L);
    }), N(() => C(I, e(S).title)), _(y, A);
  }), V("click", h, () => u(I1(e(i)))), _(n, d), jt();
}
Ht(["click", "input", "dblclick"]);
var U1 = /* @__PURE__ */ M('<div class="glass popover svelte-1dxhopk" role="dialog" tabindex="-1"><!></div>');
function ao(n, t) {
  Dt(t, !0);
  let a = re(t, "left", 3, 0), r = /* @__PURE__ */ Z(null);
  kn(() => {
    const i = e(r).querySelector('[data-item][data-current="true"]') ?? e(r).querySelector("[data-item]");
    i?.focus({ preventScroll: !0 }), i?.scrollIntoView({ block: "nearest" });
  });
  var s = U1();
  let o;
  var l = f(s);
  Eo(l, () => t.children), Gn(s, (i) => p(r, i), () => e(r)), On(s, (i) => Ln?.(i)), N(() => {
    ve(s, "aria-label", t.label), o = Xt(s, "", o, { left: `${a() ?? ""}px`, width: `${t.width ?? ""}px` });
  }), V("keydown", s, function(...i) {
    bl?.apply(this, i);
  }), ka(1, s, () => al, () => ({ duration: 180 })), ka(2, s, () => al, () => ({ duration: 110 })), _(n, s), jt();
}
Ht(["keydown"]);
var W1 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Y1 = /* @__PURE__ */ M('<section class="svelte-qfl0n1"><h2 class="legend">Stack together</h2> <div class="segments" role="radiogroup" aria-label="Stack together" data-row=""></div> <p class="hint svelte-qfl0n1"> </p></section>'), K1 = /* @__PURE__ */ M('<p class="quiet svelte-qfl0n1">Nothing here is similar enough to stack.</p>'), G1 = /* @__PURE__ */ M("<!> <!>", 1), V1 = /* @__PURE__ */ M('<section class="warn svelte-qfl0n1"><p class="svelte-qfl0n1"> </p> <div class="answers svelte-qfl0n1"><button class="answer svelte-qfl0n1" data-item="">Keep it</button> <button class="answer go svelte-qfl0n1" data-item="">Continue</button></div></section>'), X1 = /* @__PURE__ */ M('<div class="body svelte-qfl0n1" data-col=""><button class="item switchrow svelte-qfl0n1" role="switch" data-item=""><span class="name">Stack similar photos</span> <span aria-hidden="true"></span></button> <!> <!></div>');
function Vd(n, t) {
  Dt(t, !0);
  let a = re(t, "offered", 3, null), r = re(t, "selected", 19, () => ({ stacks: 0, photos: 0 })), s = re(t, "none", 3, !1), o = re(t, "onstack", 3, () => {
  });
  const l = /* @__PURE__ */ q(() => a()?.levels ?? []), i = /* @__PURE__ */ q(() => t.stacking.level ?? a()?.default);
  let c = /* @__PURE__ */ Z(null);
  function u(A) {
    const z = { ...t.stacking, ...A };
    r().photos > 0 ? p(c, z, !0) : o()(z);
  }
  function d(A) {
    A !== e(i) && u({ level: A === a().default ? null : A });
  }
  var g = X1(), h = f(g), w = v(f(h), 2);
  let x;
  var b = v(h, 2);
  {
    var m = (A) => {
      var z = G1(), I = Ye(z);
      {
        var E = (j) => {
          var L = Y1(), G = v(f(L), 2);
          yt(G, 21, () => e(l), (B) => B.value, (B, Q) => {
            var ne = W1();
            let J;
            var se = f(ne);
            N(() => {
              J = Ke(ne, 1, "segment", null, J, { on: e(Q).value === e(i) }), ve(ne, "aria-checked", e(Q).value === e(i)), C(se, e(Q).label);
            }), V("click", ne, () => d(e(Q).value)), _(B, ne);
          });
          var P = v(G, 2), F = f(P);
          N((B) => C(F, B), [
            () => e(l).find((B) => B.value === e(i))?.hint ?? ""
          ]), _(j, L);
        };
        U(I, (j) => {
          e(l).length && j(E);
        });
      }
      var T = v(I, 2);
      {
        var D = (j) => {
          var L = K1();
          _(j, L);
        };
        U(T, (j) => {
          s() && j(D);
        });
      }
      _(A, z);
    };
    U(b, (A) => {
      t.stacking.on && A(m);
    });
  }
  var y = v(b, 2);
  {
    var S = (A) => {
      var z = V1(), I = f(z), E = f(I), T = v(I, 2), D = f(T), j = v(D, 2);
      N(
        (L) => C(E, `This clears your selection of ${L ?? ""}
        ${r().photos === 1 ? "photo" : "photos"}.`),
        [() => dt(r().photos)]
      ), V("click", D, () => p(c, null)), V("click", j, () => {
        const L = e(c);
        p(c, null), o()(L);
      }), _(A, z);
    };
    U(y, (A) => {
      e(c) && A(S);
    });
  }
  N(() => {
    ve(h, "aria-checked", t.stacking.on), x = Ke(w, 1, "switch", null, x, { on: t.stacking.on });
  }), V("click", h, () => u({ on: !t.stacking.on })), _(n, g), jt();
}
Ht(["click"]);
var J1 = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-ii3ogz"/>'), Z1 = /* @__PURE__ */ M('<button class="item svelte-ii3ogz" data-item=""><!> <span class="name"> </span> <span class="n"> </span></button>'), Q1 = /* @__PURE__ */ M('<div class="who svelte-ii3ogz" data-col=""><h2 class="legend svelte-ii3ogz">Who is not in these?</h2> <!></div>');
function Xd(n, t) {
  Dt(t, !0);
  let a = re(t, "disabled", 3, !1);
  var r = Q1(), s = v(f(r), 2);
  yt(s, 17, () => t.people, (o) => o.id, (o, l) => {
    var i = Z1(), c = f(i);
    {
      var u = (x) => {
        var b = J1();
        N(() => ve(b, "src", `/f/${e(l).face ?? ""}`)), _(x, b);
      };
      U(c, (x) => {
        e(l).face && x(u);
      });
    }
    var d = v(c, 2), g = f(d), h = v(d, 2), w = f(h);
    N(
      (x) => {
        i.disabled = a(), C(g, `Not ${e(l).name ?? ""}`), C(w, `${x ?? ""} ${e(l).photos === 1 ? "photo" : "photos"}`);
      },
      [() => dt(e(l).photos)]
    ), V("click", i, () => t.onnot(e(l))), _(o, i);
  }), _(n, r), jt();
}
Ht(["click"]);
var $1 = /* @__PURE__ */ M('<div class="glass popover svelte-6fpzqu" role="dialog" aria-label="Who is not in these photos" tabindex="-1"><!></div>');
function em(n, t) {
  Dt(t, !0);
  let a = re(t, "disabled", 3, !1);
  const r = 272;
  let s = /* @__PURE__ */ Z(null);
  const o = /* @__PURE__ */ q(() => Math.max(8, Math.min(t.x - r / 2, document.documentElement.clientWidth - r - 8)));
  kn(() => e(s).querySelector("[data-item]")?.focus({ preventScroll: !0 }));
  var l = $1();
  let i;
  var c = f(l);
  Xd(c, {
    get people() {
      return t.people;
    },
    get disabled() {
      return a();
    },
    get onnot() {
      return t.onnot;
    }
  }), Gn(l, (u) => p(s, u), () => e(s)), On(l, (u) => Ln?.(u)), N(() => i = Xt(l, "", i, { left: `${e(o) ?? ""}px`, width: "272px" })), V("keydown", l, function(...u) {
    bl?.apply(this, u);
  }), ka(1, l, () => Us, () => ({ duration: 160 })), ka(2, l, () => Us, () => ({ duration: 100 })), _(n, l), jt();
}
Ht(["keydown"]);
const Nn = 4, Xs = 220, Jd = 380, sl = {
  deck: { steps: [5, 4, 3, 2, 1], lean: 0.3 }
}, Bc = 384, tm = 0.9;
function nm(n, t, a, r) {
  return n.w && n.h && Math.max(n.w, n.h) <= Bc ? !1 : Math.max(t, a) * r >= Bc * tm;
}
const am = 3;
function Zd(n, t) {
  const a = (t.m?.length ?? 1) - 1;
  return (sl[n]?.steps.slice(0, Math.max(0, a)) ?? []).reduce((s, o) => s + o, 0);
}
function yl(n) {
  return !n.w || !n.h || n.w <= 0 || n.h <= 0 ? 1 : Math.min(Math.max(n.w / n.h, 0.2), 5);
}
const Wi = 28, vi = 34, rm = 24, ol = 28, Qd = 14, Hc = 6, sm = 2, om = 0.375, lm = 0.95, im = 2e-3, cm = 0.01, um = 0.12, dm = 960, fm = 0.02, vm = 800, hm = 640, gm = 1.5, pm = 3, mm = [1, 0.9, 0.8, 0.7], $d = 76, qc = 48, Yn = (n) => n.t ?? 0;
function hi(n, t, a) {
  return t === 0 || Yn(n[t]) !== Yn(n[t - 1]) ? !0 : Br(n, t, a) !== Br(n, t - 1, a);
}
const Yi = 8;
function Br(n, t, a) {
  let r = n[t].d ?? "";
  for (let s = t + 1; a && s <= t + Yi && s < n.length && Yn(n[s]) === Yn(n[t]); s++) {
    const o = n[s].d ?? "";
    (a === "newest" ? o > r : o < r) && (r = o);
  }
  return r || null;
}
const Uc = 2 ** 20;
function wm(n, t, a, r, s, o) {
  const l = new Float64Array(n.length - t + 1), i = new Float64Array(l.length), c = new Int32Array(l.length), u = t > 0 && t < n.length && Yn(n[t]) !== Yn(n[t - 1]);
  let d = s && t > 0 && !u ? Br(n, t - 1, s) : void 0;
  for (let h = t; h < n.length; h++) {
    const w = Math.round(yl(n[h]) * Uc) / Uc, x = s ? Br(n, h, s) : d;
    l[h - t + 1] = l[h - t] + w, i[h - t + 1] = i[h - t] + w * Zd(r, n[h]), c[h - t + 1] = c[h - t] + (x === d ? 0 : 1), d = x;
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
      const x = g(h + 1, w), b = o ? (ol + Nn) * g(h, w) + Qd * x : (Wi - Nn) * x;
      return (a - Nn * (w - h - 1) - b + i[w - t] - i[h - t]) / (l[w - t] - l[h - t]);
    }
  };
}
function _m(n, t, a, r, s, { fill: o, starts: l, started: i }) {
  const c = t - n, u = new Uint8Array(c);
  for (let b = n, m; b < t; b = m) {
    for (m = b + 1; m < t && !l(m); ) m++;
    (s || !l(b) || o(b, m) < a * lm) && u.fill(1, b - n, m - n);
  }
  const d = (b) => b === n || b === t || l(b) || u[b - n] === 1, g = new Float64Array(c + 1).fill(1 / 0), h = new Int32Array(c + 1), w = new Uint8Array(c + 1);
  g[0] = 0;
  for (let b = n + 1; b <= t; b++) {
    if (!d(b)) continue;
    const m = b === t ? r : l(b), y = u[b - 1 - n];
    for (let S = b - 1; S >= n && !(u[S - n] !== y || y && !s && i(S + 1, b)); S--) {
      if (!d(S)) continue;
      const A = o(S, b);
      let z = Math.log(A / a) ** 2;
      if (A < a && z >= g[b - n]) break;
      let I = 0;
      if (A > a) {
        const T = im + (m ? cm : um) * (1 - a / A);
        b === t && !r ? z = 0 : !s && T < z && ([z, I] = [T, 1]);
      }
      s && !l(S) && i(S + 1, b) && (z += fm);
      const E = g[S - n] + z;
      E < g[b - n] && (g[b - n] = E, h[b - n] = S, w[b - n] = I);
    }
  }
  const x = [];
  for (let b = t; b > n; b = x[0].from) {
    const m = h[b - n];
    x.unshift({ from: m, to: b, height: o(m, b), short: w[b - n] === 1 });
  }
  return x;
}
function bm(n, t, a, r, s, o, l, i, c) {
  const u = r || !l ? n.length : n.length - Yi, d = wm(n, t, a, o, l, i), g = a <= hm && c >= Jd, h = g ? a * gm : c / (1 + om * c / a), w = g ? a * pm : vm, x = a <= dm;
  let b = t, m = t;
  for (; b < u; ) {
    for (; m < u && d.wide(b, m) * h < a * Hc; ) m++;
    const y = d.wide(b, m) * h < a * Hc;
    if (y && !r) break;
    const S = _m(b, m, h, y, x, d);
    y || (S.length = Math.max(1, S.length - sm));
    for (const A of S) {
      const z = A.short || A.height > w;
      s(A.from, A.to, Math.round(z ? h : A.height), z), b = A.to;
    }
  }
  return b;
}
function Ko(n, t, a, r, s, o, l = null, i = !1, c = Xs) {
  for (; ; ) {
    const u = a < t.length ? Yn(t[a]) : 0;
    let d = a;
    for (; d < t.length && Yn(t[d]) === u; ) d++;
    const g = d < t.length, h = g ? t.slice(0, d) : t;
    if (a = ym(n, h, a, r, g || s, o, l, i, c * mm[u]), !g) return a;
  }
}
function ym(n, t, a, r, s, o, l, i, c) {
  const u = n[n.length - 1];
  let d = u ? u.top + u.height + Nn : 0;
  return bm(t, a, r, s, (h, w, x, b = !1) => {
    const m = [];
    for (let z = h; l && z < w; z++) {
      if (!hi(t, z, l)) continue;
      const I = Br(t, z, l), T = z === 0 || Yn(t[z]) !== Yn(t[z - 1]) ? void 0 : Br(t, z - 1, l);
      m.push({ at: z, day: I, month: T === void 0 || I?.slice(0, 7) !== T?.slice(0, 7) });
    }
    const y = Yn(t[h]), S = y > 0 && (h === 0 || Yn(t[h - 1]) !== y), A = (m.length && !i ? vi + (h > 0 && !S ? rm : 0) : 0) + (S ? $d : 0);
    n.push({ top: d + A, height: x, from: h, to: w, lead: A, loose: b, days: m, beside: i, part: S ? y : 0 }), d += A + x + Nn;
  }, o, l, i, c);
}
function br(n, t, a, r) {
  const s = [];
  let o = 0;
  for (let l = n.from; l < n.to; l++) {
    n.days?.some((d) => d.at === l) && (n.beside ? o += ol + Nn + (l > n.from ? Qd : 0) : l > n.from && (o += Wi - Nn));
    const i = Zd(r, t[l]), c = Math.round(yl(t[l]) * (n.height - i)), u = l === n.to - 1 && !n.loose && o + c > a * 0.8 ? a - o : c;
    s.push({ index: l, x: o, w: u, dy: i }), o += u + Nn;
  }
  return s;
}
function Ll(n, t, a, r) {
  const s = km(n, t, a, r);
  if (!n.part) return s;
  const o = n.top - n.lead + $d - qc;
  return [{ at: n.from, part: n.part, x: 0, w: a, top: o, height: qc }, ...s];
}
function km(n, t, a, r) {
  if (!n.days.length) return [];
  const s = br(n, t, a, r);
  return n.beside ? n.days.map((o, l) => {
    const i = s[o.at - n.from].x - Nn - ol;
    return { ...o, beside: !0, leads: l === 0, x: i, w: ol, top: n.top, height: n.height };
  }) : n.days.map((o, l) => {
    const i = s[o.at - n.from], c = n.days[l + 1], u = c ? s[c.at - n.from].x - Wi / 2 : a;
    return { ...o, x: i.x, w: u - i.x, top: n.top - vi, height: vi };
  });
}
function xm(n, t) {
  const a = (n.m ?? []).filter((r) => r.id !== n.id);
  return a.length <= t ? a : Array.from({ length: t }, (r, s) => a[Math.floor((s + 0.5) * a.length / t)]);
}
function co(n, t) {
  return sl[n] ? xm(t, sl[n].steps.length) : [];
}
function Ki(n, t, a, r) {
  const { steps: s, lean: o } = sl[n], l = Math.min(o, a * 0.1 / s.reduce((c, u) => c + u, 0));
  let i = 0;
  return s.slice(0, t).map((c, u) => {
    i += c;
    const d = 1 - 2 * i * l / a, g = (h) => ({ y: -h - r * (1 - d) / 2, s: d });
    return { rest: g(i), open: g(i + am * (u + 1) / t) };
  });
}
function Cl(n, t, a, r, s) {
  const o = $n(n, r.top, r.bottom);
  if (!o) return [];
  const l = [];
  for (let i = o[0]; i <= o[1]; i++) {
    const c = n[i];
    if (!(c.top > r.bottom || c.top + c.height < r.top))
      for (const u of br(c, t, a, s))
        c.top + u.dy > r.bottom || u.x <= r.right && u.x + u.w >= r.left && l.push(u.index);
  }
  return l;
}
function $n(n, t, a) {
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
const Ys = [95, 125, 165, Xs, 290, Jd], Gi = Ys.flatMap((n, t) => t ? [Math.round(Math.sqrt(Ys[t - 1] * n)), n] : [n]);
function Ns(n) {
  const t = (a) => Math.abs(Math.log(a / n));
  return Gi.reduce((a, r) => t(r) < t(a) ? r : a);
}
const _o = Ys[0], Vi = Ys[Ys.length - 1], ef = "photos.zoom";
function ho(n, t, a = Ys) {
  const r = Ns(n);
  return (t > 0 ? a.find((s) => s > r) : a.filter((s) => s < r).at(-1)) ?? null;
}
function tf(n) {
  return 100 * Math.log(n / _o) / Math.log(Vi / _o);
}
function nf(n) {
  return Math.round(_o * (Vi / _o) ** (n / 100));
}
function Sm() {
  const n = Number(localStorage.getItem(ef));
  return n >= _o && n <= Vi ? n : Xs;
}
function Mm(n) {
  return localStorage.setItem(ef, String(n)), n;
}
var Em = /* @__PURE__ */ M('<button class="svelte-1rnjutl"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1rnjutl"><rect></rect></svg></button>'), Tm = /* @__PURE__ */ M('<div class="zoom svelte-1rnjutl" role="group" aria-label="Photo size"><!> <div class="track svelte-1rnjutl"><i class="line svelte-1rnjutl"></i> <i class="line done svelte-1rnjutl"></i> <i class="bead svelte-1rnjutl"></i> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-1rnjutl"/></div> <!></div>');
function Wc(n, t) {
  Dt(t, !0);
  const a = (g, h = Qt, w = Qt, x = Qt, b = Qt, m = Qt, y = Qt, S = Qt, A = Qt) => {
    const z = /* @__PURE__ */ q(() => ho(t.size, h()));
    var I = Em(), E = f(I), T = f(E);
    N(() => {
      ve(I, "title", x()), ve(I, "aria-label", w()), ve(I, "aria-disabled", e(z) === null), ve(T, "x", b()), ve(T, "y", m()), ve(T, "width", y()), ve(T, "height", S()), ve(T, "rx", A());
    }), V("click", I, () => e(z) !== null && t.onzoom(e(z))), _(g, I);
  }, r = /* @__PURE__ */ q(() => tf(t.size));
  function s(g) {
    const h = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[g.key];
    if (!h) return;
    g.preventDefault();
    const w = ho(t.size, h, Gi);
    w !== null && t.onzoom(w);
  }
  var o = Tm(), l = f(o);
  a(l, () => -1, () => "Zoom out", () => "Smaller photos, more on screen", () => 4.75, () => 5.75, () => 6.5, () => 4.5, () => 1);
  var i = v(l, 2);
  let c;
  var u = v(f(i), 6), d = v(i, 2);
  a(d, () => 1, () => "Zoom in", () => "Larger photos, fewer on screen", () => 1.75, () => 3.75, () => 12.5, () => 8.5, () => 1.75), N(
    (g) => {
      c = Xt(i, "", c, { "--at": e(r) / 100 }), ve(u, "aria-valuetext", `${g ?? ""} pixels tall`), pr(u, e(r));
    },
    [() => Ns(t.size)]
  ), V("keydown", u, s), V("input", u, (g) => t.onzoom(nf(g.currentTarget.valueAsNumber))), _(n, o), jt();
}
Ht(["click", "keydown", "input"]);
var Am = /* @__PURE__ */ M('<span class="badge"> </span>'), Rm = /* @__PURE__ */ M("Filters<!>", 1), Pm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></button>'), zm = /* @__PURE__ */ M('<span class="muted svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Om = /* @__PURE__ */ M('<div class="end svelte-zne36e"><button class="menu svelte-zne36e"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg> Back</button></div> <div class="stepper svelte-zne36e"><button class="menu round svelte-zne36e" aria-label="Previous day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"></path></svg></button> <h1 class="svelte-zne36e"> </h1> <button class="menu round svelte-zne36e" aria-label="Next day"><svg class="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="end last svelte-zne36e"><!> <!> <!></div>', 1), Lm = /* @__PURE__ */ M('<button class="fchip svelte-zne36e"><span class="what svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Cm = /* @__PURE__ */ M('<button class="link svelte-zne36e">Clear all</button>'), Nm = /* @__PURE__ */ M("<div><!> <!></div>"), Im = /* @__PURE__ */ M('<button class="menu on viewing svelte-zne36e" title="Back to Accounts"><span class="svelte-zne36e"> </span><svg class="x svelte-zne36e" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), Dm = /* @__PURE__ */ M('<div class="controls svelte-zne36e"><!> <!> <!> <!> <button role="switch" title="Select photos by clicking them">Select</button> <!></div> <div class="app svelte-zne36e"><!> <!> <!> <button title="More" aria-label="More" aria-haspopup="dialog"><svg class="dots svelte-zne36e" viewBox="0 0 16 16" aria-hidden="true"><circle cx="3" cy="8" r="1.35"></circle><circle cx="8" cy="8" r="1.35"></circle><circle cx="13" cy="8" r="1.35"></circle></svg></button></div>', 1), jm = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), Fm = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), Bm = /* @__PURE__ */ M('<div class="under svelte-zne36e" data-col=""><h2 class="legend svelte-zne36e">Dates</h2> <div class="segments" role="radiogroup" aria-label="Dates" data-row=""></div></div>'), Hm = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col="" role="radiogroup" aria-label="Sort"></div> <!>', 1), qm = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Accounts</span></button>', 1), Um = /* @__PURE__ */ M('<!> <button class="item" data-item=""><span class="name"> </span></button>', 1), Wm = /* @__PURE__ */ M('<button class="item" data-item=""><span class="name">Add photos</span></button> <button class="item" data-item=""><span class="name">People</span></button> <button class="item" data-item=""><span class="name">Triage</span></button> <button class="item" data-item=""><span class="name">Triaged out</span></button>', 1), Ym = /* @__PURE__ */ M('<div class="sorts svelte-zne36e" data-col=""><!></div>'), Km = /* @__PURE__ */ M('<span class="muted dot svelte-zne36e">·</span> <strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span>', 1), Gm = /* @__PURE__ */ M("<button>Stack these</button>"), Vm = /* @__PURE__ */ M('<button class="menu go"> </button>'), Xm = /* @__PURE__ */ M('<span class="in svelte-zne36e"> </span>'), Jm = /* @__PURE__ */ M('<button><span class="name svelte-zne36e"> </span> <!></button>'), Zm = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <svg class="caret svelte-zne36e" viewBox="0 0 10 6" aria-hidden="true"><path d="M1 5l4-4 4 4"></path></svg></button>'), Qm = /* @__PURE__ */ M('<span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span> <!> <!> <!> <!> <button class="menu" title="Copy the ids of these photos, stack by stack">Copy ids</button> <button class="menu">Clear</button>', 1), $m = /* @__PURE__ */ M('<span class="nums muted svelte-zne36e">Click photos, or drag across them</span> <button class="menu">Done</button>', 1), e0 = /* @__PURE__ */ M('<div class="glass foot lifts selected svelte-zne36e"><!></div> <!>', 1), t0 = /* @__PURE__ */ M('<div class="topbar svelte-zne36e"><div class="panes svelte-zne36e"><div><span class="nums svelte-zne36e"><strong class="svelte-zne36e"> </strong> <span class="muted svelte-zne36e"> </span> <!></span></div></div> <div class="stack svelte-zne36e"><div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!></div></div> <!>', 1);
function n0(n, t) {
  Dt(t, !0);
  const a = (Ce, ft = Qt, Ft) => {
    let Rt = /* @__PURE__ */ yo(() => ki(Ft?.(), !1));
    var kt = Pm();
    let Gt;
    var nn = f(kt);
    {
      var ye = (Xe) => {
        var ot = hn();
        N(() => C(ot, e(Be))), _(Xe, ot);
      }, Se = (Xe) => {
        var ot = hn("Style");
        _(Xe, ot);
      }, Ze = (Xe) => {
        var ot = Rm(), Pt = v(Ye(ot));
        {
          var Et = (Nt) => {
            var Vt = Am(), zt = f(Vt);
            N(() => C(zt, e(te))), _(Nt, Vt);
          };
          U(Pt, (Nt) => {
            e(te) && Nt(Et);
          });
        }
        _(Xe, ot);
      }, De = (Xe) => {
        var ot = hn();
        N(() => C(ot, i().on ? "Stacks" : "Stacks off")), _(Xe, ot);
      };
      U(nn, (Xe) => {
        ft() === "sort" ? Xe(ye) : ft() === "mix" ? Xe(Se, 1) : ft() === "filters" ? Xe(Ze, 2) : Xe(De, -1);
      });
    }
    N(() => {
      Gt = Ke(kt, 1, "menu svelte-zne36e", null, Gt, { open: e(Y) === ft(), on: e(Rt) }), ve(kt, "aria-expanded", e(Y) === ft());
    }), V("click", kt, (Xe) => $e(ft(), Xe)), _(Ce, kt);
  };
  let r = re(t, "facets", 3, null), s = re(t, "filters", 19, () => ({})), o = re(t, "sort", 3, "newest"), l = re(t, "dates", 3, null), i = re(t, "stacking", 19, () => ({ on: !1, level: null })), c = re(t, "total", 3, null), u = re(t, "tiles", 3, null), d = re(t, "stacked", 3, null), g = re(t, "loading", 3, !1), h = re(t, "day", 3, null), w = re(t, "selecting", 3, !1), x = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), b = re(t, "onfilter", 3, () => {
  }), m = re(t, "onsort", 3, () => {
  }), y = re(t, "mixes", 3, null), S = re(t, "mix", 19, () => ({})), A = re(t, "onmix", 3, () => {
  }), z = re(t, "ondates", 3, () => {
  }), I = re(t, "onstack", 3, () => {
  }), E = re(t, "onzoom", 3, () => {
  }), T = re(t, "onclear", 3, () => {
  }), D = re(t, "onday", 3, () => {
  }), j = re(t, "onleaveday", 3, () => {
  }), L = re(t, "onselecting", 3, () => {
  }), G = re(t, "oncopy", 3, () => {
  }), P = re(t, "ondeselect", 3, () => {
  }), F = re(t, "onstackthese", 3, null), B = re(t, "ontakeout", 3, null), Q = re(t, "seeingOut", 3, !1), ne = re(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), J = re(t, "onnot", 3, () => {
  }), se = re(t, "fixing", 3, !1), he = re(t, "ontriage", 3, () => {
  }), K = re(t, "onsignout", 3, null), Y = /* @__PURE__ */ Z(
    ""
    // "" | "sort" | "mix" | "filters" | "stacks" | "more" | "who"
  ), ee = /* @__PURE__ */ Z(null), X = /* @__PURE__ */ Z(0), ke = /* @__PURE__ */ Z(null);
  const Te = /* @__PURE__ */ q(() => u() ?? c()), ce = /* @__PURE__ */ q(() => i().on ? d() ?? 0 : 0), de = /* @__PURE__ */ q(() => qd(r(), s())), we = /* @__PURE__ */ q(() => r()?.sorts ?? []), Be = /* @__PURE__ */ q(() => e(we).find((Ce) => Ce.value === o())?.label ?? o()), te = /* @__PURE__ */ q(() => Object.values(s()).reduce((Ce, ft) => Ce + ft.length, 0)), pe = /* @__PURE__ */ q(() => Ud(e(de), s()));
  function ue(Ce) {
    b()(Ce.dimension, s()[Ce.dimension].filter((ft) => ft !== Ce.value));
  }
  let me = /* @__PURE__ */ Z(!1);
  const Je = /* @__PURE__ */ q(() => e(Y) === "filters" ? e(me) : e(pe).length > 0), tt = { sort: 216, mix: 400, filters: 540, stacks: 304, more: 176 }, Fe = /* @__PURE__ */ q(() => Math.min(tt[e(Y)] ?? 0, e(X))), Pe = /* @__PURE__ */ q(() => Math.max(0, Math.min((e(ke)?.offsetLeft ?? 0) - 13, e(X) - e(Fe))));
  function $e(Ce, ft) {
    p(ke, ft.currentTarget, !0), p(me, e(pe).length > 0), p(Y, e(Y) === Ce ? "" : Ce, !0);
  }
  function Ee() {
    p(Y, ""), e(ke)?.focus({ preventScroll: !0 });
  }
  function Ve(Ce) {
    Ce.key === "Escape" && e(Y) && Ee();
  }
  let et = /* @__PURE__ */ Z(
    0
    // of the button the list of who is selected stands over
  );
  function wt(Ce) {
    const { left: ft, width: Ft } = Ce.currentTarget.getBoundingClientRect();
    p(et, ft + Ft / 2), $e("who", Ce);
  }
  function Ne(Ce) {
    p(Y, ""), J()(Ce);
  }
  function Qe(Ce) {
    e(Y) && !Ce.target.closest(".popover, [aria-haspopup]") && p(Y, "");
  }
  function ge(Ce) {
    e(Y) && !Ce.target.closest(".popover, [aria-haspopup]") && p(Y, "");
  }
  Tt(() => {
    h()?.day, p(Y, "");
  }), kn(() => {
    const Ce = new ResizeObserver(([ft]) => {
      const Ft = Math.round(ft.borderBoxSize?.[0]?.blockSize ?? ft.contentRect.height);
      document.documentElement.style.setProperty("--header-h", Ft + "px");
    });
    return Ce.observe(e(ee)), () => {
      Ce.disconnect(), document.documentElement.style.removeProperty("--header-h");
    };
  });
  var xe = t0();
  Ct("keydown", yn, Ve), Ct("pointerdown", yn, Qe), Ct("focusin", yn, ge);
  var Re = Ye(xe), He = f(Re), rt = f(He);
  let ht;
  var At = f(rt), le = f(At), ae = f(le), Ae = v(le, 2), Ie = f(Ae), ct = v(Ae, 2);
  {
    var bt = (Ce) => {
      var ft = zm(), Ft = v(Ye(ft), 2), Rt = f(Ft), kt = v(Ft, 2), Gt = f(kt);
      N(
        (nn) => {
          C(Rt, nn), C(Gt, e(ce) === 1 ? "stack" : "stacks");
        },
        [() => dt(e(ce))]
      ), _(Ce, ft);
    };
    U(ct, (Ce) => {
      e(ce) && Ce(bt);
    });
  }
  On(rt, (Ce) => Ln?.(Ce));
  var qe = v(He, 2), Le = f(qe);
  let ut;
  var vt = f(Le);
  {
    var xt = (Ce) => {
      var ft = Om(), Ft = Ye(ft), Rt = f(Ft), kt = v(Ft, 2), Gt = f(kt), nn = v(Gt, 2), ye = f(nn), Se = v(nn, 2), Ze = v(kt, 2), De = f(Ze);
      a(De, () => "stacks", () => !i().on);
      var Xe = v(De, 2);
      Wc(Xe, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return E();
        }
      });
      var ot = v(Xe, 2);
      si(ot, {}), N(
        (Pt, Et, Nt) => {
          ve(Gt, "title", Pt), Gt.disabled = !h().previous, C(ye, Et), ve(Se, "title", Nt), Se.disabled = !h().next;
        },
        [
          () => h().previous ? _r(h().previous) : "No earlier photos",
          () => _r(h().day),
          () => h().next ? _r(h().next) : "No later photos"
        ]
      ), V("click", Rt, () => j()()), V("click", Gt, () => D()(h().previous)), V("click", Se, () => D()(h().next)), _(Ce, ft);
    }, gt = (Ce) => {
      var ft = Dm(), Ft = Ye(ft), Rt = f(Ft);
      a(Rt, () => "sort");
      var kt = v(Rt, 2);
      {
        var Gt = (Bt) => {
          {
            let on = /* @__PURE__ */ q(() => Kd(S()));
            a(Bt, () => "mix", () => e(on));
          }
        };
        U(kt, (Bt) => {
          y() && Bt(Gt);
        });
      }
      var nn = v(kt, 2);
      a(nn, () => "filters", () => e(te) > 0);
      var ye = v(nn, 2);
      a(ye, () => "stacks", () => !i().on);
      var Se = v(ye, 2);
      let Ze;
      var De = v(Se, 2);
      {
        var Xe = (Bt) => {
          var on = Nm();
          let Mn;
          var fn = f(on);
          yt(fn, 17, () => e(pe), (Ut) => Ut.dimension + " " + Ut.value, (Ut, gn) => {
            var $t = Lm(), an = f($t), Jt = f(an);
            N(() => {
              ve($t, "title", `${e(gn).title ?? ""}: ${e(gn).label ?? ""}`), ve($t, "aria-label", `Remove ${e(gn).title ?? ""}: ${e(gn).label ?? ""}`), C(Jt, e(gn).label);
            }), V("click", $t, () => ue(e(gn))), _(Ut, $t);
          });
          var Bn = v(fn, 2);
          {
            var Tn = (Ut) => {
              var gn = Cm();
              V("click", gn, () => T()()), _(Ut, gn);
            };
            U(Bn, (Ut) => {
              e(pe).length > 1 && Ut(Tn);
            });
          }
          N(() => Mn = Ke(on, 1, "chips svelte-zne36e", null, Mn, { waiting: !e(Je) })), _(Bt, on);
        };
        U(De, (Bt) => {
          (e(pe).length || e(Je)) && Bt(Xe);
        });
      }
      var ot = v(Ft, 2), Pt = f(ot);
      {
        var Et = (Bt) => {
          var on = Im(), Mn = f(on), fn = f(Mn);
          N(() => C(fn, `Viewing as ${tr ?? ""}`)), V("click", on, () => K()()), _(Bt, on);
        };
        U(Pt, (Bt) => {
          tr && Bt(Et);
        });
      }
      var Nt = v(Pt, 2);
      Wc(Nt, {
        get size() {
          return t.size;
        },
        get onzoom() {
          return E();
        }
      });
      var Vt = v(Nt, 2);
      si(Vt, {});
      var zt = v(Vt, 2);
      let _t;
      N(() => {
        Ze = Ke(Se, 1, "menu svelte-zne36e", null, Ze, { on: w() }), ve(Se, "aria-checked", w()), _t = Ke(zt, 1, "menu round svelte-zne36e", null, _t, { open: e(Y) === "more" }), ve(zt, "aria-expanded", e(Y) === "more");
      }), V("click", Se, () => L()(!w())), V("click", zt, (Bt) => $e("more", Bt)), _(Ce, ft);
    };
    U(vt, (Ce) => {
      h() ? Ce(xt) : Ce(gt, -1);
    });
  }
  On(Le, (Ce) => Ln?.(Ce));
  var $ = v(Le, 2);
  {
    var be = (Ce) => {
      ao(Ce, {
        label: "Sort",
        get left() {
          return e(Pe);
        },
        get width() {
          return e(Fe);
        },
        children: (ft, Ft) => {
          var Rt = Hm(), kt = Ye(Rt);
          yt(kt, 23, () => e(we), (ye) => ye.value, (ye, Se, Ze) => {
            var De = jm();
            let Xe;
            var ot = f(De), Pt = f(ot);
            N(() => {
              Xe = Ke(De, 1, "item svelte-zne36e", null, Xe, {
                pair: e(Ze) > 0 && e(Ze) % 2 === 0,
                on: e(Se).value === o()
              }), ve(De, "aria-checked", e(Se).value === o()), ve(De, "data-current", e(Se).value === o()), C(Pt, e(Se).label);
            }), V("click", De, () => {
              m()(e(Se).value), Ee();
            }), _(ye, De);
          });
          var Gt = v(kt, 2);
          {
            var nn = (ye) => {
              var Se = Bm(), Ze = v(f(Se), 2);
              yt(Ze, 21, () => Fi, (De) => De.value, (De, Xe) => {
                var ot = Fm();
                let Pt;
                var Et = f(ot);
                N(() => {
                  Pt = Ke(ot, 1, "segment", null, Pt, { on: e(Xe).value === l() }), ve(ot, "aria-checked", e(Xe).value === l()), C(Et, e(Xe).label);
                }), V("click", ot, () => z()(e(Xe).value)), _(De, ot);
              }), _(ye, Se);
            };
            U(Gt, (ye) => {
              l() !== null && ye(nn);
            });
          }
          _(ft, Rt);
        },
        $$slots: { default: !0 }
      });
    }, je = (Ce) => {
      ao(Ce, {
        label: "Style",
        get left() {
          return e(Pe);
        },
        get width() {
          return e(Fe);
        },
        children: (ft, Ft) => {
          Gd(ft, {
            get groups() {
              return y();
            },
            get mix() {
              return S();
            },
            get onmix() {
              return A();
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, nt = (Ce) => {
      ao(Ce, {
        label: "Filters",
        get left() {
          return e(Pe);
        },
        get width() {
          return e(Fe);
        },
        children: (ft, Ft) => {
          Wd(ft, {
            get dimensions() {
              return e(de);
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
          return e(Pe);
        },
        get width() {
          return e(Fe);
        },
        children: (ft, Ft) => {
          {
            let Rt = /* @__PURE__ */ q(() => r()?.stacking), kt = /* @__PURE__ */ q(() => !g() && c() !== null && c() === u());
            Vd(ft, {
              get stacking() {
                return i();
              },
              get offered() {
                return e(Rt);
              },
              get selected() {
                return x();
              },
              get none() {
                return e(kt);
              },
              get onstack() {
                return I();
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
          return e(Pe);
        },
        get width() {
          return e(Fe);
        },
        children: (ft, Ft) => {
          var Rt = Ym(), kt = f(Rt);
          {
            var Gt = (ye) => {
              var Se = Um(), Ze = Ye(Se);
              {
                var De = (Et) => {
                  var Nt = qm(), Vt = Ye(Nt), zt = v(Vt, 2);
                  V("click", Vt, () => location.assign("/people")), V("click", zt, () => location.assign("/accounts")), _(Et, Nt);
                };
                U(Ze, (Et) => {
                  ss && Et(De);
                });
              }
              var Xe = v(Ze, 2), ot = f(Xe), Pt = f(ot);
              N(() => C(Pt, tr ? "Stop viewing" : "Sign out")), V("click", Xe, () => K()()), _(ye, Se);
            }, nn = (ye) => {
              var Se = Wm(), Ze = Ye(Se), De = v(Ze, 2), Xe = v(De, 2), ot = v(Xe, 2);
              V("click", Ze, () => location.assign("/add")), V("click", De, () => location.assign("/people")), V("click", Xe, () => he()()), V("click", ot, () => location.assign("/out")), _(ye, Se);
            };
            U(kt, (ye) => {
              K() ? ye(Gt) : ye(nn, -1);
            });
          }
          _(ft, Rt);
        },
        $$slots: { default: !0 }
      });
    };
    U($, (Ce) => {
      e(Y) === "sort" ? Ce(be) : e(Y) === "mix" && y() ? Ce(je, 1) : e(Y) === "filters" ? Ce(nt, 2) : e(Y) === "stacks" ? Ce(pt, 3) : e(Y) === "more" && Ce(mt, 4);
    });
  }
  Gn(Re, (Ce) => p(ee, Ce), () => e(ee));
  var it = v(Re, 2);
  {
    var Mt = (Ce) => {
      var ft = e0(), Ft = Ye(ft), Rt = f(Ft);
      {
        var kt = (Se) => {
          var Ze = Qm(), De = Ye(Ze), Xe = f(De), ot = f(Xe), Pt = v(Xe, 2), Et = f(Pt), Nt = v(Pt, 2);
          {
            var Vt = ($t) => {
              var an = Km(), Jt = v(Ye(an), 2), Vn = f(Jt), ua = v(Jt, 2), mn = f(ua);
              N(
                (da) => {
                  C(Vn, da), C(mn, x().stacks === 1 ? "stack" : "stacks");
                },
                [() => dt(x().stacks)]
              ), _($t, an);
            };
            U(Nt, ($t) => {
              x().stacks && $t(Vt);
            });
          }
          var zt = v(De, 2);
          {
            var _t = ($t) => {
              var an = Gm();
              let Jt;
              N(() => {
                Jt = Ke(an, 1, "menu", null, Jt, { go: !ne().theirs }), an.disabled = se();
              }), V("click", an, () => F()()), _($t, an);
            };
            U(zt, ($t) => {
              F() && $t(_t);
            });
          }
          var Bt = v(zt, 2);
          {
            var on = ($t) => {
              var an = Vm(), Jt = f(an);
              N(() => {
                an.disabled = se(), C(Jt, Q() ? "Put back" : "Take out");
              }), V("click", an, () => B()()), _($t, an);
            };
            U(Bt, ($t) => {
              B() && $t(on);
            });
          }
          var Mn = v(Bt, 2);
          {
            var fn = ($t) => {
              const an = /* @__PURE__ */ q(() => {
                const { name: Xn, photos: Ue } = ne().one;
                return { name: Xn, photos: Ue };
              });
              var Jt = Jm();
              let Vn;
              var ua = f(Jt), mn = f(ua), da = v(ua, 2);
              {
                var or = (Xn) => {
                  var Ue = Xm(), fa = f(Ue);
                  N((Mr) => C(fa, `in ${Mr ?? ""}`), [() => dt(e(an).photos)]), _(Xn, Ue);
                };
                U(da, (Xn) => {
                  e(an).photos < x().photos && Xn(or);
                });
              }
              N(() => {
                Vn = Ke(Jt, 1, "menu not svelte-zne36e", null, Vn, { go: ne().theirs }), Jt.disabled = se(), ve(Jt, "title", `${e(an).name ?? ""} is in none of the selected photos`), C(mn, `Not ${e(an).name ?? ""}`);
              }), V("click", Jt, () => Ne(ne().one)), _($t, Jt);
            };
            U(Mn, ($t) => {
              ne().one && $t(fn);
            });
          }
          var Bn = v(Mn, 2);
          {
            var Tn = ($t) => {
              var an = Zm();
              let Jt;
              var Vn = f(an);
              {
                var ua = (mn) => {
                  var da = hn("Wrong person");
                  _(mn, da);
                };
                U(Vn, (mn) => {
                  ne().one || mn(ua);
                });
              }
              N(() => {
                Jt = Ke(an, 1, "menu svelte-zne36e", null, Jt, { round: ne().one, open: e(Y) === "who" }), an.disabled = se(), ve(an, "aria-label", ne().one ? "Somebody else who is not in these" : null), ve(an, "aria-expanded", e(Y) === "who");
              }), V("click", an, wt), _($t, an);
            };
            U(Bn, ($t) => {
              ne().all.length > 1 && $t(Tn);
            });
          }
          var Ut = v(Bn, 2), gn = v(Ut, 2);
          N(
            ($t) => {
              C(ot, $t), C(Et, x().photos === 1 ? "photo" : "photos");
            },
            [() => dt(x().photos)]
          ), V("click", Ut, () => G()()), V("click", gn, () => P()()), _(Se, Ze);
        }, Gt = (Se) => {
          var Ze = $m(), De = v(Ye(Ze), 2);
          V("click", De, () => L()(!1)), _(Se, Ze);
        };
        U(Rt, (Se) => {
          x().photos ? Se(kt) : Se(Gt, -1);
        });
      }
      On(Ft, (Se) => Ln?.(Se));
      var nn = v(Ft, 2);
      {
        var ye = (Se) => {
          em(Se, {
            get x() {
              return e(et);
            },
            get people() {
              return ne().all;
            },
            get disabled() {
              return se();
            },
            onnot: Ne
          });
        };
        U(nn, (Se) => {
          e(Y) === "who" && ne().all.length && Se(ye);
        });
      }
      ka(1, Ft, () => Us, () => ({ duration: 180 })), ka(2, Ft, () => Us, () => ({ duration: 120 })), _(Ce, ft);
    };
    U(it, (Ce) => {
      w() && !h() && Ce(Mt);
    });
  }
  N(
    (Ce) => {
      ht = Ke(rt, 1, "glass lifts tally svelte-zne36e", null, ht, { paired: i().on, loading: g() }), ve(rt, "aria-busy", g()), C(ae, Ce), C(Ie, e(Te) === 1 ? "photo" : "photos"), ut = Ke(Le, 1, "glass lifts bar svelte-zne36e", null, ut, { chipped: e(Je) });
    },
    [() => e(Te) === null ? "…" : dt(e(Te))]
  ), jr(qe, "clientWidth", (Ce) => p(X, Ce)), _(n, xe), jt();
}
Ht(["click"]);
function a0(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function r0(n, { delay: t = 0, duration: a = 400, easing: r = a0, axis: s = "y" } = {}) {
  const o = getComputedStyle(n), l = +o.opacity, i = s === "y" ? "height" : "width", c = parseFloat(o[i]), u = s === "y" ? ["top", "bottom"] : ["left", "right"], d = u.map(
    (y) => (
      /** @type {'Left' | 'Right' | 'Top' | 'Bottom'} */
      `${y[0].toUpperCase()}${y.slice(1)}`
    )
  ), g = parseFloat(o[`padding${d[0]}`]), h = parseFloat(o[`padding${d[1]}`]), w = parseFloat(o[`margin${d[0]}`]), x = parseFloat(o[`margin${d[1]}`]), b = parseFloat(
    o[`border${d[0]}Width`]
  ), m = parseFloat(
    o[`border${d[1]}Width`]
  );
  return {
    delay: t,
    duration: a,
    easing: r,
    css: (y) => `overflow: hidden;opacity: ${Math.min(y * 20, 1) * l};${i}: ${y * c}px;padding-${u[0]}: ${y * g}px;padding-${u[1]}: ${y * h}px;margin-${u[0]}: ${y * w}px;margin-${u[1]}: ${y * x}px;border-${u[0]}-width: ${y * b}px;border-${u[1]}-width: ${y * m}px;min-${i}: 0`
  };
}
var s0 = /* @__PURE__ */ ta('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-wz1akb"><path></path></svg>');
function os(n, t) {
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
  var r = s0(), s = f(r);
  N(() => ve(s, "d", a[t.name])), _(n, r);
}
var o0 = /* @__PURE__ */ M('<span class="n"> </span>'), l0 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span> <!> <span class="tickmark" aria-hidden="true"></span></button>'), i0 = /* @__PURE__ */ M('<div class="bar svelte-1rx2grp"><div class="svelte-1rx2grp"></div></div>'), c0 = /* @__PURE__ */ M('<div class="now svelte-1rx2grp" role="status"><!> <p class="svelte-1rx2grp"> </p></div>'), u0 = /* @__PURE__ */ M('<button class="item own svelte-1rx2grp" data-item=""><span class="name"> <small class="svelte-1rx2grp"> </small></span></button>'), d0 = /* @__PURE__ */ M('<button class="item own svelte-1rx2grp" data-item=""><span class="name">Let this app update itself<small class="svelte-1rx2grp">Android asks you to allow it, once</small></span></button>'), f0 = /* @__PURE__ */ M('<p class="quiet svelte-1rx2grp"> </p>'), v0 = /* @__PURE__ */ M('<button class="item own svelte-1rx2grp" data-item=""><span class="name">Get the Android app<small class="svelte-1rx2grp"> </small></span></button>'), h0 = /* @__PURE__ */ M('<div class="keep svelte-1rx2grp" data-col=""><div role="radiogroup" aria-label="Keep on this phone"></div> <!> <!> <!> <!> <p class="quiet svelte-1rx2grp"> </p></div>');
function g0(n, t) {
  Dt(t, !0), kn(() => t.onlook());
  const a = {
    384: ["Small photos", "The grid is there at once"],
    768: ["Medium photos", "Sharp when zoomed in on the grid"],
    1536: ["Large photos", "Full screen as well"],
    [ml]: ["Everything", "Zoomed all the way in as well"]
  }, r = /* @__PURE__ */ q(() => [
    {
      edge: 0,
      name: "Nothing",
      hint: "Photos load as you look at them"
    },
    ...(t.keeping.offers ?? []).map((E) => {
      const [T, D] = a[E.edge] ?? [`Up to ${E.edge} pixels`, "To zoom in further"];
      return { ...E, name: T, hint: D };
    })
  ]), s = /* @__PURE__ */ q(() => t.keeping.total ? Math.min(1, t.keeping.done / t.keeping.total) : 0), o = /* @__PURE__ */ q(() => `${ra(t.keeping.done)} of ${ra(t.keeping.total)}`), l = /* @__PURE__ */ q(() => t.keeping.closed ? "This goes on with the app closed." : "Leave this open until it is done."), i = /* @__PURE__ */ q(() => ({
    working: t.keeping.total ? `${e(o)}. ${e(l)}` : "Starting…",
    sealing: `Encrypting the photos already here: ${e(o)}. ${e(l)}`,
    wifi: `${t.keeping.total ? `${e(o)}. ` : ""}Goes on when you are on Wi-Fi.`,
    offline: "No connection. Checks again when there is one.",
    full: `This phone is full${t.keeping.total ? `, with ${e(o)} here` : ""}. Choose a smaller size to free some space.`,
    kept: t.keeping.closed ? "All here. New photos are added on Wi-Fi." : "All here. New photos are added when you open the app."
  })[t.keeping.state] ?? ""), c = /* @__PURE__ */ q(() => t.keeping.updating === "failed" ? "That did not work. Try again" : t.keeping.byItself ? `Installs version ${t.keeping.app}, then open it again` : `Downloads version ${t.keeping.app} in your browser`);
  var u = h0(), d = f(u);
  yt(d, 21, () => e(r), (E) => E.edge, (E, T) => {
    var D = l0();
    let j;
    var L = f(D), G = f(L), P = v(G), F = f(P), B = v(L, 2);
    {
      var Q = (ne) => {
        var J = o0(), se = f(J);
        N((he) => C(se, he), [() => ra(e(T).bytes)]), _(ne, J);
      };
      U(B, (ne) => {
        e(T).bytes && ne(Q);
      });
    }
    N(() => {
      j = Ke(D, 1, "item svelte-1rx2grp", null, j, { on: e(T).edge === t.keeping.level }), ve(D, "aria-checked", e(T).edge === t.keeping.level), C(G, e(T).name), C(F, e(T).hint);
    }), V("click", D, () => e(T).edge !== t.keeping.level && t.onkeep(e(T).edge)), _(E, D);
  });
  var g = v(d, 2);
  {
    var h = (E) => {
      var T = c0(), D = f(T);
      {
        var j = (P) => {
          var F = i0(), B = f(F);
          let Q;
          N(() => Q = Xt(B, "", Q, { width: `${e(s) * 100}%` })), _(P, F);
        };
        U(D, (P) => {
          t.keeping.state !== "kept" && t.keeping.state !== "full" && P(j);
        });
      }
      var L = v(D, 2), G = f(L);
      N(() => C(G, e(i))), _(E, T);
    };
    U(g, (E) => {
      t.keeping.level && e(i) && E(h);
    });
  }
  var w = v(g, 2);
  {
    var x = (E) => {
      var T = u0(), D = f(T), j = f(D), L = v(j), G = f(L);
      N(() => {
        T.disabled = t.keeping.updating === "working", C(j, t.keeping.updating === "working" ? "Updating…" : "Update this app"), C(G, e(c));
      }), V("click", T, () => t.onupdate()), _(E, T);
    };
    U(w, (E) => {
      t.keeping.app && t.keeping.closed && E(x);
    });
  }
  var b = v(w, 2);
  {
    var m = (E) => {
      var T = d0();
      V("click", T, () => t.onallow()), _(E, T);
    };
    U(b, (E) => {
      t.keeping.updates === !1 && E(m);
    });
  }
  var y = v(b, 2);
  {
    var S = (E) => {
      var T = f0(), D = f(T);
      N(() => C(D, `This app is up to date, at version ${t.keeping.latest ?? ""}.`)), _(E, T);
    }, A = (E) => {
      var T = v0(), D = f(T), j = v(f(D)), L = f(j);
      N(() => {
        T.disabled = t.keeping.updating === "working", C(L, t.keeping.updating === "failed" ? e(c) : "It brings photos in with the app closed");
      }), V("click", T, () => t.onupdate()), _(E, T);
    };
    U(y, (E) => {
      t.keeping.latest ? E(S) : t.keeping.app && !t.keeping.closed && E(A, 1);
    });
  }
  var z = v(y, 2), I = f(z);
  N(() => C(I, `${t.keeping.sealed ? "Kept photos are encrypted, and open" : "Kept photos open"} without a connection. Signing out locks them until you sign in again. Choose Nothing to remove them.`)), _(n, u), jt();
}
Ht(["click"]);
var p0 = /* @__PURE__ */ M('<div role="dialog" tabindex="-1"><!></div>');
function Vr(n, t) {
  Dt(t, !0);
  let a = re(t, "slim", 3, !1), r = /* @__PURE__ */ Z(null);
  kn(() => e(r).focus({ preventScroll: !0 }));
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
  var o = p0();
  let l;
  var i = f(o);
  Eo(i, () => t.children), Gn(o, (c) => p(r, c), () => e(r)), On(o, (c) => Ln?.(c)), N(() => {
    l = Ke(o, 1, "glass popover panel svelte-8ybuy4", null, l, { slim: a() }), ve(o, "aria-label", t.label);
  }), V("keydown", o, function(...c) {
    bl?.apply(this, c);
  }), ka(1, o, () => s, () => ({ duration: 240 })), ka(2, o, () => s, () => ({ duration: 120 })), _(n, o), jt();
}
Ht(["keydown"]);
var m0 = /* @__PURE__ */ M('<div><button aria-label="Smaller photos" class="svelte-ta6yz"><!></button> <div class="slot svelte-ta6yz"><div class="track svelte-ta6yz"><span class="fill svelte-ta6yz"></span></div> <span class="knob svelte-ta6yz"></span> <input type="range" min="0" max="100" step="any" aria-label="Photo size" class="svelte-ta6yz"/></div> <button aria-label="Larger photos" class="svelte-ta6yz"><!></button></div>');
function w0(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ Z(!1);
  const r = /* @__PURE__ */ q(() => tf(t.size) / 100);
  function s(b) {
    const m = ho(t.size, b);
    m !== null && t.onzoom(m);
  }
  function o(b) {
    const m = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1 }[b.key];
    m && (b.preventDefault(), b.stopPropagation(), s(m));
  }
  var l = m0();
  let i, c;
  var u = f(l), d = f(u);
  os(d, { name: "smaller" });
  var g = v(u, 2), h = v(f(g), 4), w = v(g, 2), x = f(w);
  os(x, { name: "larger" }), N(
    (b, m) => {
      i = Ke(l, 1, "zoom svelte-ta6yz", null, i, { held: e(a) }), c = Xt(l, "", c, { "--at": e(r) }), u.disabled = b, ve(h, "aria-valuetext", `${t.size ?? ""} pixels tall`), pr(h, e(r) * 100), w.disabled = m;
    },
    [
      () => ho(t.size, -1) === null,
      () => ho(t.size, 1) === null
    ]
  ), V("click", u, () => s(-1)), V("input", h, (b) => t.onzoom(nf(b.currentTarget.valueAsNumber))), V("keydown", h, o), V("pointerdown", h, () => p(a, !0)), V("pointerup", h, () => p(a, !1)), Ct("pointercancel", h, () => p(a, !1)), V("change", h, () => p(a, !1)), V("click", w, () => s(1)), _(n, l), jt();
}
Ht([
  "click",
  "input",
  "keydown",
  "pointerdown",
  "pointerup",
  "change"
]);
const xs = (n, t = Qt, a = Qt, r = Qt, s) => {
  let o = /* @__PURE__ */ yo(() => ki(s?.(), !1));
  var l = y0(), i = f(l);
  os(i, {
    get name() {
      return t();
    }
  }), N(() => {
    ve(l, "aria-label", a()), l.disabled = e(o);
  }), V("click", l, function(...c) {
    r()?.apply(this, c);
  }), _(n, l);
}, Yc = (n, t = Qt, a = Qt, r = Qt, s = Qt) => {
  var o = S0();
  yt(o, 21, a, (l) => l.value, (l, i) => {
    var c = x0();
    let u;
    var d = f(c);
    N(() => {
      u = Ke(c, 1, "segment svelte-cmxzsd", null, u, { on: e(i).value === r() }), ve(c, "aria-checked", e(i).value === r()), C(d, e(i).label);
    }), V("click", c, () => s()(e(i).value)), _(l, c);
  }), N(() => ve(o, "aria-label", t())), _(n, o);
};
var _0 = /* @__PURE__ */ M('<span class="badge svelte-cmxzsd"> </span>'), b0 = /* @__PURE__ */ M('<button aria-haspopup="dialog"><!> <!></button>'), y0 = /* @__PURE__ */ M('<button class="tool svelte-cmxzsd"><!></button>'), k0 = /* @__PURE__ */ M("<!> <!> <!>", 1), x0 = /* @__PURE__ */ M('<button role="radio" data-item=""> </button>'), S0 = /* @__PURE__ */ M('<div class="segments" role="radiogroup" data-row=""></div>'), M0 = /* @__PURE__ */ M('<button aria-label="People"><!></button>'), E0 = /* @__PURE__ */ M('<button aria-label="Keep on this phone" aria-haspopup="dialog"><!></button>'), T0 = /* @__PURE__ */ M('<button><!><span class="words svelte-cmxzsd"><span class="svelte-cmxzsd"> </span></span></button>'), A0 = /* @__PURE__ */ M('<button class="svelte-cmxzsd"><span class="svelte-cmxzsd"> </span> <svg viewBox="0 0 8 8" aria-hidden="true" class="svelte-cmxzsd"><path d="M1 1l6 6M7 1 1 7"></path></svg></button>'), R0 = /* @__PURE__ */ M('<div class="chips svelte-cmxzsd"></div>'), P0 = /* @__PURE__ */ M('<small class="svelte-cmxzsd"> </small>'), z0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd"> </strong> <!>', 1), O0 = /* @__PURE__ */ M('<strong class="svelte-cmxzsd">Tap photos</strong>'), L0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd">Stack</button>'), C0 = /* @__PURE__ */ M('<button class="word go svelte-cmxzsd"> </button>'), N0 = /* @__PURE__ */ M('<!> <button class="word svelte-cmxzsd">Copy ids</button> <!> <!>', 1), I0 = /* @__PURE__ */ M('<!> <span class="tally svelte-cmxzsd"><!></span> <!>', 1), D0 = /* @__PURE__ */ M("<!> <!> <!> <!>", 1), j0 = /* @__PURE__ */ M("<!> <!> <!> <!> <!>", 1), F0 = /* @__PURE__ */ M('<span class="match svelte-cmxzsd"> </span> <button class="clear svelte-cmxzsd">Clear all</button>', 1), B0 = /* @__PURE__ */ M('<button class="clear svelte-cmxzsd">Accounts</button>'), H0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Filters</h2> <!></div> <div class="filters svelte-cmxzsd"><!></div>', 1), q0 = /* @__PURE__ */ M('<button role="radio" data-item=""><span class="name"> </span> <span class="tickmark" aria-hidden="true"></span></button>'), U0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><!></section>'), W0 = /* @__PURE__ */ M('<section class="svelte-cmxzsd"><h3 class="legend">Dates</h3> <!></section>'), Y0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Sort by</h2></div> <div class="sorts svelte-cmxzsd" data-col=""><div role="radiogroup" aria-label="Sort by"></div> <!> <!></div>', 1), K0 = /* @__PURE__ */ M('<div class="styles svelte-cmxzsd"><!></div>'), G0 = /* @__PURE__ */ M('<div class="stacks svelte-cmxzsd"><!></div>'), V0 = /* @__PURE__ */ M('<div class="head svelte-cmxzsd"><h2 class="svelte-cmxzsd">Keep on this phone</h2></div> <!>', 1), X0 = /* @__PURE__ */ M('<header><h1> </h1> <p class="svelte-cmxzsd"> </p> <!> <!> <!> <!></header> <div role="toolbar" aria-label="Grid controls" tabindex="-1"><!></div> <!>', 1);
function J0(n, t) {
  Dt(t, !0);
  const a = (ye, Se = Qt, Ze = Qt, De = Qt, Xe) => {
    let ot = /* @__PURE__ */ yo(() => ki(Xe?.(), 0));
    var Pt = b0();
    let Et;
    var Nt = f(Pt);
    os(Nt, {
      get name() {
        return Ze();
      }
    });
    var Vt = v(Nt, 2);
    {
      var zt = (_t) => {
        var Bt = _0(), on = f(Bt);
        N(() => C(on, e(ot))), _(_t, Bt);
      };
      U(Vt, (_t) => {
        e(ot) && _t(zt);
      });
    }
    N(() => {
      Et = Ke(Pt, 1, "tool svelte-cmxzsd", null, Et, { on: e(ce) === Se() }), ve(Pt, "aria-label", De()), ve(Pt, "aria-expanded", e(ce) === Se());
    }), V("click", Pt, (_t) => Qe(Se(), _t)), _(ye, Pt);
  }, r = (ye) => {
    var Se = k0(), Ze = Ye(Se);
    a(Ze, () => "stacks", () => "stacks", () => "Stacks");
    var De = v(Ze, 2);
    a(De, () => "zoom", () => "zoom", () => "Zoom");
    var Xe = v(De, 2);
    xs(Xe, () => e(te) === "dark" ? "sun" : "moon", () => e(te) === "dark" ? "White background" : "Black background", () => () => p(te, Ni(e(te) === "dark" ? "light" : "dark"), !0)), _(ye, Se);
  };
  let s = re(t, "facets", 3, null), o = re(t, "filters", 19, () => ({})), l = re(t, "sort", 3, "newest"), i = re(t, "dates", 3, null), c = re(t, "stacking", 19, () => ({ on: !1, level: null })), u = re(t, "total", 3, null), d = re(t, "tiles", 3, null), g = re(t, "stacked", 3, null), h = re(t, "loading", 3, !1), w = re(t, "day", 3, null), x = re(t, "selecting", 3, !1), b = re(t, "selectedTally", 19, () => ({ stacks: 0, photos: 0 })), m = re(t, "onfilter", 3, () => {
  }), y = re(t, "onsort", 3, () => {
  }), S = re(t, "mixes", 3, null), A = re(t, "mix", 19, () => ({})), z = re(t, "onmix", 3, () => {
  }), I = re(t, "ondates", 3, () => {
  }), E = re(t, "onstack", 3, () => {
  }), T = re(t, "onzoom", 3, () => {
  }), D = re(t, "onclear", 3, () => {
  }), j = re(t, "onday", 3, () => {
  }), L = re(t, "onleaveday", 3, () => {
  }), G = re(t, "onselecting", 3, () => {
  }), P = re(t, "oncopy", 3, () => {
  }), F = re(t, "onstackthese", 3, null), B = re(t, "ontakeout", 3, null), Q = re(t, "seeingOut", 3, !1), ne = re(t, "who", 19, () => ({ all: [], one: null, theirs: !1 })), J = re(t, "onnot", 3, () => {
  }), se = re(t, "fixing", 3, !1), he = re(
    t,
    "onsignout",
    3,
    null
    // only on the hosted site
  ), K = re(
    t,
    "onpeople",
    3,
    null
    // the same
  ), Y = re(
    t,
    "keeping",
    3,
    null
    // what is kept on this phone, where it can be: see `keeper.js`
  ), ee = re(t, "onkeep", 3, () => {
  }), X = re(t, "onlookkeep", 3, () => {
  }), ke = re(
    t,
    "onallow",
    3,
    () => {
    }
    // the app is to be let update itself
  ), Te = re(
    t,
    "onupdate",
    3,
    () => {
    }
    // or to do it now
  ), ce = /* @__PURE__ */ Z(
    ""
    // "" | "filters" | "sort" | "mix" | "stacks" | "zoom" | "keep" | "who"
  ), de = /* @__PURE__ */ Z(0), we = null, Be = /* @__PURE__ */ Z(null), te = /* @__PURE__ */ Z(qt(Ci())), pe = /* @__PURE__ */ Z(
    !1
    // the corner's icon has opened into its words
  );
  const ue = /* @__PURE__ */ q(() => d() ?? u()), me = /* @__PURE__ */ q(() => c().on ? g() ?? 0 : 0), Je = /* @__PURE__ */ q(() => qd(s(), o())), tt = /* @__PURE__ */ q(() => Ud(e(Je), o())), Fe = /* @__PURE__ */ q(() => x() && !w()), Pe = (ye, Se) => `${dt(ye)} ${ye === 1 ? Se : Se + "s"}`, $e = {
    newest: "Date",
    largest: "File size",
    biggest: "Resolution",
    best: "Best photos",
    sharpest: "Sharpness"
  }, Ee = /* @__PURE__ */ q(() => s()?.sorts ?? []), Ve = /* @__PURE__ */ q(() => e(Ee).flatMap((ye, Se) => Se % 2 ? [] : [
    {
      name: $e[ye.value] ?? ye.label,
      ways: e(Ee).slice(Se, Se + 2)
    }
  ])), et = /* @__PURE__ */ q(() => e(Ve).find(({ ways: ye }) => ye.some((Se) => Se.value === l()))), wt = /* @__PURE__ */ q(() => e(Ee).find((ye) => ye.value === l())?.label ?? "");
  function Ne(ye) {
    m()(ye.dimension, o()[ye.dimension].filter((Se) => Se !== ye.value));
  }
  function Qe(ye, Se) {
    we = Se.currentTarget;
    const { left: Ze, width: De } = we.getBoundingClientRect();
    p(de, Ze + De / 2), p(ce, e(ce) === ye ? "" : ye, !0);
  }
  Tt(() => e(ce) ? qs(() => p(ce, "")) : void 0), Tt(() => e(Fe) && !e(ce) ? qs(() => G()(!1)) : void 0);
  function ge(ye) {
    ye.key !== "Escape" || !e(ce) || (p(ce, ""), we?.focus({ preventScroll: !0 }));
  }
  function xe() {
    e(pe) && he()(), p(pe, !e(pe));
  }
  Tt(() => {
    if (!e(pe)) return;
    const ye = setTimeout(() => p(pe, !1), 5e3);
    return () => clearTimeout(ye);
  });
  function Re(ye) {
    ye.target.closest(".out") || p(pe, !1), !(!e(ce) || ye.target.closest(".popover, .pill, .corner")) && (ye.preventDefault(), ye.stopPropagation(), p(ce, ""));
  }
  Tt(() => {
    w()?.day, e(Fe), p(ce, "");
  }), Tt(() => document.documentElement.style.setProperty("--rail", e(ce) || e(pe) ? "hidden" : "visible"));
  const He = {
    "--header-h": "",
    "--foot-h": "calc(68px + env(safe-area-inset-bottom, 0px))",
    "--rail-top": "24px",
    "--rail": "visible"
  };
  kn(() => {
    const ye = document.documentElement.style, Se = new ResizeObserver(() => ye.setProperty("--header-h", `calc(${e(Be).offsetHeight}px - var(--header-top))`));
    Se.observe(e(Be));
    for (const [Ze, De] of Object.entries(He)) ye.setProperty(Ze, De);
    return () => {
      Se.disconnect();
      for (const Ze in He) ye.removeProperty(Ze);
    };
  });
  var rt = X0();
  Ct("keydown", yn, ge), Ct("click", yn, Re, !0);
  var ht = Ye(rt);
  let At;
  var le = f(ht);
  let ae;
  var Ae = f(le), Ie = v(le, 2), ct = f(Ie), bt = v(Ie, 2);
  {
    var qe = (ye) => {
      var Se = M0();
      let Ze;
      var De = f(Se);
      os(De, { name: "person" }), N(() => Ze = Ke(Se, 1, "corner svelte-cmxzsd", null, Ze, { away: e(pe), beside: Y() })), V("click", Se, () => K()()), _(ye, Se);
    };
    U(bt, (ye) => {
      K() && !w() && ye(qe);
    });
  }
  var Le = v(bt, 2);
  {
    var ut = (ye) => {
      var Se = E0();
      let Ze;
      var De = f(Se);
      os(De, { name: "keep" }), N(() => {
        Ze = Ke(Se, 1, "corner svelte-cmxzsd", null, Ze, { away: e(pe) }), ve(Se, "aria-expanded", e(ce) === "keep");
      }), V("click", Se, (Xe) => Qe("keep", Xe)), _(ye, Se);
    };
    U(Le, (ye) => {
      Y() && !w() && ye(ut);
    });
  }
  var vt = v(Le, 2);
  {
    var xt = (ye) => {
      var Se = T0();
      let Ze;
      var De = f(Se);
      os(De, { name: "out" });
      var Xe = v(De), ot = f(Xe), Pt = f(ot);
      N(() => {
        Ze = Ke(Se, 1, "out svelte-cmxzsd", null, Ze, { open: e(pe) }), ve(Se, "aria-label", tr ? "Stop viewing" : "Sign out"), ve(Se, "aria-expanded", e(pe)), C(Pt, tr ? "Stop viewing" : "Sign out");
      }), V("click", Se, xe), _(ye, Se);
    };
    U(vt, (ye) => {
      he() && !w() && ye(xt);
    });
  }
  var gt = v(vt, 2);
  {
    var $ = (ye) => {
      var Se = R0();
      yt(Se, 21, () => e(tt), (Ze) => Ze.dimension + " " + Ze.value, (Ze, De) => {
        var Xe = A0(), ot = f(Xe), Pt = f(ot);
        N(() => {
          ve(Xe, "aria-label", `Remove ${e(De).title ?? ""}: ${e(De).label ?? ""}`), C(Pt, e(De).label);
        }), V("click", Xe, () => Ne(e(De))), _(Ze, Xe);
      }), _(ye, Se);
    };
    U(gt, (ye) => {
      e(tt).length && !w() && ye($);
    });
  }
  Gn(ht, (ye) => p(Be, ye), () => e(Be));
  var be = v(ht, 2);
  let je;
  var nt = f(be);
  {
    var pt = (ye) => {
      var Se = I0(), Ze = Ye(Se);
      xs(Ze, () => "close", () => "Stop selecting", () => () => G()(!1));
      var De = v(Ze, 2), Xe = f(De);
      {
        var ot = (Vt) => {
          var zt = z0(), _t = Ye(zt), Bt = f(_t), on = v(_t, 2);
          {
            var Mn = (fn) => {
              var Bn = P0(), Tn = f(Bn);
              N((Ut) => C(Tn, Ut), [() => Pe(b().stacks, "stack")]), _(fn, Bn);
            };
            U(on, (fn) => {
              b().stacks && fn(Mn);
            });
          }
          N((fn) => C(Bt, fn), [() => Pe(b().photos, "photo")]), _(Vt, zt);
        }, Pt = (Vt) => {
          var zt = O0();
          _(Vt, zt);
        };
        U(Xe, (Vt) => {
          b().photos ? Vt(ot) : Vt(Pt, -1);
        });
      }
      var Et = v(De, 2);
      {
        var Nt = (Vt) => {
          var zt = N0(), _t = Ye(zt);
          {
            var Bt = (Ut) => {
              a(Ut, () => "who", () => "person", () => "Who is not in these photos");
            };
            U(_t, (Ut) => {
              ne().all.length && Ut(Bt);
            });
          }
          var on = v(_t, 2), Mn = v(on, 2);
          {
            var fn = (Ut) => {
              var gn = L0();
              N(() => gn.disabled = se()), V("click", gn, () => F()()), _(Ut, gn);
            };
            U(Mn, (Ut) => {
              F() && Ut(fn);
            });
          }
          var Bn = v(Mn, 2);
          {
            var Tn = (Ut) => {
              var gn = C0(), $t = f(gn);
              N(() => {
                gn.disabled = se(), C($t, Q() ? "Put back" : "Take out");
              }), V("click", gn, () => B()()), _(Ut, gn);
            };
            U(Bn, (Ut) => {
              B() && Ut(Tn);
            });
          }
          V("click", on, () => P()()), _(Vt, zt);
        };
        U(Et, (Vt) => {
          b().photos && Vt(Nt);
        });
      }
      _(ye, Se);
    }, mt = (ye) => {
      var Se = D0(), Ze = Ye(Se);
      xs(Ze, () => "close", () => "Back to all photos", () => () => L()());
      var De = v(Ze, 2);
      xs(De, () => "back", () => "Previous day", () => () => j()(w().previous), () => !w().previous);
      var Xe = v(De, 2);
      xs(Xe, () => "next", () => "Next day", () => () => j()(w().next), () => !w().next);
      var ot = v(Xe, 2);
      r(ot), _(ye, Se);
    }, it = (ye) => {
      var Se = j0(), Ze = Ye(Se);
      a(Ze, () => "filters", () => "filter", () => "Filters", () => e(tt).length);
      var De = v(Ze, 2);
      a(De, () => "sort", () => "sort", () => "Sort");
      var Xe = v(De, 2);
      {
        var ot = (Nt) => {
          a(Nt, () => "mix", () => "mix", () => "Style");
        };
        U(Xe, (Nt) => {
          S() && Nt(ot);
        });
      }
      var Pt = v(Xe, 2);
      r(Pt);
      var Et = v(Pt, 2);
      xs(Et, () => "select", () => "Select", () => () => G()(!0)), _(ye, Se);
    };
    U(nt, (ye) => {
      e(Fe) ? ye(pt) : w() ? ye(mt, 1) : ye(it, -1);
    });
  }
  On(be, (ye) => Ln?.(ye));
  var Mt = v(be, 2);
  {
    var Ce = (ye) => {
      Vr(ye, {
        label: "Filters",
        get from() {
          return e(de);
        },
        children: (Se, Ze) => {
          var De = H0(), Xe = Ye(De), ot = v(f(Xe), 2);
          {
            var Pt = (zt) => {
              var _t = F0(), Bt = Ye(_t), on = f(Bt), Mn = v(Bt, 2);
              N((fn) => C(on, fn), [
                () => e(ue) === null ? "" : Pe(e(ue), "photo")
              ]), V("click", Mn, () => D()()), _(zt, _t);
            }, Et = (zt) => {
              var _t = B0();
              V("click", _t, () => location.assign("/accounts")), _(zt, _t);
            };
            U(ot, (zt) => {
              e(tt).length ? zt(Pt) : ss && zt(Et, 1);
            });
          }
          var Nt = v(Xe, 2), Vt = f(Nt);
          Wd(Vt, {
            get dimensions() {
              return e(Je);
            },
            get filters() {
              return o();
            },
            get onfilter() {
              return m();
            }
          }), _(Se, De);
        },
        $$slots: { default: !0 }
      });
    }, ft = (ye) => {
      Vr(ye, {
        label: "Sort",
        get from() {
          return e(de);
        },
        children: (Se, Ze) => {
          var De = Y0(), Xe = v(Ye(De), 2), ot = f(Xe);
          yt(ot, 21, () => e(Ve), (zt) => zt.name, (zt, _t) => {
            var Bt = q0();
            let on;
            var Mn = f(Bt), fn = f(Mn);
            N(() => {
              on = Ke(Bt, 1, "item svelte-cmxzsd", null, on, { on: e(_t) === e(et) }), ve(Bt, "aria-checked", e(_t) === e(et)), C(fn, e(_t).name);
            }), V("click", Bt, () => e(_t) !== e(et) && y()(e(_t).ways[0].value)), _(zt, Bt);
          });
          var Pt = v(ot, 2);
          {
            var Et = (zt) => {
              var _t = U0(), Bt = f(_t);
              Yc(Bt, () => "Order", () => e(et).ways, l, y), _(zt, _t);
            };
            U(Pt, (zt) => {
              e(et) && zt(Et);
            });
          }
          var Nt = v(Pt, 2);
          {
            var Vt = (zt) => {
              var _t = W0(), Bt = v(f(_t), 2);
              Yc(Bt, () => "Dates", () => Fi, i, I), ka(3, _t, () => r0, () => ({ duration: 200 })), _(zt, _t);
            };
            U(Nt, (zt) => {
              i() !== null && zt(Vt);
            });
          }
          _(Se, De);
        },
        $$slots: { default: !0 }
      });
    }, Ft = (ye) => {
      Vr(ye, {
        label: "Style",
        get from() {
          return e(de);
        },
        children: (Se, Ze) => {
          var De = K0(), Xe = f(De);
          Gd(Xe, {
            get groups() {
              return S();
            },
            get mix() {
              return A();
            },
            get onmix() {
              return z();
            }
          }), _(Se, De);
        },
        $$slots: { default: !0 }
      });
    }, Rt = (ye) => {
      Vr(ye, {
        label: "Stacks",
        get from() {
          return e(de);
        },
        children: (Se, Ze) => {
          var De = G0(), Xe = f(De);
          {
            let ot = /* @__PURE__ */ q(() => s()?.stacking), Pt = /* @__PURE__ */ q(() => !h() && u() !== null && u() === d());
            Vd(Xe, {
              get stacking() {
                return c();
              },
              get offered() {
                return e(ot);
              },
              get selected() {
                return b();
              },
              get none() {
                return e(Pt);
              },
              get onstack() {
                return E();
              }
            });
          }
          _(Se, De);
        },
        $$slots: { default: !0 }
      });
    }, kt = (ye) => {
      Vr(ye, {
        label: "Keep on this phone",
        get from() {
          return e(de);
        },
        children: (Se, Ze) => {
          var De = V0(), Xe = v(Ye(De), 2);
          g0(Xe, {
            get keeping() {
              return Y();
            },
            get onkeep() {
              return ee();
            },
            get onlook() {
              return X();
            },
            get onallow() {
              return ke();
            },
            get onupdate() {
              return Te();
            }
          }), _(Se, De);
        },
        $$slots: { default: !0 }
      });
    }, Gt = (ye) => {
      Vr(ye, {
        label: "Who is not in these photos",
        get from() {
          return e(de);
        },
        children: (Se, Ze) => {
          Xd(Se, {
            get people() {
              return ne().all;
            },
            get disabled() {
              return se();
            },
            onnot: (De) => {
              p(ce, ""), J()(De);
            }
          });
        },
        $$slots: { default: !0 }
      });
    }, nn = (ye) => {
      Vr(ye, {
        label: "Zoom",
        get from() {
          return e(de);
        },
        slim: !0,
        children: (Se, Ze) => {
          w0(Se, {
            get size() {
              return t.size;
            },
            get onzoom() {
              return T();
            }
          });
        },
        $$slots: { default: !0 }
      });
    };
    U(Mt, (ye) => {
      e(ce) === "filters" ? ye(Ce) : e(ce) === "sort" ? ye(ft, 1) : e(ce) === "mix" && S() ? ye(Ft, 2) : e(ce) === "stacks" ? ye(Rt, 3) : e(ce) === "keep" && Y() ? ye(kt, 4) : e(ce) === "who" && ne().all.length ? ye(Gt, 5) : e(ce) === "zoom" && ye(nn, 6);
    });
  }
  N(
    (ye, Se) => {
      At = Ke(ht, 1, "title svelte-cmxzsd", null, At, { three: K() && Y() && !w() }), ve(le, "aria-busy", h()), ae = Ke(le, 1, "svelte-cmxzsd", null, ae, { loading: h() }), C(Ae, ye), C(ct, Se), je = Ke(be, 1, "glass pill svelte-cmxzsd", null, je, { picking: e(Fe) });
    },
    [
      () => w() ? _r(w().day, "short") : e(ue) === null ? "Photos" : Pe(e(ue), "photo"),
      () => [
        tr && `Viewing as ${tr}`,
        w() ? e(ue) !== null && Pe(e(ue), "photo") : e(wt),
        e(me) > 0 && Pe(e(me), "stack")
      ].filter(Boolean).join(" · ")
    ]
  ), _(n, rt), jt();
}
Ht(["click"]);
const go = 12, af = (n, t, a) => ({ name: "AES-GCM", iv: n, additionalData: new TextEncoder().encode(`${t}/${a}`) });
async function Z0(n, t, a, r) {
  const s = crypto.getRandomValues(new Uint8Array(go)), o = new Uint8Array(await crypto.subtle.encrypt(af(s, t, a), n, r)), l = new Uint8Array(go + o.length);
  return l.set(s), l.set(o, go), l;
}
async function Q0(n, t, a, r) {
  return crypto.subtle.decrypt(af(new Uint8Array(r, 0, go), t, a), n, new Uint8Array(r, go));
}
const Xi = "index.json", $0 = /^(sealed|pictures)-(\d+|full)$/, kl = () => navigator.storage.getDirectory(), Ji = (n, t) => `${t ? "pictures" : "sealed"}-${Ao(n)}`;
async function Zi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (
    const a of
    /** @type {any} */
    (await kl()).keys()
  ) {
    const [, r, s] = $0.exec(a) ?? [];
    n.includes(r) && t.add(Rd(s));
  }
  return [...t];
}
const rf = () => Zi(["sealed", "pictures"]), sf = () => Zi(["pictures"]);
async function gi(n, { create: t = !1, plain: a = !1 } = {}) {
  const r = await (await kl()).getDirectoryHandle(Ji(n, a), { create: t });
  let s = [];
  try {
    s = JSON.parse(await (await (await r.getFileHandle(Xi)).getFile()).text());
  } catch (o) {
    if (o.name !== "NotFoundError" && !(o instanceof SyntaxError)) throw o;
  }
  return { folder: r, packs: s };
}
async function of(n) {
  (await sf()).includes(n) && await (await kl()).removeEntry(Ji(n, !0), { recursive: !0 });
}
async function lf(n) {
  await of(n), (await Zi(["sealed"])).includes(n) && await (await kl()).removeEntry(Ji(n, !1), { recursive: !0 });
}
class zs extends Error {
}
async function cf(n, t, a) {
  try {
    const r = await (await n.getFileHandle(t, { create: !0 })).createWritable();
    await r.write(a), await r.close();
  } catch (r) {
    throw new zs("could not be written", { cause: r });
  }
}
let ew = 0;
async function uf(n, t, a, r) {
  const s = await Promise.all(r.map(({ s: l, bytes: i }) => Z0(t, Ao(a), l, i))), o = `${Date.now().toString(36)}-${ew++}`;
  try {
    await cf(n, o, new Blob(s));
  } catch (l) {
    throw await n.removeEntry(o).catch(() => {
    }), l;
  }
  return { name: o, ids: r.map(({ s: l }) => l), sizes: s.map((l) => l.length) };
}
async function tw(n, { name: t, ids: a, sizes: r }) {
  const s = new Uint8Array(await (await (await n.getFileHandle(t)).getFile()).arrayBuffer());
  let o = 0;
  const l = a.map((i, c) => ({ s: i, bytes: s.subarray(o, o += r[c]) }));
  return o === s.length ? l : null;
}
async function nw(n, t, a, r) {
  const s = r.length > 1 ? [r[0], r[r.length - 1]] : r;
  for (const { name: o, ids: l, sizes: i } of s) {
    const c = await (await (await n.getFileHandle(o)).getFile()).slice(0, i[0]).arrayBuffer();
    if (await Q0(t, Ao(a), l[0], c).then(() => !0, () => !1)) return !0;
  }
  return !s.length;
}
const df = (n, t) => cf(n, Xi, JSON.stringify(t));
async function pi(n) {
  const t = /* @__PURE__ */ new Set();
  for await (const a of n.keys()) a !== Xi && t.add(a);
  return t;
}
async function Go(n, t) {
  for (const a of t) await n.removeEntry(a);
}
const aw = {
  goesOn: !0,
  can: () => !0,
  app: () => Un.version?.() ?? 1,
  // which the first does not say
  updates: () => Un.updates?.() ?? null,
  allow: () => Un.allow?.(),
  update: () => Un.update?.(),
  byItself: () => !!Un.update,
  level: () => Rd(Un.level()),
  choose: (n) => Un.keep(Ao(n)),
  lock: () => Un.lock(),
  /** A later one sees to this itself. The first shows what it kept for the owner to whoever is signed in. */
  signedIn(n) {
    !Un.version && n && this.level() && Un.keep("0");
  },
  /** It says how far it is with `photosapp`, as `{state, done, total}`, and `{updating}` of `update`. */
  follow(n) {
    window.addEventListener("photosapp", (t) => n(
      /** @type {CustomEvent} */
      t.detail
    )), n(JSON.parse(Un.told()));
  },
  async settle() {
    Un.sync();
    for (const n of await rf()) await lf(n);
    return null;
  }
};
function rw(n) {
  const t = [];
  for (let a = 0; a + 4 <= n.length; ) {
    const r = n[a] * 16777216 + n[a + 1] * 65536 + n[a + 2] * 256 + n[a + 3];
    a += 4, t.push(r && a + r <= n.length ? [a, a + r] : null), a += r;
  }
  return t;
}
const ff = "photos.keep", sw = 4, vf = 3e3, hf = 3e7, Nl = () => Math.max(0, Number(localStorage.getItem(ff)) || 0), ll = () => navigator.serviceWorker.controller?.postMessage({ kept: !0 });
async function mi({ folder: n, packs: t }) {
  await df(n, t), ll();
}
async function ow({ edge: n, size: t, list: a }, r, s) {
  const o = await fetch(`/many/${Ao(n)}/${a.join(",")}`, { signal: s });
  if (!o.ok) throw new Error(`/many ${o.status}`);
  const l = new Uint8Array(await o.arrayBuffer()), i = rw(l);
  if (i.length !== a.length) throw new Error("/many was cut short");
  const c = i.flatMap((u, d) => u ? [{ s: a[d], bytes: l.subarray(...u) }] : []);
  !c.length || s.aborted || t.packs.push(await uf(t.folder, r, n, c));
}
const Il = (n) => n.reduce((t, a) => t + a, 0);
async function gf(n, t) {
  const a = new AbortController(), r = AbortSignal.any([n, a.signal]);
  let s = null;
  const o = (l) => {
    s ??= l, a.abort();
  };
  return await Promise.all(Array.from({ length: sw }, () => t(r).catch(o))), s;
}
async function lw(n, t, a) {
  const r = [];
  for (const i of await sf()) {
    const { folder: c, packs: u } = await gi(i, { plain: !0 }), d = await pi(c);
    r.push({ edge: i, folder: c, packs: u.filter(({ name: g }) => d.has(g)) });
  }
  if (!r.length) return;
  const s = Il(r.flatMap(({ packs: i }) => i.flatMap(({ sizes: c }) => c)));
  let o = 0;
  a({ state: "sealing", done: o, total: s });
  const l = s > hf ? await pf() : null;
  try {
    for (const { edge: i, folder: c, packs: u } of r) {
      const d = await gi(i, { create: !0 }), g = await pi(d.folder);
      d.packs = d.packs.filter(({ name: S }) => g.delete(S)), await Go(d.folder, g);
      const h = new Set(d.packs.flatMap(({ ids: S }) => S)), w = [];
      let x = performance.now();
      const b = async () => {
        for (let S = !1; ; S = !0) {
          const A = w.splice(0);
          try {
            await mi(d), await Go(c, A.map(({ pack: z }) => z.name));
          } catch (z) {
            const I = A.pop();
            if (!(z instanceof zs) || !I) throw z;
            if (w.unshift(...A), u.push(I.pack), o -= Il(I.pack.sizes), !I.sealed) continue;
            d.packs.splice(d.packs.indexOf(I.sealed), 1), await Go(d.folder, [I.sealed.name]);
            continue;
          }
          if (S && !A.length) throw new zs("no room for a pack and the index");
          return A.length;
        }
      };
      let m = Promise.resolve(0);
      const y = () => (x = performance.now(), m = m.catch(() => 0).then(b));
      for (; ; ) {
        const S = await gf(t, async (z) => {
          for (let I; !z.aborted && (I = u.shift()); ) {
            try {
              const E = I.ids.every((D) => h.has(D)) ? null : await tw(c, I), T = E && await uf(d.folder, n, i, E);
              T && d.packs.push(T), w.push({ pack: I, sealed: T });
            } catch (E) {
              throw u.push(I), E;
            }
            o += Il(I.sizes), a({ done: o }), performance.now() - x > vf && await y();
          }
        }), A = await y();
        if (t.aborted) return;
        if (!S && !u.length) break;
        if (S && !(S instanceof zs)) throw S;
        if (!A) throw S ?? new zs("no room for the index");
      }
      await of(i);
    }
  } finally {
    l?.release().catch(() => {
    });
  }
  ll();
}
async function pf() {
  try {
    return await navigator.wakeLock?.request("screen");
  } catch {
    return null;
  }
}
const iw = {
  goesOn: !1,
  needsKey: !0,
  can: () => "createWritable" in (window.FileSystemFileHandle?.prototype ?? {}),
  level: Nl,
  app: () => /Android/.test(navigator.userAgent) ? 0 : 1 / 0,
  choose(n) {
    localStorage.setItem(ff, String(n)), n && navigator.storage?.persist?.();
  },
  async settle({ signal: n, key: t, read: a, show: r, again: s, wifi: o }) {
    const l = Nl();
    for (const g of await rf()) g > l && await lf(g);
    if (ll(), !l)
      return r({ state: "", done: 0, total: 0 }), null;
    if (!t) throw new Error("no key");
    if (await lw(t, n, r), n.aborted) return null;
    const i = await a(n), c = [];
    let u = 0, d = 0;
    for (const { edge: g, bytes: h, photos: w } of i) {
      if (g > l || !w.length) continue;
      const { folder: x, packs: b } = await gi(g, { create: !0 }), m = await pi(x);
      let y = b.filter(({ name: E }) => m.has(E));
      await nw(x, t, g, y) || (y = []);
      const { good: S, missing: A } = Yh(w, y);
      for (const { name: E } of S) m.delete(E);
      await Go(x, m), S.length < b.length && await df(x, S);
      const z = { folder: x, packs: S }, I = h / w.length;
      d += h, u += I * (w.length - A.length);
      for (const E of Wh(A, Uh(g))) c.push({ size: z, edge: g, list: E, each: I });
    }
    return ll(), n.aborted || (r({ done: u, total: d, state: c.length ? "working" : "kept" }), !c.length) ? null : async (g) => {
      const h = new Set(c.map(({ size: x }) => x)), w = d - u > hf ? await pf() : null;
      try {
        await g();
        let x = performance.now();
        const b = await gf(n, async (m) => {
          for (let y; !m.aborted && (y = c.shift()); ) {
            if (o(), Nl() !== l) return void s();
            await ow(y, t, m), u += y.each * y.list.length, m.aborted || r({ done: u }), !(performance.now() - x < vf) && (x = performance.now(), await mi(y.size));
          }
        });
        for (const m of h) await mi(m).catch(() => {
        });
        if (b) throw b;
      } finally {
        w?.release().catch(() => {
        });
      }
      n.aborted || r({ state: "kept", done: d });
    };
  }
}, pn = Un ? aw : iw, No = "photos.keep.views", Kc = "photos.app.asked", cw = 3e4, uw = 5 * 6e4, dw = () => "serviceWorker" in navigator && "caches" in window && pn.can();
class Dl extends Error {
}
function fw({ onState: n, onSaid: t, views: a }) {
  const r = { level: pn.level(), offers: null, app: 0, latest: 0, updates: null, updating: "", byItself: !1, asks: !1, state: "", done: 0, total: 0, closed: pn.goesOn, sealed: !pn.goesOn || pn.app() > 2 };
  let s = new AbortController(), o = Promise.resolve(), l = null, i = 0, c = 0, u = !1, d = 0;
  const g = (P) => {
    Object.assign(r, P), n({ ...r });
  }, h = pn.follow ? () => {
  } : g, w = () => (
    /** @type {any} */
    navigator.connection?.type === "cellular"
  ), x = () => {
    if (w()) throw new Dl();
  }, b = () => navigator.serviceWorker.controller;
  function m() {
    return new Promise((P) => {
      const { port1: F, port2: B } = new MessageChannel();
      F.onmessage = ({ data: Q }) => P(Q), b().postMessage({ ask: "check", key: !!(pn.needsKey && pn.level()) }, [B]);
    });
  }
  async function y() {
    if (!b()) return;
    i = Date.now();
    const P = await m();
    if (t(P), !P.signedOut) {
      if (pn.signedIn?.(P.who), !P.offline)
        return P.who === "" && pn.updates?.() === !1 && !localStorage.getItem(Kc) && g({ asks: !0 }), l = P.key ?? null, E(P.mark);
      i = 0, pn.level() && r.state !== "kept" && h({ state: "offline" });
    }
  }
  async function S(P) {
    const F = await fetch("/api/pictures", { signal: P });
    if (!F.ok) throw new Error(`/api/pictures ${F.status}`);
    const B = await F.json(), Q = Kh(B);
    return d = B.app?.version ?? 0, g({ offers: Gh(Q) }), z(), Q;
  }
  function A() {
    localStorage.setItem(Kc, "1"), g({ asks: !1 });
  }
  function z() {
    if (!d) return;
    const P = d > pn.app();
    g({
      app: P ? d : 0,
      latest: P || !pn.update ? 0 : pn.app(),
      updates: pn.updates?.() ?? null,
      byItself: pn.byItself?.() ?? !1
    });
  }
  async function I() {
    z();
    const P = await fetch("/api/mark", { cache: "no-store" });
    P.ok && (d = (await P.json()).app ?? d, z());
  }
  function E(P = null) {
    s.abort(), s = new AbortController(), clearTimeout(c);
    const { signal: F } = s;
    u = !1;
    const B = () => navigator.locks.request("keep", { signal: F }, () => T(F, P));
    return o = o.then(B).catch((Q) => {
      if (F.aborted) return;
      const ne = Q instanceof zs;
      u = Q instanceof Dl, h({ state: ne ? "full" : u ? "wifi" : "offline" }), !ne && !u && (c = setTimeout(() => E(P), cw));
    }), o;
  }
  async function T(P, F) {
    if (P.aborted) return;
    const B = pn.level();
    g({ level: B });
    const Q = await pn.settle({ signal: P, key: l, read: S, show: h, again: () => E(), wifi: x });
    if (!B || P.aborted) return;
    if (w()) {
      if (Q) throw new Dl();
      u = await j(F);
      return;
    }
    const ne = () => L(P, F);
    await (Q ? Q(ne) : ne());
  }
  const D = (P) => `${P} ${JSON.stringify(a().map((F) => F(null)))}`, j = async (P) => !!P && (localStorage.getItem(No) !== D(P) || !await caches.has(Bh(P)));
  async function L(P, F) {
    if (!await j(F)) return;
    localStorage.removeItem(No);
    const B = D(F);
    for (const Q of a())
      for (let ne = null; ; ) {
        x();
        const J = await fetch(Q(ne), { signal: P, priority: "low", headers: { [Hh]: "1" } });
        if (!J.ok) throw new Error(`the lists ${J.status}`);
        if (ne = (await J.json()).next, !ne) break;
      }
    localStorage.setItem(No, B);
  }
  const G = () => {
    document.hidden || (z(), navigator.onLine && (u || r.state === "offline" || r.state === "wifi" || Date.now() - i > uw) && y());
  };
  return {
    /** `install` is whether to have `sw.js` here, where it may not be yet. */
    async start(P) {
      pn.follow ? pn.follow(g) : g({}), navigator.serviceWorker.addEventListener("message", ({ data: F }) => F.news ? y() : t(F)), document.addEventListener("visibilitychange", G), window.addEventListener("online", G), navigator.connection?.addEventListener?.("change", G), navigator.serviceWorker.addEventListener("controllerchange", () => i && y()), P && await navigator.serviceWorker.register("/sw.js", { updateViaCache: "none" }), await navigator.serviceWorker.ready, b() || await new Promise((F) => navigator.serviceWorker.addEventListener("controllerchange", F, { once: !0 })), await y();
    },
    /** For the sizes, which are asked for when somebody looks. */
    look: () => (r.offers ? I() : S()).catch(() => {
    }),
    allow() {
      A(), pn.allow?.();
    },
    notNow: A,
    /** Gets the app there is, or a later one. The browser is given a link that needs no sign-in, as it may leave the
     * download to something that has none. The app opens it outside, where it is of another address than the page. */
    async update() {
      if (g({ updating: "working" }), pn.byItself?.()) return pn.update();
      try {
        const P = await fetch("/api/app", { cache: "no-store" });
        if (!P.ok) throw new Error(`/api/app ${P.status}`);
        const { path: F, outside: B } = await P.json();
        location.assign(`${pn.goesOn ? B : ""}${F}`), g({ updating: "" });
      } catch {
        g({ updating: "failed" });
      }
    },
    /** It may not have been read, so it is asked again. */
    away: () => g({ asks: !1 }),
    /** Keep this size and everything smaller, or 0 for nothing. */
    keep(P) {
      return pn.choose(P), localStorage.removeItem(No), g({ level: P }), h({ state: P ? "working" : "" }), b() && P ? y() : E();
    },
    /** After a sign-out that did not go through. */
    resume: y,
    /** Before signing out, so that nothing is put back meanwhile. Whether pictures stay here, which
     * they do if `sw.js` is there to lock them. */
    halt() {
      return s.abort(), l = null, navigator.onLine && pn.lock?.(), pn.level() > 0 && !!b();
    }
  };
}
const vw = [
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
], Gc = "That photo is no longer in the library.", Vc = "The file for that photo is not where it should be.", hw = {
  "/api/day 400": "That address does not name a day.",
  "/api/day 404": Gc,
  "/api/reveal 404": Gc,
  "/api/reveal 403": Vc,
  "/api/reveal 409": Vc
};
function gw(n, t = !1) {
  const a = String(n), [, r, s] = a.match(/(\/api\/[\w/-]+) (\d{3})/) ?? [];
  if (r) {
    const o = vw.find(([i]) => r.startsWith(i))?.[1] ?? "That did not work.";
    if (Number(s) < 500) return { text: hw[`${r} ${s}`] ?? o, again: !1 };
    const l = t && a.includes("503 (library)");
    return { text: t ? o : `${o} If it keeps happening, restart Photos.`, again: !0, soon: l };
  }
  return /failed to fetch|networkerror|load failed/i.test(a) ? { text: t ? "The site could not be reached. Check your connection." : "Photos has stopped answering. Start it again, then try again.", again: !0 } : { text: "That did not work.", again: !1 };
}
function pw(n) {
  const t = n - 1;
  return t * t * t + 1;
}
function mw(n, { from: t, to: a }, r = {}) {
  var { delay: s = 0, duration: o = (E) => Math.sqrt(E) * 120, easing: l = pw } = r, i = getComputedStyle(n), c = i.transform === "none" ? "" : i.transform, [u, d] = i.transformOrigin.split(" ").map(parseFloat);
  u /= n.clientWidth, d /= n.clientHeight;
  var g = ww(n), h = n.clientWidth / a.width / g, w = n.clientHeight / a.height / g, x = t.left + t.width * u, b = t.top + t.height * d, m = a.left + a.width * u, y = a.top + a.height * d, S = (x - m) * h, A = (b - y) * w, z = t.width / a.width, I = t.height / a.height;
  return {
    delay: s,
    duration: typeof o == "function" ? o(Math.sqrt(S * S + A * A)) : o,
    easing: l,
    css: (E, T) => {
      var D = T * S, j = T * A, L = E + T * z, G = E + T * I;
      return `transform: ${c} translate(${D}px, ${j}px) scale(${L}, ${G});`;
    }
  };
}
function ww(n) {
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
const _w = 0.92;
async function bw(n, t, a) {
  const r = await fetch(n, { signal: a });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`${r.status}`);
  const s = Number(r.headers.get("Content-Length")), o = [];
  let l = 0;
  for (const i = r.body.getReader(); ; ) {
    const { done: c, value: u } = await i.read();
    if (c) break;
    o.push(u), l += u.length, t(s ? Math.min(1, l / s) * _w : null);
  }
  return new Blob(o, { type: "image/avif" });
}
const yw = (n, t, a) => Math.max(n, t) > a ? { state: "full", pixels: n * t } : { state: "failed" }, kw = (n) => {
  const t = n / 1e6;
  return `${t < 9.95 ? Number(t.toFixed(1)) : Math.round(t)} MP`;
}, xw = (n, t) => !n?.saveData && (n?.type ? ["wifi", "ethernet"].includes(n.type) : t);
var Sw = /* @__PURE__ */ ta('<circle class="done svelte-90l7ri" cx="9" cy="9" r="7"></circle>'), Mw = /* @__PURE__ */ ta('<path class="check svelte-90l7ri" pathLength="1" d="m6 9.2 2.1 2.1 4-4.4"></path>'), Ew = /* @__PURE__ */ ta('<path d="M9 5.6v4M9 12.1v.1"></path>'), Tw = /* @__PURE__ */ M('<span class="n svelte-90l7ri"> </span>'), Aw = /* @__PURE__ */ M('<svg viewBox="0 0 18 18" aria-hidden="true"><circle class="track svelte-90l7ri" cx="9" cy="9" r="7"></circle><!><!><!></svg> <span> </span> <!>', 1), Rw = /* @__PURE__ */ M('<div class="corner svelte-90l7ri"><div role="status"><!></div></div>');
function Pw(n, t) {
  Dt(t, !0);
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
  var g = Rw();
  let h;
  var w = f(g);
  let x;
  var b = f(w);
  {
    var m = (y) => {
      var S = Aw(), A = Ye(S);
      let z;
      var I = v(f(A));
      {
        var E = (Q) => {
          var ne = Sw();
          ve(ne, "stroke-dasharray", c);
          let J;
          N(() => J = Xt(ne, "", J, {
            "stroke-dashoffset": c * (1 - (e(u) ? 1 : r() ?? 0.25))
          })), _(Q, ne);
        };
        U(I, (Q) => {
          a() !== "failed" && Q(E);
        });
      }
      var T = v(I);
      {
        var D = (Q) => {
          var ne = Mw();
          _(Q, ne);
        };
        U(T, (Q) => {
          e(u) && Q(D);
        });
      }
      var j = v(T);
      {
        var L = (Q) => {
          var ne = Ew();
          _(Q, ne);
        };
        U(j, (Q) => {
          a() === "failed" && Q(L);
        });
      }
      var G = v(A, 2), P = f(G), F = v(G, 2);
      {
        var B = (Q) => {
          var ne = Tw(), J = f(ne);
          N((se) => C(J, se), [() => kw(s())]), _(Q, ne);
        };
        U(F, (Q) => {
          a() === "full" && Q(B);
        });
      }
      N(() => {
        z = Ke(A, 0, "svelte-90l7ri", null, z, { spins: a() === "loading" && r() === null }), C(P, e(d));
      }), _(y, S);
    };
    U(b, (y) => {
      o() && y(m);
    });
  }
  On(w, (y) => Ln?.(y)), N(() => {
    h = Xt(g, "", h, {
      transform: `translate(${l().x ?? ""}px, ${l().y ?? ""}px) scale(${1 / i()})`
    }), x = Ke(w, 1, "glass detail svelte-90l7ri", null, x, { shown: o(), here: e(u) });
  }), _(n, g), jt();
}
function zw(n) {
  const t = n.reduce((a, r) => r.shas.length > a.shas.length ? r : a);
  return { action: "join", photos: n.flatMap((a) => a.shas), stack: t.key };
}
function Ow(n, t) {
  const a = n.filter((r) => r.id !== t.id).map((r) => r.s);
  return { action: "cover", photos: [t.s], over: a };
}
function Lw(n) {
  return { action: "remove", photos: [n.s] };
}
function Cw(n, t = []) {
  return { action: "reset", photos: [...n.map((a) => a.s), ...t] };
}
function Nw(n) {
  return n?.endsWith("-alone") ?? !1;
}
const Iw = 25;
function Xc(n, t, a) {
  const r = [];
  let s = 1 / 0;
  for (const o of n) {
    const l = yl(o) * a;
    s + Nn + l > t && (r.push([]), s = -Nn), r.at(-1).push(l), s += Nn + l;
  }
  return r;
}
function Jc(n, t, a) {
  if (!n.length || t <= 0 || a <= 0)
    return n.map(() => ({ x: 0, y: 0, w: 0, h: 0 }));
  let r = 0, s = Math.min(a, t / Math.max(...n.map(yl)));
  const o = (d) => {
    const g = Xc(n, t, d).length;
    return g * d + Nn * (g - 1) <= a;
  };
  o(s) && (r = s);
  for (let d = 0; d < Iw && r < s; d++) {
    const g = (r + s) / 2;
    o(g) ? r = g : s = g;
  }
  const l = Xc(n, t, r), i = (d) => d.reduce((g, h) => g + h, 0) + Nn * (d.length - 1), c = (t - Math.max(...l.map(i))) / 2, u = (a - l.length * r - Nn * (l.length - 1)) / 2;
  return l.flatMap((d, g) => {
    let h = c;
    return d.map((w) => {
      const x = {
        x: Math.round(h),
        y: Math.round(u + g * (r + Nn)),
        w: Math.round(w),
        h: Math.round(r)
      };
      return h += w + Nn, x;
    });
  });
}
function Zc(n, t) {
  if (!n || !t.w || !t.h) return null;
  const a = n.x + n.w / 2 - (t.x + t.w / 2), r = n.y + n.h / 2 - (t.y + t.h / 2);
  return `translate(${a}px, ${r}px) scale(${n.w / t.w}, ${n.h / t.h})`;
}
function Dw(n, t) {
  if (!t || n.length < 2) return -1;
  const a = n.findIndex((r) => r.id === t.id);
  return a >= 0 ? a : Math.min(t.at, n.length - 1);
}
const Zr = { scale: 1, x: 0, y: 0 }, jw = 8, Fw = 2, Bw = 2e-3, Hw = 0.01, qw = 33, Uw = (n, t, a) => Math.max(jw, Fw * t / (Math.max(n.w, n.h, 1) * a)), Ww = 2.5, Yw = ({ deltaY: n, deltaMode: t, ctrlKey: a }) => Math.exp(-n * (t === 1 ? qw : 1) * (a && Math.abs(n) < 50 ? Hw : Bw));
function Qc(n, t, a, r) {
  const s = Math.max(0, (t - a) / 2);
  return Math.min(Math.max(n, Math.min(0, -s - r)), Math.max(0, s - r));
}
function uo(n, t, a, r, s) {
  return n.scale <= 1 ? Zr : {
    scale: n.scale,
    x: Qc(n.x + t, r.w * n.scale, s.w, r.x + r.w / 2 - s.w / 2),
    y: Qc(n.y + a, r.h * n.scale, s.h, r.y + r.h / 2 - s.h / 2)
  };
}
function Kw(n, t, a, r, s, o) {
  const l = Math.min(Math.max(n.scale * t, 1), o), i = l / n.scale, c = a.x - (r.x + r.w / 2), u = a.y - (r.y + r.h / 2);
  return uo({ ...n, scale: l }, (c - n.x) * (1 - i), (u - n.y) * (1 - i), r, s);
}
const Gw = 8, Vw = 300, Xw = 40, Jw = 60;
function Zw({ onpinch: n, onpan: t, onthrow: a, ontap: r }) {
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
      if (Math.hypot(m - l.x, y - l.y) < Gw) return;
      i = !0, o = d(), c.at = S;
      return;
    }
    const A = d(), [z, I] = [A.x - o.x, A.y - o.y];
    if (s.size > 1) n(A.gap / o.gap, o, z, I);
    else {
      const E = Math.max(1, S - c.at);
      c = { x: c.x * 0.3 + z / E * 0.7, y: c.y * 0.3 + I / E * 0.7, at: S }, t(z, I);
    }
    o = A;
  }
  function w({ pointerId: b, clientX: m, clientY: y, timeStamp: S }) {
    if (!s.delete(b)) return;
    if (o = d(), s.size) {
      c = { x: 0, y: 0, at: S };
      return;
    }
    if (i) {
      S - c.at < Jw && (c.x || c.y) && a(c.x, c.y);
      return;
    }
    const A = u !== null && S - u.at < Vw && Math.hypot(m - u.x, y - u.y) < Xw;
    u = A ? null : { x: m, y, at: S }, r({ x: m, y }, A);
  }
  function x({ pointerId: b }) {
    s.delete(b), i = !0, o = d();
  }
  return { down: g, move: h, up: w, cancel: x, moved: () => i };
}
const jl = (n) => {
  var t = Qw();
  _(n, t);
};
var Qw = /* @__PURE__ */ ta('<svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="m12 4 2.4 5 5.6.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.6-.8z"></path></svg>'), $w = /* @__PURE__ */ M('<img class="full svelte-5g1i2z" alt="" draggable="false" decoding="async"/>'), e_ = /* @__PURE__ */ M('<img class="thumb svelte-5g1i2z" alt="" draggable="false" fetchpriority="high"/> <img alt="" draggable="false"/> <!>', 1), t_ = /* @__PURE__ */ M('<button class="picture svelte-5g1i2z" type="button"><!></button>'), n_ = /* @__PURE__ */ M('<div class="picture svelte-5g1i2z"><!></div>'), a_ = /* @__PURE__ */ M('<span class="is svelte-5g1i2z" title="Cover"><!><span class="svelte-5g1i2z">Cover</span></span>'), r_ = /* @__PURE__ */ M('<button type="button" title="Make cover" aria-label="Make cover" class="svelte-5g1i2z"><!><span class="svelte-5g1i2z">Make cover</span></button>'), s_ = /* @__PURE__ */ M('<div><!> <button type="button" title="Take out of stack" aria-label="Take out of stack" class="svelte-5g1i2z"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M7 7l10 10M17 7 7 17"></path></svg> <span class="svelte-5g1i2z">Take out</span></button></div>'), o_ = /* @__PURE__ */ M("<div><!> <!></div>"), l_ = /* @__PURE__ */ M('<span class="count svelte-5g1i2z" aria-live="polite"> </span>'), i_ = /* @__PURE__ */ M('<button type="button"><!> </button> <button type="button" class="svelte-5g1i2z"> </button>', 1), c_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Same day<span class="n svelte-5g1i2z"> </span></button>'), u_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z">Show in folder</button>'), d_ = /* @__PURE__ */ M('<button type="button" class="svelte-5g1i2z"> </button>'), f_ = /* @__PURE__ */ M('<button class="reset svelte-5g1i2z" type="button"> </button>'), v_ = /* @__PURE__ */ M('<div role="dialog" aria-modal="true" tabindex="-1"><div></div> <div><!> <span class="when svelte-5g1i2z"> </span> <!> <!> <!> <!></div> <!> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M14.5 5 7.5 12l7 7"></path></svg></button></div> <div><button class="glass puck svelte-5g1i2z" type="button"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M9.5 5l7 7-7 7"></path></svg></button></div> <div class="lane close svelte-5g1i2z"><button class="glass puck svelte-5g1i2z" type="button" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-5g1i2z"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"></path></svg></button></div></div>');
function h_(n, t) {
  Dt(t, !0);
  const a = (oe, Oe = Qt, We = Qt, St = Qt) => {
    var Ot = e_(), Zt = Ye(Ot), dn = v(Zt, 2);
    let Jn;
    var Fa = v(dn, 2);
    {
      var Gr = (ha) => {
        var xn = $w();
        N(() => ve(xn, "src", e(Je))), Ct("load", xn, (En) => {
          const In = (
            /** @type {HTMLImageElement} */
            En.currentTarget
          );
          In.classList.add("loaded"), p(te, Math.max(In.naturalWidth, In.naturalHeight), !0), p(me, yw(In.naturalWidth, In.naturalHeight, zd));
        }), Ct("error", xn, je), _(ha, xn);
      };
      U(Fa, (ha) => {
        Oe().id === e(ue) && e(Je) && e(tt) === e(ue) && ha(Gr);
      });
    }
    N(
      (ha, xn, En) => {
        ve(Zt, "src", ha), ve(Zt, "decoding", _n && !St() ? "async" : "sync"), ve(dn, "src", xn), ve(dn, "decoding", e(K) >= 0 ? "sync" : "async"), Jn = Ke(dn, 1, "svelte-5g1i2z", null, Jn, En);
      },
      [
        () => Rs(Oe().s),
        () => tl(Oe().s, Math.max(We().w, We().h) * devicePixelRatio),
        () => ({ loaded: e(Q).has(Oe().id) })
      ]
    ), Ct("load", dn, () => p(Q, new Set(e(Q)).add(Oe().id), !0)), _(oe, Ot);
  };
  let r = re(t, "frames", 19, () => []), s = re(t, "cover", 3, null), o = re(t, "origin", 3, null), l = re(t, "prints", 19, () => /* @__PURE__ */ new Map()), i = re(t, "caption", 3, async () => null), c = re(t, "onsameday", 3, null), u = re(t, "name", 3, null), d = re(t, "onfix", 3, () => {
  }), g = re(t, "fixing", 3, !1), h = re(t, "still", 3, !1), w = re(t, "back", 3, !1), x = re(t, "forward", 3, !1), b = re(t, "onstep", 3, () => {
  }), m = re(t, "onreveal", 3, null), y = re(t, "ontakeout", 3, null), S = re(t, "seeingOut", 3, !1), A = re(t, "onclose", 3, () => {
  }), z = /* @__PURE__ */ Z(qt(document.documentElement.clientWidth)), I = /* @__PURE__ */ Z(qt(document.documentElement.clientHeight));
  const E = 84, T = 44, D = /* @__PURE__ */ q(() => e(z) < 640), j = /* @__PURE__ */ q(() => e(D) ? 64 : 28), L = /* @__PURE__ */ q(() => e(D) ? 12 : 72), G = /* @__PURE__ */ q(() => r().length > 1), P = /* @__PURE__ */ q(() => e(G) ? `${r().length} photos in this stack` : "One photo"), F = /* @__PURE__ */ q(() => r().findIndex((oe) => oe.id === s()));
  let B = /* @__PURE__ */ Z(null), Q = /* @__PURE__ */ Z(qt(/* @__PURE__ */ new Set()));
  const ne = /* @__PURE__ */ q(() => Math.max(0, e(z) - e(L) * 2)), J = /* @__PURE__ */ q(() => Math.max(0, e(I) - e(j) - E)), se = /* @__PURE__ */ q(() => Jc(r(), e(ne), e(J)));
  let he = /* @__PURE__ */ Z(null);
  const K = /* @__PURE__ */ q(() => Dw(r(), e(he))), Y = /* @__PURE__ */ q(() => e(se).map((oe, Oe) => Oe === e(K) ? Jc([r()[Oe]], e(ne), e(J))[0] : oe)), ee = /* @__PURE__ */ q(() => e(K) >= 0 ? `${e(K) + 1} of ${r().length}` : `${r().length} photos`), X = /* @__PURE__ */ q(() => r()[e(K) >= 0 ? e(K) : Math.max(0, e(F))]), ke = 200, Te = 500, ce = /* @__PURE__ */ q(() => e(G) ? e(K) : 0);
  let de = /* @__PURE__ */ Z(Zr), we = /* @__PURE__ */ Z(
    1
    // the browser's own zoom, of the whole page: a touchpad's, or from before this opened
  ), Be = /* @__PURE__ */ Z(
    { x: 0, y: 0 }
    // and where in the page that is, which a finger moves
  ), te = /* @__PURE__ */ Z(
    0
    // the longer side of the photograph at its own size, once it is here
  ), pe = /* @__PURE__ */ Z(
    null
    // the drag: `{x, y}` where the pointer was, and whether it has `gone` anywhere
  ), ue = /* @__PURE__ */ Z(null), me = /* @__PURE__ */ Z(
    { state: null }
    // what has become of that one, for `Detail`
  ), Je = /* @__PURE__ */ Z(null), tt = /* @__PURE__ */ Z(
    null
    // and the frame it is drawn in: decoding it is work, so not before it shows
  );
  const Fe = /* @__PURE__ */ q(() => ({ w: e(z), h: e(I) })), Pe = (oe) => ({
    ...e(Y)[oe],
    x: e(Y)[oe].x + e(L),
    y: e(Y)[oe].y + e(j)
  });
  function $e(oe) {
    e(ce) < 0 || e(_t) || (oe.preventDefault(), !e(pe) && (ye(), Vt(), Ee(Yw(oe), { x: oe.clientX, y: oe.clientY })));
  }
  function Ee(oe, Oe) {
    const We = Pe(e(ce)), St = Uw(We, e(Le) === e(ue) ? e(te) : 0, devicePixelRatio);
    p(de, Kw(e(de), oe, Oe, We, e(Fe), St)), e(Le) === e(ue) && e(me).state === "failed" && performance.now() - be > gt && Ti($);
  }
  const Ve = 300, et = 300;
  let wt = 1, Ne = null, Qe = !1, ge = 0, xe = 0, Re = 0, He = !1, rt = !1, ht = /* @__PURE__ */ Z(
    !1
    // a double tap's change of size is seen to happen
  );
  const At = Zw({
    onpinch(oe, Oe, We, St) {
      if (e(_t) || e(we) > 1.01) return;
      if (e(ce) >= 0) {
        const dn = Pe(e(ce)), Jn = Ne && {
          x: dn.x + dn.w / 2 + e(de).x + Ne.x * dn.w * e(de).scale,
          y: dn.y + dn.h / 2 + e(de).y + Ne.y * dn.h * e(de).scale
        };
        Ee(oe, Jn ?? Oe), p(de, uo(e(de), We, St, dn, e(Fe)));
        return;
      }
      if (wt *= oe, wt < 1.06) return;
      const Ot = ut(Oe), Zt = Pe(Ot);
      Ne = {
        x: (Oe.x - Zt.x) / Zt.w - 0.5,
        y: (Oe.y - Zt.y) / Zt.h - 0.5
      }, De(Ot, !1);
    },
    onpan(oe, Oe) {
      e(ce) >= 0 && e(we) <= 1.01 && p(de, uo(e(de), oe, Oe, Pe(e(ce)), e(Fe)));
    },
    onthrow(oe, Oe) {
      if (e(ce) < 0 || e(de).scale <= 1 || Ft()) return;
      let We = performance.now();
      const St = (Ot) => {
        const Zt = Math.min(Math.max(Ot - We, 0), 32);
        if (We = Ot, Re = 0, e(ce) < 0 || e(_t)) return;
        const dn = e(de);
        if (p(de, uo(e(de), oe * Zt, Oe * Zt, Pe(e(ce)), e(Fe))), Zt && e(
          de
          // at its edge
        ).x === dn.x && e(de).y === dn.y) return;
        const Jn = Math.exp(-Zt / et);
        [oe, Oe] = [oe * Jn, Oe * Jn], Math.hypot(oe, Oe) > 0.03 && (Re = requestAnimationFrame(St));
      };
      Re = requestAnimationFrame(St);
    },
    ontap(oe, Oe) {
      if (Qe) return Tn();
      !Oe || e(ce) < 0 || e(_t) || e(we) > 1.01 || (ge = performance.now() + Ve, ye(), p(ht, !Ft()), e(de).scale > 1 ? p(de, Zr) : Ee(Ww, oe));
    }
  });
  function le() {
    cancelAnimationFrame(Re), Re = 0, clearTimeout(xe);
  }
  function ae(oe) {
    oe.target.closest(".lane, .actions, .tools") || (He = Re !== 0, le(), p(ht, !1), wt = 1, Ne = null, Qe = !oe.target.closest(".frame"), At.down(oe));
  }
  function Ae(oe) {
    if (oe.pointerType !== "touch") return qe();
    At.up(oe), (At.moved() || He) && (ge = performance.now() + Ve);
  }
  function Ie(oe, Oe) {
    performance.now() < ge || (oe !== e(K) ? De(oe, Oe.detail === 0) : rt && Oe.detail !== 0 ? (clearTimeout(xe), xe = setTimeout(() => e(K) >= 0 && !e(_t) && Xe(), Ve)) : Xe());
  }
  function ct(oe) {
    e(de).scale <= 1 || p(pe, { x: oe.clientX, y: oe.clientY, gone: !1 }, !0);
  }
  function bt(oe) {
    if (!e(pe)) return;
    const [Oe, We] = [oe.clientX - e(pe).x, oe.clientY - e(pe).y];
    !e(pe).gone && Math.hypot(Oe, We) < 4 || (p(de, uo(e(de), Oe, We, Pe(e(ce)), e(Fe))), p(pe, { x: oe.clientX, y: oe.clientY, gone: !0 }, !0));
  }
  function qe() {
    if (e(pe)?.gone) {
      const oe = (Oe) => Oe.stopPropagation();
      window.addEventListener("click", oe, { capture: !0, once: !0 }), setTimeout(() => window.removeEventListener("click", oe, { capture: !0 }));
    }
    p(pe, null);
  }
  const Le = /* @__PURE__ */ q(() => r()[e(ce)]?.id);
  Tt(() => {
    e(Le), p(de, Zr), p(pe, null), p(ht, !1), le(), bn(() => e(me).state) === "loading" && p(ue, null);
  });
  function ut({ x: oe, y: Oe }) {
    const We = (St) => {
      const Ot = Pe(St);
      return Math.hypot(Ot.x + Ot.w / 2 - oe, Ot.y + Ot.h / 2 - Oe);
    };
    return r().reduce((St, Ot, Zt) => We(Zt) < We(St) ? Zt : St, 0);
  }
  const vt = () => !_n || xw(
    /** @type {any} */
    navigator.connection,
    matchMedia("(pointer: fine)").matches
  ), xt = /* @__PURE__ */ q(() => {
    const oe = e(de).scale * e(we);
    if (e(_t) || oe <= 1.01 && (e(ce) < 0 || !vt())) return null;
    const { x: Oe, y: We } = e(Be), St = window.visualViewport, Ot = e(ce) < 0 ? ut({ x: Oe + St.width / 2, y: We + St.height / 2 }) : e(ce);
    return e(Y)[Ot] && Jh(Math.max(e(Y)[Ot].w, e(Y)[Ot].h) * devicePixelRatio * oe) ? r()[Ot].id : null;
  });
  Tt(() => {
    const oe = e(xt) ?? (e(ce) >= 0 && !e(_t) && vt() ? e(Le) : null);
    if (!oe) return;
    const Oe = setTimeout(() => p(ue, oe, !0), e(xt) ? ke : Te);
    return () => clearTimeout(Oe);
  }), Tt(() => {
    e(xt) && p(tt, e(xt), !0);
  });
  const gt = 1e3;
  let $ = /* @__PURE__ */ Z(0), be = 0;
  function je() {
    be = performance.now(), p(me, { state: "failed" });
  }
  Tt(() => {
    e($);
    const oe = e(ue), Oe = bn(() => r().find((Ot) => Ot.id === oe)?.s);
    if (p(te, 0), p(me, { state: null }), !Oe) return;
    const We = new AbortController();
    let St = null;
    return p(me, { state: "loading", share: null }), bw(Zh(Oe), (Ot) => !We.signal.aborted && p(me, { state: "loading", share: Ot }), We.signal).then((Ot) => {
      We.signal.aborted || (Ot ? p(Je, St = URL.createObjectURL(Ot), !0) : p(me, { state: "most" }));
    }).catch(() => We.signal.aborted || je()), () => {
      We.abort(), p(Je, null), St && URL.revokeObjectURL(St);
    };
  }), kn(() => {
    const oe = window.visualViewport, Oe = () => {
      e(we) !== oe.scale && Vt(), p(we, oe.scale, !0), p(Be, { x: oe.offsetLeft, y: oe.offsetTop });
    };
    Oe();
    for (const We of ["resize", "scroll"]) oe.addEventListener(We, Oe);
    return () => {
      for (const We of ["resize", "scroll"]) oe.removeEventListener(We, Oe);
    };
  });
  function nt(oe, Oe, We) {
    const St = oe.id === s() || We === e(K) ? o() : l().get(oe.id);
    return St ? Zc(
      {
        x: St.left - e(L),
        y: St.top - e(mt) - e(j),
        w: St.width,
        h: St.height
      },
      Oe
    ) : null;
  }
  let pt = window.scrollY, mt = /* @__PURE__ */ Z(0);
  Tt(() => {
    o(), pt = window.scrollY;
  });
  let it = /* @__PURE__ */ Z(null);
  const Mt = /* @__PURE__ */ q(() => e(X)?.id);
  Tt(() => {
    const oe = e(Mt);
    let Oe = !0;
    const We = setTimeout(
      async () => {
        const St = await i()(oe);
        Oe && p(it, St, !0);
      },
      90
    );
    return () => {
      Oe = !1, clearTimeout(We);
    };
  });
  const Ce = 220, ft = 110, Ft = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  let Rt = /* @__PURE__ */ Z(null), kt = null, Gt = 0;
  const nn = (oe) => e(B)?.querySelectorAll(".frame")[oe];
  function ye() {
    kt?.cancel(), kt = null, p(Rt, null);
  }
  async function Se(oe, Oe) {
    const We = e(B).querySelector(".frames").getBoundingClientRect(), St = nn(oe).getBoundingClientRect();
    if (ye(), p(he, Oe, !0), Ft() || (p(Rt, r()[oe].id, !0), await Dr(), !e(
      B
      // closed meanwhile
    ))) return;
    const Ot = {
      x: St.left - We.left,
      y: St.top - We.top,
      w: St.width,
      h: St.height
    }, Zt = nn(oe)?.animate({ transform: [Zc(Ot, e(Y)[oe]) ?? "none", "none"] }, {
      duration: Ce,
      easing: "cubic-bezier(0.22, 0.61, 0.36, 1)"
    });
    if (!Zt) return ye();
    kt = Zt, Zt.onfinish = () => kt === Zt && ye();
  }
  let Ze = !1;
  function De(oe, Oe) {
    e(_t) || (Ze = Oe, Se(oe, { id: r()[oe].id, at: oe }), e(B).focus({ preventScroll: !0 }));
  }
  async function Xe() {
    const oe = e(K);
    p(de, Zr), await Se(oe, null), Ze && e(B) && nn(oe)?.querySelector(".picture")?.focus({ preventScroll: !0 });
  }
  function ot(oe) {
    const Oe = e(K) + oe;
    Oe < 0 || Oe >= r().length || (ye(), p(he, { id: r()[Oe].id, at: Oe }, !0));
  }
  Tt(() => {
    e(K), r().length < 2 && p(he, null), Dr().then(() => {
      document.activeElement === document.body && e(B)?.focus({ preventScroll: !0 });
    });
  });
  const Pt = 1600;
  let Et = /* @__PURE__ */ Z(!1), Nt = 0;
  function Vt() {
    p(Et, !1), clearTimeout(Nt), Nt = setTimeout(() => p(Et, !0), Pt);
  }
  const zt = 220;
  let _t = /* @__PURE__ */ Z(!1), Bt = 0;
  const on = 2400, Mn = /* @__PURE__ */ q(() => e(me).state !== null && e(me).state !== "loading");
  let fn = /* @__PURE__ */ Z(!1);
  Tt(() => {
    if (!e(Mn)) return;
    p(fn, !0);
    const oe = setTimeout(() => p(fn, !1), on);
    return () => {
      clearTimeout(oe), p(fn, !1);
    };
  });
  const Bn = /* @__PURE__ */ q(() => e(me).state !== null && e(de).scale * e(we) > 1.01 && !e(_t) && (e(ce) < 0 || e(Le) === e(ue)) && (!e(Mn) || e(fn) || !e(Et)));
  function Tn() {
    e(_t) || (ye(), p(de, Zr), p(mt, window.scrollY - pt), p(_t, !0), Bt = setTimeout(A(), zt));
  }
  function Ut(oe, Oe = !1) {
    if (e(_t)) return;
    if (e(K) < 0) {
      b()(oe, Oe);
      return;
    }
    const We = performance.now();
    Oe && We - Gt < ft || (Gt = We, ot(oe));
  }
  function gn(oe) {
    const Oe = [...e(B).querySelectorAll("button:not(:disabled)")].filter((Ot) => Ot.checkVisibility({ visibilityProperty: !0 })), We = Oe.indexOf(document.activeElement), St = We >= 0 || document.activeElement === e(B);
    (oe.shiftKey ? We > 0 : St && We < Oe.length - 1) || (oe.preventDefault(), Oe.at(oe.shiftKey ? -1 : 0)?.focus());
  }
  function $t(oe) {
    if (!(oe.altKey || oe.ctrlKey || oe.metaKey)) {
      if (oe.key === "Tab") {
        gn(oe);
        return;
      }
      if (oe.key === "Escape") {
        e(de).scale > 1 ? p(de, Zr) : e(K) >= 0 && !e(_t) ? Xe() : Tn();
        return;
      }
      if ((oe.key === "Enter" || oe.key === " ") && oe.target === e(B)) {
        if (oe.preventDefault(), oe.repeat || !e(G)) return;
        e(K) >= 0 ? Xe() : De(Math.max(0, e(F)), !1);
        return;
      }
      oe.key !== "ArrowLeft" && oe.key !== "ArrowRight" || (oe.preventDefault(), Ut(oe.key === "ArrowLeft" ? -1 : 1, oe.repeat));
    }
  }
  function an(oe) {
    if (!(oe.button !== 0 || !e(B).contains(oe.target))) {
      if (rt = oe.pointerType === "touch", rt) return ae(oe);
      oe.target.closest(".frame.near") && ct(oe), oe.target.closest(".frame, .lane, .actions") || Tn();
    }
  }
  kn(() => qs(Tn)), Tt(() => e(K) >= 0 ? qs(() => !e(_t) && Xe()) : void 0), kn(() => (e(B)?.focus(), Vt(), () => {
    kt?.cancel(), le(), clearTimeout(Nt), clearTimeout(Bt);
  }));
  var Jt = v_();
  Ct("keydown", yn, $t), Ct("pointerdown", yn, an), Ct("pointermove", yn, (oe) => (Vt(), oe.pointerType === "touch" ? At.move(oe) : bt(oe))), Ct("pointerup", yn, Ae), Ct("pointercancel", yn, (oe) => (At.cancel(oe), qe()));
  let Vn, ua;
  var mn = f(Jt);
  let da, or;
  yt(mn, 31, r, (oe) => oe.id, (oe, Oe, We) => {
    var St = o_();
    let Ot, Zt;
    var dn = f(St);
    {
      var Jn = (xn) => {
        var En = t_(), In = f(En);
        a(In, () => e(Oe), () => e(Y)[e(We)], () => e(We) === e(F)), N(() => ve(En, "aria-label", e(We) === e(K) ? "Back to the whole stack" : `Enlarge photo ${e(We) + 1} of ${r().length}${e(We) === e(F) ? ", the cover" : ""}`)), V("click", En, (cr) => Ie(e(We), cr)), _(xn, En);
      }, Fa = (xn) => {
        var En = n_(), In = f(En);
        a(In, () => e(Oe), () => e(Y)[e(We)], () => !0), _(xn, En);
      };
      U(dn, (xn) => {
        e(G) ? xn(Jn) : xn(Fa, -1);
      });
    }
    var Gr = v(dn, 2);
    {
      var ha = (xn) => {
        var En = s_();
        let In;
        var cr = f(En);
        {
          var ws = (Ea) => {
            var k = a_(), R = f(k);
            jl(R), _(Ea, k);
          }, _s = (Ea) => {
            var k = r_(), R = f(k);
            jl(R), V("click", k, () => d()("cover", e(Oe))), _(Ea, k);
          };
          U(cr, (Ea) => {
            e(We) === e(F) ? Ea(ws) : Ea(_s, -1);
          });
        }
        var bs = v(cr, 2);
        N(() => In = Ke(En, 1, "tools svelte-5g1i2z", null, In, {
          small: e(Y)[e(We)].w < 264,
          tiny: e(Y)[e(We)].w < 130
        })), V("click", bs, () => d()("remove", e(Oe))), _(xn, En);
      };
      U(Gr, (xn) => {
        e(G) && u() && xn(ha);
      });
    }
    N(
      (xn, En) => {
        Ot = Ke(St, 1, "frame svelte-5g1i2z", null, Ot, xn), Zt = Xt(St, "", Zt, En);
      },
      [
        () => ({
          cover: e(We) === e(F),
          large: e(We) === e(K),
          top: e(Oe).id === e(Rt),
          near: e(We) === e(ce) && e(de).scale > 1,
          eased: e(We) === e(ce) && e(ht),
          held: e(We) === e(ce) && e(pe) !== null,
          flies: e(We) === e(F) || l().has(e(Oe).id) || e(_t) && e(We) === e(K)
        }),
        () => ({
          left: `${e(Y)[e(We)].x ?? ""}px`,
          top: `${e(Y)[e(We)].y ?? ""}px`,
          width: `${e(Y)[e(We)].w ?? ""}px`,
          height: `${e(Y)[e(We)].h ?? ""}px`,
          "--flight": nt(e(Oe), e(Y)[e(We)], e(We)),
          scale: e(We) === e(ce) && e(de).scale > 1 ? e(de).scale : null,
          translate: e(We) === e(ce) && e(de).scale > 1 ? `${e(de).x}px ${e(de).y}px` : null
        })
      ]
    ), ah(St, () => mw, () => ({ duration: e(K) >= 0 || Ft() ? 0 : 220 })), _(oe, St);
  });
  var Xn = v(mn, 2);
  let Ue;
  var fa = f(Xn);
  {
    var Mr = (oe) => {
      var Oe = l_(), We = f(Oe);
      N(() => C(We, e(ee))), _(oe, Oe);
    };
    U(fa, (oe) => {
      e(G) && oe(Mr);
    });
  }
  var Hr = v(fa, 2), qr = f(Hr), ja = v(Hr, 2);
  {
    var Ga = (oe) => {
      var Oe = i_(), We = Ye(Oe);
      let St;
      var Ot = f(We);
      jl(Ot);
      var Zt = v(Ot, 1, !0), dn = v(We, 2), Jn = f(dn);
      N(() => {
        St = Ke(We, 1, "crown svelte-5g1i2z", null, St, { on: e(K) === e(F) }), ve(We, "aria-disabled", e(K) === e(F)), C(Zt, e(K) === e(F) ? "Cover" : "Make cover"), C(Jn, e(D) ? "Take out" : "Take out of stack");
      }), V("click", We, () => e(K) !== e(F) && d()("cover", e(X))), V("click", dn, () => d()("remove", e(X))), _(oe, Oe);
    }, gs = (oe) => {
      var Oe = c_(), We = v(f(Oe)), St = f(We);
      N(
        (Ot) => {
          Oe.disabled = !e(it)?.day, C(St, Ot);
        },
        [() => e(it)?.day ? dt(e(it).count) : ""]
      ), V("click", Oe, () => c()(s())), _(oe, Oe);
    };
    U(ja, (oe) => {
      e(K) >= 0 && u() ? oe(Ga) : c() && oe(gs, 1);
    });
  }
  var xa = v(ja, 2);
  {
    var Js = (oe) => {
      var Oe = u_();
      N(() => ve(Oe, "title", e(G) && e(K) < 0 ? "Show the cover in its folder" : null)), V("click", Oe, () => m()(e(X))), _(oe, Oe);
    };
    U(xa, (oe) => {
      m() && !(e(D) && e(K) >= 0) && oe(Js);
    });
  }
  var Er = v(xa, 2);
  {
    var ps = (oe) => {
      var Oe = d_(), We = f(Oe);
      N(() => C(We, S() ? "Put back" : "Take out")), V("click", Oe, () => y()(e(X))), _(oe, Oe);
    };
    U(Er, (oe) => {
      y() && (!e(G) || e(K) >= 0) && oe(ps);
    });
  }
  var ms = v(Er, 2);
  {
    var lr = (oe) => {
      var Oe = f_(), We = f(Oe);
      N(() => C(We, e(G) ? "Reset stack" : "Put back in stack")), V("click", Oe, () => d()("reset")), _(oe, Oe);
    }, Ur = /* @__PURE__ */ q(() => e(K) < 0 && u() && (e(G) || Nw(u())));
    U(ms, (oe) => {
      e(Ur) && oe(lr);
    });
  }
  On(Xn, (oe) => Ln?.(oe));
  var Wr = v(Xn, 2);
  Pw(Wr, ph(() => e(me), {
    get shown() {
      return e(Bn);
    },
    get corner() {
      return e(Be);
    },
    get pinch() {
      return e(we);
    }
  }));
  var Tr = v(Wr, 2);
  let Sa, ir;
  var va = f(Tr);
  On(va, (oe) => Ln?.(oe));
  var Ar = v(Tr, 2);
  let Yr, Kr;
  var ln = f(Ar);
  On(ln, (oe) => Ln?.(oe));
  var Ma = v(Ar, 2);
  let na;
  var Va = f(Ma);
  On(Va, (oe) => Ln?.(oe)), Gn(Jt, (oe) => p(B, oe), () => e(B)), N(
    (oe) => {
      Vn = Ke(Jt, 1, "glass pane svelte-5g1i2z", null, Vn, {
        resting: e(Et),
        leaving: e(_t),
        still: h(),
        fixing: g()
      }), ve(Jt, "aria-label", e(P)), ua = Xt(Jt, "", ua, {
        "--leave": "220ms",
        "touch-action": e(we) > 1.01 ? "auto" : "none"
      }), da = Ke(mn, 1, "frames svelte-5g1i2z", null, da, { one: e(K) >= 0, moving: e(Rt) !== null }), or = Xt(mn, "", or, { inset: `${e(j) ?? ""}px ${e(L) ?? ""}px 84px` }), Ue = Ke(Xn, 1, "glass actions svelte-5g1i2z", null, Ue, { narrow: e(D) }), C(qr, oe), Sa = Ke(Tr, 1, "lane svelte-5g1i2z", null, Sa, { narrow: e(D) }), ir = Xt(Tr, "", ir, {
        width: "44px",
        left: `${(e(D) ? e(L) : (e(L) - T) / 2) ?? ""}px`
      }), ve(va, "title", `${e(K) >= 0 ? "Previous in this stack" : "Previous"} (Left arrow)`), ve(va, "aria-label", e(K) >= 0 ? "Previous in this stack" : "Previous"), va.disabled = e(K) >= 0 ? e(K) === 0 : !w(), Yr = Ke(Ar, 1, "lane svelte-5g1i2z", null, Yr, { narrow: e(D) }), Kr = Xt(Ar, "", Kr, {
        width: "44px",
        right: `${(e(D) ? e(L) : (e(L) - T) / 2) ?? ""}px`
      }), ve(ln, "title", `${e(K) >= 0 ? "Next in this stack" : "Next"} (Right arrow)`), ve(ln, "aria-label", e(K) >= 0 ? "Next in this stack" : "Next"), ln.disabled = e(K) >= 0 ? e(K) === r().length - 1 : !x(), na = Xt(Ma, "", na, {
        width: "44px",
        right: `${(e(D) ? e(L) : (e(L) - T) / 2) ?? ""}px`
      }), ve(Va, "title", e(K) >= 0 ? "Close" : "Close (Esc)");
    },
    [
      () => e(it)?.day ? _r(e(it).day, e(D) ? "short" : "long") : ""
    ]
  ), Ct("wheel", Jt, $e), V("click", va, () => Ut(-1)), V("click", ln, () => Ut(1)), V("click", Va, Tn), jr(Jt, "clientWidth", (oe) => p(z, oe)), jr(Jt, "clientHeight", (oe) => p(I, oe)), _(n, Jt), jt();
}
Ht(["click"]);
var g_ = /* @__PURE__ */ M('<span class="err svelte-uzy12d"> </span>'), p_ = /* @__PURE__ */ M('<span class="muted svelte-uzy12d"> </span>'), m_ = /* @__PURE__ */ M(`<span><strong> </strong> kept files have no size yet. Run <code class="svelte-uzy12d"> </code>, then <code class="svelte-uzy12d">python -m photolib.pipeline.triage_survey</code>,
        then reload.</span>`), w_ = /* @__PURE__ */ M('<div class="probe svelte-uzy12d"><button class="svelte-uzy12d"> </button> <!></div>');
function __(n, t) {
  Dt(t, !0);
  let a = /* @__PURE__ */ Z(null), r = /* @__PURE__ */ Z(!1), s = /* @__PURE__ */ Z(null);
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
  var l = w_(), i = f(l), c = f(i), u = v(i, 2);
  {
    var d = (h) => {
      var w = g_(), x = f(w);
      N(() => C(x, e(s))), _(h, w);
    }, g = (h) => {
      var w = aa(), x = Ye(w);
      {
        var b = (y) => {
          var S = p_(), A = f(S);
          N(
            (z) => C(A, `Nothing to measure. Files under “unknown” have no extension, or are not one of
        ${z ?? ""}.`),
            [() => e(a).formats.join(" ")]
          ), _(y, S);
        }, m = (y) => {
          var S = m_(), A = f(S), z = f(A), I = v(A, 2), E = f(I);
          N(
            (T) => {
              C(z, T), C(E, e(a).command);
            },
            [() => dt(e(a).worklist)]
          ), _(y, S);
        };
        U(x, (y) => {
          e(a).worklist === 0 ? y(b) : y(m, -1);
        });
      }
      _(h, w);
    };
    U(u, (h) => {
      e(s) ? h(d) : e(a) && h(g, 1);
    });
  }
  N(() => {
    i.disabled = e(r), C(c, e(r) ? "Checking…" : "Check for unmeasured files");
  }), V("click", i, o), _(n, l), jt();
}
Ht(["click"]);
var b_ = /* @__PURE__ */ M("<button> </button>"), y_ = /* @__PURE__ */ M('<p class="bad svelte-1xjbga"> </p>'), k_ = /* @__PURE__ */ M('<p class="muted svelte-1xjbga"> </p>'), x_ = /* @__PURE__ */ ta('<path d="m3 8.5 3.2 3L13 4.5"></path>'), S_ = /* @__PURE__ */ ta('<path d="m4 4 8 8M12 4l-8 8"></path>'), M_ = /* @__PURE__ */ ta('<circle cx="8" cy="8"></circle>'), E_ = /* @__PURE__ */ M('<details class="svelte-1xjbga"><summary class="svelte-1xjbga">Output</summary> <pre class="svelte-1xjbga"> </pre></details>'), T_ = /* @__PURE__ */ M('<li><span class="mark svelte-1xjbga"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1xjbga"><!></svg></span> <span> <span class="hide svelte-1xjbga"> </span></span> <span class="time svelte-1xjbga"> </span> <!></li>'), A_ = /* @__PURE__ */ M(`<details class="rollback svelte-1xjbga"><summary class="svelte-1xjbga">How to undo</summary> <p class="muted svelte-1xjbga">This run saved your decisions as they were when it started. To undo a sorting session,
          restore the backup <em>before</em> it. Close the photo server first.</p> <pre class="svelte-1xjbga">python -m photolib.restore_state --list</pre> <pre class="svelte-1xjbga"> </pre></details>`), R_ = /* @__PURE__ */ M('<section class="apply svelte-1xjbga"><button class="go svelte-1xjbga"> </button> <!> <p class="note svelte-1xjbga">Excluded files, and photos you took out on the website, leave the grid only when you apply. Your files are not touched.</p></section> <dialog aria-labelledby="apply-title" class="svelte-1xjbga"><div class="body svelte-1xjbga"><h2 id="apply-title" class="svelte-1xjbga"> </h2> <!> <p aria-live="polite" class="svelte-1xjbga"><!></p> <!> <ol class="svelte-1xjbga"></ol> <!> <div class="foot svelte-1xjbga"><span class="muted svelte-1xjbga"> </span> <button class="svelte-1xjbga">Close</button></div></div></dialog>', 1);
function P_(n, t) {
  Dt(t, !0);
  const a = {
    website: "Ask the website what was taken out",
    snapshot: "Back up your decisions",
    tiles: "Rebuild the grid",
    stacks: "Group the stacks",
    pack: "Prepare thumbnails"
  };
  let r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(!1), o = /* @__PURE__ */ Z(null), l = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z(null);
  const c = /* @__PURE__ */ q(() => e(r)?.state === "running"), u = /* @__PURE__ */ q(() => e(r)?.snapshot ? e(r).snapshot.split(/[\\/]/).pop() : null), d = /* @__PURE__ */ q(() => e(r)?.steps.find((X) => X.state === "failed"));
  Tt(() => {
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
  kn(() => {
    g();
  }), Tt(() => {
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
  var w = R_(), x = Ye(w), b = f(x), m = f(b), y = v(b, 2);
  {
    var S = (X) => {
      var ke = b_();
      let Te;
      var ce = f(ke);
      N(() => {
        Te = Ke(ke, 1, "link svelte-1xjbga", null, Te, { bad: e(r).state === "failed" }), C(ce, e(c) ? "Show progress" : e(r).state === "failed" ? "It failed. Details" : "Last run");
      }), V("click", ke, () => p(s, !0)), _(X, ke);
    };
    U(y, (X) => {
      e(r) && e(r).state !== "idle" && X(S);
    });
  }
  var A = v(x, 2), z = f(A), I = f(z), E = f(I), T = v(I, 2);
  {
    var D = (X) => {
      var ke = y_(), Te = f(ke);
      N(() => C(Te, e(o))), _(X, ke);
    };
    U(T, (X) => {
      e(o) && X(D);
    });
  }
  var j = v(T, 2), L = f(j);
  {
    var G = (X) => {
      var ke = hn();
      N(() => C(ke, `${e(d) ? `Stopped at “${a[e(d).name] ?? e(d).name}”.` : "Nothing was run."}
        Your rules and decisions are safe.`)), _(X, ke);
    }, P = (X) => {
      var ke = hn("The grid now matches your rules.");
      _(X, ke);
    }, F = (X) => {
      var ke = hn("This can take a few minutes. You can close this and it carries on.");
      _(X, ke);
    };
    U(L, (X) => {
      e(r)?.state === "failed" ? X(G) : e(r)?.state === "done" ? X(P, 1) : e(c) && X(F, 2);
    });
  }
  var B = v(j, 2);
  {
    var Q = (X) => {
      var ke = k_(), Te = f(ke);
      N(() => C(Te, e(r).error)), _(X, ke);
    };
    U(B, (X) => {
      e(r)?.state === "failed" && X(Q);
    });
  }
  var ne = v(B, 2);
  yt(ne, 21, () => e(r)?.steps ?? [], qa, (X, ke) => {
    var Te = T_(), ce = f(Te), de = f(ce), we = f(de);
    {
      var Be = (Ve) => {
        var et = x_();
        _(Ve, et);
      }, te = (Ve) => {
        var et = S_();
        _(Ve, et);
      }, pe = (Ve) => {
        var et = M_();
        N(() => ve(et, "r", e(ke).state === "running" ? 4 : 2)), _(Ve, et);
      };
      U(we, (Ve) => {
        e(ke).state === "done" ? Ve(Be) : e(ke).state === "failed" ? Ve(te, 1) : Ve(pe, -1);
      });
    }
    var ue = v(ce, 2), me = f(ue), Je = v(me), tt = f(Je), Fe = v(ue, 2), Pe = f(Fe), $e = v(Fe, 2);
    {
      var Ee = (Ve) => {
        var et = E_(), wt = v(f(et), 2), Ne = f(wt);
        N(
          (Qe) => {
            et.open = e(ke).state === "failed", C(Ne, Qe);
          },
          [() => e(ke).log.join(`
`)]
        ), _(Ve, et);
      };
      U($e, (Ve) => {
        e(ke).log.length && Ve(Ee);
      });
    }
    N(() => {
      Ke(Te, 1, pl(e(ke).state), "svelte-1xjbga"), C(me, a[e(ke).name] ?? e(ke).name), C(tt, `, ${e(ke).state ?? ""}`), C(Pe, e(ke).seconds === null ? "" : e(ke).seconds + " s");
    }), _(X, Te);
  });
  var J = v(ne, 2);
  {
    var se = (X) => {
      var ke = A_(), Te = v(f(ke), 6), ce = f(Te);
      N(() => C(ce, `python -m photolib.restore_state ${e(u) ?? ""}`)), _(X, ke);
    };
    U(J, (X) => {
      e(u) && X(se);
    });
  }
  var he = v(J, 2), K = f(he), Y = f(K), ee = v(K, 2);
  hl(ee, !0), Gn(A, (X) => p(l, X), () => e(l)), N(() => {
    b.disabled = e(c), C(m, e(c) ? "Applying…" : "Apply to grid"), C(E, e(r)?.state === "done" ? "Applied" : e(r)?.state === "failed" ? "Could not apply" : "Applying to the grid"), C(Y, `${e(r)?.seconds ?? 0 ?? ""} s`);
  }), V("click", b, h), Ct("close", A, () => p(s, !1)), V("click", A, (X) => X.target === e(l) && p(s, !1)), V("click", ee, () => p(s, !1)), _(n, w), jt();
}
Ht(["click"]);
var z_ = /* @__PURE__ */ M('<div class="bar shown svelte-bqi9ky"><span> </span> <button class="svelte-bqi9ky">Clear</button></div>'), $c = /* @__PURE__ */ M("<option> </option>"), O_ = /* @__PURE__ */ M('<input class="value svelte-bqi9ky" aria-label="Value" spellcheck="false"/>'), L_ = /* @__PURE__ */ M('<div class="bar svelte-bqi9ky"><div class="fields svelte-bqi9ky"><select aria-label="Exclude or keep"><option>Exclude</option><option>Keep</option></select> <select aria-label="What to match"></select> <select aria-label="How to compare"></select> <!> <select aria-label="Where in the rule list" title="The first rule that matches decides. Put a Keep rule first to save part of an excluded folder."><option>as the last rule</option><option>as the first rule</option></select></div> <div class="act svelte-bqi9ky"><div class="says svelte-bqi9ky" aria-live="polite"><strong class="svelte-bqi9ky"> </strong> <span class="svelte-bqi9ky"> </span></div> <button class="go svelte-bqi9ky"> </button> <button class="svelte-bqi9ky">Cancel</button></div></div>');
function C_(n, t) {
  Dt(t, !0);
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
  }, d = /* @__PURE__ */ new Set(["width", "height", "long_edge", "camera"]), g = /* @__PURE__ */ q(() => a() ? i[a().column] ?? ["="] : ["="]), h = /* @__PURE__ */ q(() => !!a() && a().op !== "is null"), w = /* @__PURE__ */ q(() => (a()?.decision ?? "exclude") === "exclude"), x = /* @__PURE__ */ q(() => {
    if (!s())
      return o() ? "Counting…" : e(w) ? "Excludes these files." : "Keeps these files.";
    const z = s().candidate_excluded_paths - s().excluded_paths, I = ra(Math.abs(s().candidate_excluded_bytes - s().excluded_bytes));
    if (!z) return "Changes nothing with your current rules.";
    const E = `${dt(Math.abs(z))} ${Math.abs(z) === 1 ? "file" : "files"} (${I})`;
    return z > 0 ? `Excludes ${E} more.` : `Brings back ${E}.`;
  });
  function b(z, I) {
    const E = { ...a(), [z]: I };
    if (z === "column") {
      const T = i[I] ?? ["="];
      T.includes(E.op) || (E.op = T[0]), E.value = d.has(I) ? 0 : "";
    }
    z === "op" && I === "is null" && (E.value = null), z === "value" && d.has(E.column) && (E.value = Number(I) || 0), t.onedit(E);
  }
  var m = aa(), y = Ye(m);
  {
    var S = (z) => {
      var I = z_(), E = f(I), T = f(E), D = v(E, 2);
      N((j) => C(T, `Showing ${j ?? ""}.`), [() => rl(a()).toLowerCase()]), V("click", D, function(...j) {
        t.onclear?.apply(this, j);
      }), _(z, I);
    }, A = (z) => {
      var I = L_(), E = f(I), T = f(E), D = f(T);
      D.value = D.__value = "exclude";
      var j = v(D);
      j.value = j.__value = "include";
      var L;
      Lo(T);
      var G = v(T, 2);
      yt(G, 21, () => l, qa, (te, pe) => {
        var ue = $c(), me = f(ue), Je = {};
        N(() => {
          C(me, c[e(pe)]), Je !== (Je = e(pe)) && (ue.value = (ue.__value = e(pe)) ?? "");
        }), _(te, ue);
      });
      var P;
      Lo(G);
      var F = v(G, 2);
      yt(F, 21, () => e(g), qa, (te, pe) => {
        var ue = $c(), me = f(ue), Je = {};
        N(() => {
          C(me, u[e(pe)]), Je !== (Je = e(pe)) && (ue.value = (ue.__value = e(pe)) ?? "");
        }), _(te, ue);
      });
      var B;
      Lo(F);
      var Q = v(F, 2);
      {
        var ne = (te) => {
          var pe = O_();
          N(() => pr(pe, a().value ?? "")), V("input", pe, (ue) => b("value", ue.currentTarget.value)), _(te, pe);
        };
        U(Q, (te) => {
          e(h) && te(ne);
        });
      }
      var J = v(Q, 2), se = f(J);
      se.value = se.__value = "end";
      var he = v(se);
      he.value = he.__value = "0";
      var K;
      Lo(J);
      var Y = v(E, 2), ee = f(Y), X = f(ee), ke = f(X), Te = v(X, 2), ce = f(Te), de = v(ee, 2), we = f(de), Be = v(de, 2);
      N(
        (te, pe, ue) => {
          L !== (L = a().decision ?? "exclude") && (T.value = (T.__value = a().decision ?? "exclude") ?? "", lo(T, a().decision ?? "exclude")), P !== (P = a().column) && (G.value = (G.__value = a().column) ?? "", lo(G, a().column)), B !== (B = a().op) && (F.value = (F.__value = a().op) ?? "", lo(F, a().op)), K !== (K = te) && (J.value = (J.__value = te) ?? "", lo(J, te)), C(ke, e(x)), ve(Te, "title", pe), C(ce, ue), de.disabled = r(), C(we, r() ? "Saving…" : e(w) ? "Exclude" : "Keep");
        },
        [
          () => String(a().at ?? "end"),
          () => p1(a()),
          () => rl(a())
        ]
      ), V("change", T, (te) => b("decision", te.currentTarget.value)), V("change", G, (te) => b("column", te.currentTarget.value)), V("change", F, (te) => b("op", te.currentTarget.value)), V("change", J, (te) => b("at", te.currentTarget.value)), V("click", de, function(...te) {
        t.onconfirm?.apply(this, te);
      }), V("click", Be, function(...te) {
        t.onclear?.apply(this, te);
      }), _(z, I);
    };
    U(y, (z) => {
      a() && t.screen.rule === !1 ? z(S) : a() && z(A, 1);
    });
  }
  _(n, m), jt();
}
Ht(["click", "change", "input"]);
var N_ = /* @__PURE__ */ M('<span class="svelte-aof9c2"> </span>'), I_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"> </span> <span class="what svelte-aof9c2"> </span> <span> </span> <span class="sub svelte-aof9c2"> </span> <span class="tools svelte-aof9c2"><button title="Move up" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 13V3M4 7l4-4 4 4"></path></svg></button> <button title="Move down" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="M8 3v10M4 9l4 4 4-4"></path></svg></button> <button title="Delete this rule" class="svelte-aof9c2"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-aof9c2"><path d="m4 4 8 8M12 4l-8 8"></path></svg></button></span></li>'), D_ = /* @__PURE__ */ M('<li class="svelte-aof9c2"><span class="pos svelte-aof9c2"></span> <span class="what svelte-aof9c2">Everything else</span> <span class="dec svelte-aof9c2">Keep</span> <span class="sub svelte-aof9c2"> </span></li>'), j_ = /* @__PURE__ */ M('<section class="rules"><h2 class="svelte-aof9c2">Rules <!></h2> <p class="how svelte-aof9c2"> </p> <ol class="svelte-aof9c2"><!> <!></ol></section>');
function F_(n, t) {
  Dt(t, !0);
  let a = re(t, "rules", 19, () => []), r = re(t, "unmatched", 3, null), s = re(t, "busy", 3, !1);
  var o = j_(), l = f(o), i = v(f(l));
  {
    var c = (b) => {
      var m = N_(), y = f(m);
      N(() => C(y, a().length)), _(b, m);
    };
    U(i, (b) => {
      a().length && b(c);
    });
  }
  var u = v(l, 2), d = f(u), g = v(u, 2), h = f(g);
  yt(h, 19, a, (b) => b.id, (b, m, y) => {
    var S = I_(), A = f(S), z = f(A), I = v(A, 2), E = f(I), T = v(I, 2);
    let D;
    var j = f(T), L = v(T, 2), G = f(L), P = v(L, 2), F = f(P), B = v(F, 2), Q = v(B, 2);
    N(
      (ne, J, se) => {
        C(z, e(y) + 1), ve(I, "title", e(m).predicate), C(E, ne), D = Ke(T, 1, "dec svelte-aof9c2", null, D, { exclude: e(m).decision === "exclude" }), C(j, e(m).decision === "exclude" ? "Exclude" : "Keep"), C(G, `${J ?? ""} files · ${se ?? ""}`), F.disabled = s() || e(y) === 0, ve(F, "aria-label", `Move rule ${e(y) + 1} up`), B.disabled = s() || e(y) === a().length - 1, ve(B, "aria-label", `Move rule ${e(y) + 1} down`), Q.disabled = s(), ve(Q, "aria-label", `Delete rule ${e(y) + 1}`);
      },
      [
        () => rl(e(m).term),
        () => dt(e(m).paths),
        () => ra(e(m).bytes)
      ]
    ), V("click", F, () => t.onmove(e(m), e(y) - 1)), V("click", B, () => t.onmove(e(m), e(y) + 1)), V("click", Q, () => t.ondelete(e(m))), _(b, S);
  });
  var w = v(h, 2);
  {
    var x = (b) => {
      var m = D_(), y = v(f(m), 6), S = f(y);
      N((A, z) => C(S, `${A ?? ""} files · ${z ?? ""}`), [
        () => dt(r().paths),
        () => ra(r().bytes)
      ]), _(b, m);
    };
    U(w, (b) => {
      r() && b(x);
    });
  }
  N(() => C(d, a().length ? "Checked from the top. The first match decides." : "No rules yet, so everything is kept.")), _(n, o), jt();
}
Ht(["click"]);
function il(n) {
  return n.k ?? n.s;
}
function Ss(n) {
  const t = n.m ?? [n];
  return {
    key: il(n),
    ids: t.map((a) => a.id),
    shas: t.map((a) => a.s)
  };
}
function B_(n, t) {
  const a = new Map(t.map((o) => [o.key, o]));
  let r = !1;
  const s = n.map((o) => {
    const l = a.get(o.key);
    return l === void 0 || H_(o.ids, l.ids) ? o : (r = !0, l);
  });
  return r ? s : n;
}
function H_(n, t) {
  return n.length === t.length && n.every((a, r) => a === t[r]);
}
function eu(n, t) {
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
function q_(n) {
  return {
    stacks: n.filter((t) => t.ids.length > 1).length,
    photos: n.reduce((t, a) => t + a.ids.length, 0)
  };
}
function U_(n) {
  const t = Object.entries(n.filters).filter(([, a]) => a.length > 0).sort(([a], [r]) => a < r ? -1 : a > r ? 1 : 0).map(([a, r]) => a + ":" + r.join("|"));
  return `stack=${mf(n.stacking)} sort=${n.sort} filters=${t.length ? t.join(",") : "none"}`;
}
function mf(n) {
  return n.on ? n.level === null ? "on" : `on level=${n.level}` : "off";
}
function W_(n, t) {
  const a = t.map((r) => "[" + r.ids.join(",") + "]").join(",");
  return U_(n) + `
` + a;
}
function Y_() {
  let n = [], t = [], a = 0, r = 0, s = "plain", o = null, l = !1, i = 0;
  const c = (u) => Yn(n[u.from]) !== Yn(n[0]);
  return {
    /** Catch up with the sheet. Rows never change once packed, so a page only adds some;
     * another first item is another view. */
    update(u, d, g, h, w = null, x = !1, b = Xs) {
      (!(d === r && g === s && w === o && x === l && b === i) || u[0] !== n[0] || u.length < a) && (t = [], a = 0, r = d, s = g, o = w, l = x, i = b), n = u, !(r <= 0) && (a = Ko(t, n, a, r, h, s, o, l, i));
    },
    /** The day of the row at `y`: null if undated, undefined before there is a row. It is
     * null too in a part that `months` leaves out, where the days have started over. */
    dayAt(u) {
      const d = $n(t, u, u);
      if (!d) return;
      const g = t[d[0]];
      return c(g) ? null : Br(n, g.from, o);
    },
    /** Every month of the first part and how far down it starts: `{day, top}`. */
    months: () => t.filter((u) => !c(u)).flatMap(
      (u) => (u.days ?? []).filter((d) => d.month).map((d) => ({ day: d.day, top: u.top - u.lead }))
    ),
    /** The row an item is in. */
    rowOf: (u) => t[wf(t, u)],
    /** The first item whose whole row is below `y`. */
    firstBelow(u) {
      const d = $n(t, u, u);
      if (!d) return -1;
      const g = t[d[0]];
      return (g.top < u ? t[d[0] + 1] ?? g : g).from;
    },
    step: (u, d, g, h) => K_({ rows: t, items: n, width: r, look: s }, u, d, g, h)
  };
}
function wf(n, t) {
  let a = 0, r = n.length - 1;
  for (; a < r; ) {
    const s = a + r >> 1;
    n[s].to <= t ? a = s + 1 : r = s;
  }
  return a;
}
function K_({ rows: n, items: t, width: a, look: r }, s, o, l, i = null) {
  const c = n[n.length - 1].to - 1, u = { ArrowLeft: s - 1, ArrowRight: s + 1, Home: 0, End: c }[o];
  if (u !== void 0) return { at: Math.max(0, Math.min(c, u)), goal: null };
  const d = wf(n, s);
  let g;
  if (o === "ArrowUp") g = d - 1;
  else if (o === "ArrowDown") g = d + 1;
  else if (o === "PageUp") g = Math.min(d - 1, m(n[d].top - l));
  else if (o === "PageDown") g = Math.max(d + 1, m(n[d].top + l));
  else return null;
  const h = br(n[d], t, a, r)[s - n[d].from], w = i ?? h.x + h.w / 2;
  if (g < 0 || g >= n.length) return { at: s, goal: w };
  const x = (y) => Math.max(y.x - w, w - y.x - y.w, 0);
  return { at: br(n[g], t, a, r).reduce(
    (y, S) => x(S) < x(y) ? S : y
  ).index, goal: w };
  function m(y) {
    return $n(n, y, y)[0];
  }
}
function G_(n, t, a, r = null) {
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
      const A = Number(S.day.slice(5, 7)) - 1, z = l ? 11 - A : A;
      m.slots[z] = { ...S, y: w + c + z * y, tall: y };
    }
    return w += m.tall, m;
  }), pitch: c, named: d, newest: l };
}
function Bl({ rungs: n }, t) {
  const r = (n.filter((l) => l.y <= t).at(-1) ?? n[0]).slots.filter(Boolean), s = r.filter((l) => l.y <= t).at(-1);
  if (!s) return { day: r[0].day, top: r[0].top };
  const o = s.tall ? Math.min(1, (t - s.y) / s.tall) : 0;
  return { day: s.day, top: s.top + (s.end - s.top) * o };
}
var V_ = /* @__PURE__ */ M("<b> </b>"), X_ = /* @__PURE__ */ M("<div><span> </span> <!></div>"), J_ = /* @__PURE__ */ M('<div role="presentation" aria-hidden="true"></div>');
function Z_(n, t) {
  Dt(t, !0);
  let a = re(t, "months", 19, () => []), r = re(t, "hidden", 3, !1);
  const s = 140;
  let o = /* @__PURE__ */ Z(
    null
    // the day it was when the month last changed; null is undated
  ), l = /* @__PURE__ */ Z(
    0
    // the edge, in px
  ), i = /* @__PURE__ */ Z(
    null
    // the pointer, down the edge
  ), c = /* @__PURE__ */ Z(!1), u = /* @__PURE__ */ Z(
    !1
    // the pointer is at the edge
  ), d = /* @__PURE__ */ Z(
    null
    // the year that is open
  );
  const g = /* @__PURE__ */ q(() => a().length ? Math.max(1, document.documentElement.scrollHeight - window.innerHeight) : 1), h = /* @__PURE__ */ q(() => G_(a(), e(g), e(l), e(d))), w = /* @__PURE__ */ q(() => e(h).rungs), x = /* @__PURE__ */ q(() => e(i) === null || !e(w).length ? null : Bl(e(h), e(i))), b = /* @__PURE__ */ q(() => {
    const G = Array.from({ length: 12 }, (P, F) => Ng(`2001-${String(F + 1).padStart(2, "0")}-01`).name[0]);
    return e(h).newest ? G.reverse() : G;
  });
  Tt(() => {
    const G = e(o)?.slice(0, 4);
    if (e(c) || !G) return;
    const P = setTimeout(() => p(d, G, !0), s);
    return () => clearTimeout(P);
  });
  let m = null;
  Tt(() => {
    r() || !a().length || (m = null, bn(S));
  });
  function y({ day: G, top: P }) {
    window.scrollTo(0, P), m = { day: G, y: window.scrollY }, S();
  }
  function S() {
    m?.y !== window.scrollY && (m = null);
    const G = m ? m.day : t.dayAt(window.scrollY);
    G !== void 0 && G?.slice(0, 7) !== e(o)?.slice(0, 7) && p(o, G, !0), e(o) && p(d, e(d) ?? e(o).slice(0, 4), !0);
  }
  Tt(() => (document.documentElement.classList.toggle("years", !r()), () => document.documentElement.classList.remove("years"))), kn(() => (window.addEventListener("scroll", S, { passive: !0 }), () => window.removeEventListener("scroll", S)));
  const A = (G) => Math.max(0, Math.min(e(l), G.clientY - G.currentTarget.getBoundingClientRect().top));
  function z(G) {
    G.button !== 0 || !e(w).length || (G.preventDefault(), G.currentTarget.setPointerCapture(G.pointerId), p(c, !0), p(i, A(G), !0), y(Bl(e(h), e(i))));
  }
  function I(G) {
    const P = e(i);
    p(i, A(G), !0), e(c) && e(i) !== P && y(Bl(e(h), e(i)));
  }
  function E(G) {
    p(c, !1), p(i, null), G.pointerType !== "mouse" && p(u, !1);
  }
  function T() {
    e(c) || (p(u, !1), p(i, null));
  }
  var D = J_();
  let j, L;
  yt(D, 21, () => a().length > 1 ? e(w) : [], (G) => G.year, (G, P) => {
    const F = /* @__PURE__ */ q(() => e(o)?.startsWith(e(P).year));
    var B = X_();
    let Q, ne;
    var J = f(B);
    let se;
    var he = f(J), K = v(J, 2);
    yt(K, 17, () => e(P).slots, qa, (Y, ee, X) => {
      var ke = V_();
      let Te;
      Xt(ke, "", {}, { "--slot": X + 1 });
      var ce = f(ke);
      N(
        (de) => {
          Te = Ke(ke, 1, "svelte-13u5rpl", null, Te, de), C(ce, e(ee) ? e(b)[X] : "");
        },
        [
          () => ({
            none: !e(ee),
            here: e(F) && e(ee)?.day.startsWith(e(o).slice(0, 7)),
            aim: e(ee) && e(ee).day === e(x)?.day
          })
        ]
      ), _(Y, ke);
    }), N(
      (Y, ee) => {
        Q = Ke(B, 1, "rung svelte-13u5rpl", null, Q, { open: e(h).named && e(P).year === e(d) }), ne = Xt(B, "", ne, { "--y": `${e(P).y ?? ""}px` }), se = Ke(J, 1, "svelte-13u5rpl", null, se, Y), C(he, ee);
      },
      [
        () => ({
          here: e(F),
          aim: e(x)?.day.startsWith(e(P).year)
        }),
        () => e(P).year.slice(2)
      ]
    ), _(G, B);
  }), N(() => {
    j = Ke(D, 1, "edge svelte-13u5rpl", null, j, { using: e(u) }), ve(D, "hidden", r()), L = Xt(D, "", L, { "--pitch": `${e(h).pitch ?? ""}px` });
  }), Ct("pointerenter", D, () => p(u, !0)), V("pointerdown", D, z), V("pointermove", D, I), V("pointerup", D, E), Ct("pointercancel", D, E), Ct("pointerleave", D, T), jr(D, "clientHeight", (G) => p(l, G)), _(n, D), jt();
}
Ht(["pointerdown", "pointermove", "pointerup"]);
const ns = 640, Q_ = ns * ns / 2, fr = 32, tu = 24, nu = 8, $_ = 3, eb = 15e3, tb = 2, nb = 4, ab = 80;
function rb(n, t, a) {
  const r = n.TEXTURE_2D_ARRAY, s = [], o = /* @__PURE__ */ new Map(), l = [], i = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), u = [], d = [];
  let g = [], h = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), b = 0, m = 0, y = 0, S = 0, A = !1, z = !1;
  function I(P) {
    if (!z) {
      g = P.slice(0, fr * (A ? s.length : tu)), h = new Set(g);
      for (let F = g.length - 1; F >= 0; F--) {
        const B = o.get(g[F]);
        B !== void 0 && (o.delete(g[F]), o.set(g[F], B));
      }
      E();
    }
  }
  function E() {
    const P = performance.now();
    for (; !z && y < $_ && u.length < nu * 2; ) {
      const F = [];
      for (const B of g)
        if (!(o.has(B) || i.has(B) || P - (c.get(B) ?? -1 / 0) < eb) && F.push(B) === nu)
          break;
      if (!F.length) return;
      for (const B of F) i.add(B);
      T(F);
    }
  }
  async function T(P) {
    y++;
    try {
      const F = await fetch("/g?l=" + P.join("."));
      if (!F.ok) throw new Error(String(F.status));
      const B = new Uint8Array(await F.arrayBuffer());
      let Q = P.length;
      P.forEach((ne, J) => {
        if (B[J] !== 1) {
          c.set(ne, performance.now()), i.delete(ne);
          return;
        }
        u.push({ hash: ne, data: B.subarray(Q, Q += Q_) });
      });
    } catch {
      for (const F of P)
        c.set(F, performance.now()), i.delete(F);
    }
    y--, !z && (u.length && !S && (S = requestAnimationFrame(L)), E());
  }
  function D() {
    for (; !A; ) j();
    if (l.length) return l.pop();
    for (const [P, F] of o)
      if (!(h.has(P) || w.has(P)))
        return o.delete(P), F;
    return null;
  }
  function j() {
    const P = n.createTexture();
    if (n.bindTexture(r, P), n.texStorage3D(r, 1, t, ns, ns, fr), n.getError() !== n.NO_ERROR) {
      n.deleteTexture(P), A = !0;
      return;
    }
    n.texParameteri(r, n.TEXTURE_MIN_FILTER, n.LINEAR), n.texParameteri(r, n.TEXTURE_WRAP_S, n.CLAMP_TO_EDGE), n.texParameteri(r, n.TEXTURE_WRAP_T, n.CLAMP_TO_EDGE);
    const F = s.push(P) * fr - fr;
    for (let B = fr - 1; B >= 0; B--) l.push(F + B);
    A = s.length === tu;
  }
  function L() {
    if (S = 0, z) return;
    for (; d.length && n.getSyncParameter(d[0], n.SYNC_STATUS) === n.SIGNALED; )
      n.deleteSync(d.shift());
    const P = performance.now() + 2;
    for (; u.length && d.length < nb && performance.now() < P; ) {
      for (let F = 0; F < tb && u.length; ) {
        const { hash: B, data: Q } = u.shift();
        if (i.delete(B), !h.has(B)) continue;
        const ne = D();
        if (ne === null) {
          c.set(B, performance.now());
          continue;
        }
        n.bindTexture(r, s[Math.floor(ne / fr)]), n.compressedTexSubImage3D(r, 0, 0, 0, ne % fr, ns, ns, 1, t, Q), o.set(B, ne), x.add(B), F++;
      }
      d.push(n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE, 0)), n.flush();
    }
    u.length && (S = requestAnimationFrame(L)), x.size && !m && (m = setTimeout(G, Math.max(0, b + ab - performance.now()))), E();
  }
  function G() {
    m = 0, b = performance.now();
    const P = x;
    x = /* @__PURE__ */ new Set(), a(P);
  }
  return {
    SIDE: ns,
    want: I,
    /** Where a photograph's is, or null. */
    find(P) {
      const F = o.get(P);
      return F === void 0 ? null : { texture: s[Math.floor(F / fr)], layer: F % fr };
    },
    /** These stay where they are until something else is pinned. */
    pin(P) {
      w = P;
    },
    stop() {
      z = !0, cancelAnimationFrame(S), clearTimeout(m), u.length = 0, o.clear();
    }
  };
}
const zr = 256, au = zr * zr / 2, sb = 0.9, Ms = 256, ob = 128, lb = 64, ru = 2, ib = 2, cb = 5e3, ub = 8, db = 16, fb = 4, vb = 5, su = 1, ou = [4, 4, 4, 4, 3, 2], Hl = 21, Qi = {
  dark: { rim: [0, 0, 0, 0.6], ink: [0, 0, 0], drops: [-1, 3.5, 0.55, 0, 1, 0], shine: 0.2, dim: 0.1 },
  light: {
    rim: [1, 1, 1, 0.9],
    ink: [20 / 255, 20 / 255, 40 / 255],
    drops: [1, 1, 0.28, 6, 8, 0.2],
    shine: 0,
    dim: 0.07
  }
}, hb = 12, gb = `#version 300 es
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
}`, pb = `#version 300 es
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
function lu(n, t, { x: a, y: r, w: s, h: o }) {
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
const _i = (n) => n > zr * sb;
function mb(n, t, a, r, s) {
  const o = s ? a - t * (1 + su) : t * su;
  return Math.round(Math.max(0, Math.min(n - o, r - a)));
}
function wb(n) {
  const t = n.createProgram();
  for (const [a, r] of [[n.VERTEX_SHADER, gb], [n.FRAGMENT_SHADER, pb]]) {
    const s = n.createShader(a);
    n.shaderSource(s, r), n.compileShader(s), n.attachShader(t, s);
  }
  return n.linkProgram(t), n.getProgramParameter(t, n.LINK_STATUS) ? t : null;
}
function _b(n, t) {
  const a = document.createElement("canvas");
  a.className = "painted", a.setAttribute("aria-hidden", "true");
  const r = a.getContext("webgl2", {
    antialias: !1,
    depth: !1,
    powerPreference: "high-performance"
  }), s = r?.getExtension("WEBGL_compressed_texture_s3tc"), o = r && s ? wb(r) : null;
  if (!o) return null;
  const l = s.COMPRESSED_RGB_S3TC_DXT1_EXT, i = r.TEXTURE_2D_ARRAY, c = r.getParameter(r.MAX_TEXTURE_SIZE), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set(), h = [];
  let w = 0, x = !1, b = !1;
  r.useProgram(o);
  const m = (Ne) => r.getUniformLocation(o, Ne), y = m("size"), S = m("from"), A = m("to"), z = m("turn"), I = m("spread"), E = m("side"), T = r.createBuffer();
  r.bindBuffer(r.ARRAY_BUFFER, T);
  for (const Ne of ou.keys())
    r.enableVertexAttribArray(Ne), r.vertexAttribDivisor(Ne, 1);
  r.enable(r.BLEND);
  const D = rb(r, l, (Ne) => {
    for (const Qe of Ne) we.has(Qe) && (te = !0);
    te && t.arrived();
  }), j = [];
  let L = 0, G = !1, P = 0, F = 0;
  function B() {
    for (; !b && !x && !G && L < ru && L + j.length < ru + ib; ) {
      const Ne = t.next(lb);
      if (!Ne.length) break;
      for (const Qe of Ne) d.add(Qe);
      ne(Ne);
    }
    b || L || j.length || (g.size && !x && !F && P < ub && (F = setTimeout(Q, cb * 2 ** Math.min(P++, 4))), t.idle());
  }
  function Q() {
    clearTimeout(F), F = 0, G = !1;
    for (const Ne of g) d.delete(Ne);
    g.clear(), B();
  }
  async function ne(Ne) {
    L++;
    try {
      const Qe = await fetch("/g?s=" + Ne.join("."));
      if (!Qe.ok) throw new Error(String(Qe.status));
      const ge = new Uint8Array(await Qe.arrayBuffer()), xe = Ne.filter((Re, He) => ge[He] === 1);
      xe.length && (j.push({ hashes: xe, data: ge.subarray(Ne.length) }), P = 0), Ne.forEach((Re, He) => ge[He] === 1 || g.add(Re));
    } catch {
      for (const Qe of Ne) g.add(Qe);
      G = !0;
    }
    L--, !b && (j.length && he(), B());
  }
  const J = [];
  let se = 0;
  function he() {
    !se && !b && (se = requestAnimationFrame(K));
  }
  function K() {
    if (se = 0, b) return;
    for (; J.length && r.getSyncParameter(J[0], r.SYNC_STATUS) === r.SIGNALED; )
      r.deleteSync(J.shift());
    const Ne = performance.now() + 2;
    let Qe = !1;
    for (; j.length && !x && J.length < fb && performance.now() < Ne; ) {
      const ge = j[0], xe = w % Ms;
      if (xe === 0 && !Y()) break;
      const Re = Math.min(db, ge.hashes.length, Ms - xe);
      r.bindTexture(i, h[Math.floor(w / Ms)]), r.compressedTexSubImage3D(
        i,
        0,
        0,
        0,
        xe,
        zr,
        zr,
        Re,
        l,
        ge.data.subarray(0, Re * au)
      );
      for (const He of ge.hashes.splice(0, Re))
        u.set(He, w++), de.has(He) && (te = !0);
      ge.data = ge.data.subarray(Re * au), ge.hashes.length || j.shift(), J.push(r.fenceSync(r.SYNC_GPU_COMMANDS_COMPLETE, 0)), r.flush(), Qe = !0;
    }
    x && (j.length = 0), Qe && t.arrived(), j.length && he(), B();
  }
  function Y() {
    if (h.length >= ob)
      return x = !0, !1;
    const Ne = r.createTexture();
    return r.bindTexture(i, Ne), r.texStorage3D(i, 1, l, zr, zr, Ms), r.getError() !== r.NO_ERROR ? (r.deleteTexture(Ne), x = !0, !1) : (r.texParameteri(i, r.TEXTURE_MIN_FILTER, r.LINEAR), r.texParameteri(i, r.TEXTURE_WRAP_S, r.CLAMP_TO_EDGE), r.texParameteri(i, r.TEXTURE_WRAP_T, r.CLAMP_TO_EDGE), h.push(Ne), !0);
  }
  let ee = 0, X = 0, ke = 0, Te = 0, ce = !0;
  const de = /* @__PURE__ */ new Set(), we = /* @__PURE__ */ new Set();
  let Be = /* @__PURE__ */ new Set(), te = !1, pe = "";
  function ue() {
    const Ne = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    if (Ne === pe && !ce) return !1;
    pe = Ne;
    const { rim: Qe, ink: ge, drops: xe, shine: Re, dim: He } = Qi[pe];
    return r.uniform1f(m("px"), Te), r.uniform4fv(m("rim"), Qe), r.uniform3fv(m("shadow"), ge), r.uniform3fv(m("drops"), xe), r.uniform1f(m("shine"), Re), r.uniform1f(m("dim"), He), !0;
  }
  function me(Ne, Qe, ge) {
    Qe === X && Ne === ke && ge === Te || (X = Qe, ke = Ne, Te = ge, a.width = Math.round(Ne * ge), a.height = Math.round(Qe * ge), a.style.width = Ne + "px", a.style.height = Qe + "px", r.viewport(0, 0, a.width, a.height), r.uniform2f(y, a.width, a.height), ce = !0);
  }
  function Je({ rows: Ne, items: Qe, width: ge, look: xe, top: Re, upward: He, vh: rt, whole: ht, between: At }) {
    if (b || ge <= 0) return;
    const le = window.devicePixelRatio || 1, ae = Math.min(rt * vb, Math.ceil(ht), Math.floor(c / le));
    if (a.hidden = ae <= 0, a.hidden) return;
    me(ge, ae, le), ue() && (ce = !0);
    const Ae = mb(Re, rt, X, ht, He), Ie = Re - ee < rt * (He ? 2 : 0.25) && ee > 0 || ee + X - Re - rt < rt * (He ? 0.25 : 2) && ee + X < ht;
    if (!ce && (!Ie || Ae === ee)) return;
    ce = !1, ee = Ae, a.style.transform = "translateY(" + ee + "px)";
    const ct = [], bt = At(ee, ee + X);
    for (let Le = bt ? bt[0] : 0; bt && Le <= bt[1]; Le++) {
      const { top: ut, height: vt } = Ne[Le];
      for (const { index: xt, x: gt, w: $, dy: be } of br(Ne[Le], Qe, ge, xe)) {
        const je = { x: gt, y: ut + be, w: $, h: vt - be };
        ct.push({ index: xt, a: je, b: je, fade: 0 });
      }
    }
    const qe = tt(ct, Qe, xe, ee, ee);
    r.clear(r.COLOR_BUFFER_BIT), r.bindBuffer(r.ARRAY_BUFFER, T), r.bufferData(r.ARRAY_BUFFER, qe.data, r.STREAM_DRAW), Fe(qe);
  }
  function tt(Ne, Qe, ge, xe, Re) {
    const He = Te;
    de.clear(), we.clear(), Be = /* @__PURE__ */ new Set(), te = !1;
    const rt = [[], []];
    let ht = 0;
    const At = (Ie, ct, bt, qe, Le, ut, vt) => {
      let xt = u.get(Ie.s);
      xt === void 0 && (de.add(Ie.s), xt = u.get(ct.s), Ie = ct);
      let gt = xt === void 0 ? null : h[Math.floor(xt / Ms)], $ = xt === void 0 ? -1 : xt % Ms;
      const be = _i(Math.max(qe.w, qe.h, Le.w, Le.h) * He);
      if (ut <= 0 && (be || xt === void 0)) {
        const Ce = D.find(Ie.s);
        Ce && ({ texture: gt, layer: $ } = Ce), be && (Ce ? Be : we).add(Ie.s);
      }
      const [je, nt] = wi(Ie, qe.w, qe.h), [pt, mt] = qe === Le ? [je, nt] : wi(Ie, Le.w, Le.h), it = rt[vt ? 0 : 1][Math.max(0, ut)] ??= /* @__PURE__ */ new Map();
      let Mt = it.get(gt);
      Mt || it.set(gt, Mt = []), Mt.push(
        qe.x * He,
        (qe.y - xe) * He,
        qe.w * He,
        qe.h * He,
        Le.x * He,
        (Le.y - Re) * He,
        Le.w * He,
        Le.h * He,
        je,
        nt,
        pt,
        mt,
        $,
        (ut < 0 ? 3 : 5) * He,
        ut,
        vt,
        bt[0],
        bt[1],
        bt[2],
        Math.min(qe.shown ?? qe.h, qe.h) * He,
        Math.min(Le.shown ?? Le.h, Le.h) * He
      ), ht++;
    };
    for (const { index: Ie, a: ct, b: bt, fade: qe } of Ne) {
      const Le = Qe[Ie], ut = u.has(Le.s) ? [0, 0, 0] : t.colour(Le);
      if (!ut) {
        de.add(Le.s);
        continue;
      }
      const vt = co(ge, Le);
      if (At(Le, Le, ut, ct, bt, vt.length ? 0 : -1, qe), !vt.length) continue;
      const xt = lu(ge, vt.length, ct), gt = ct === bt ? xt : lu(ge, vt.length, bt);
      vt.forEach(($, be) => At($, Le, ut, xt[be], gt[be], be + 1, qe));
    }
    for (const Ie of rt) Ie.reverse();
    const le = new Float32Array(ht * Hl);
    let ae = 0;
    for (const Ie of rt.flat())
      for (const ct of Ie?.values() ?? [])
        le.set(ct, ae), ae += ct.length;
    const Ae = rt.map(
      (Ie) => Ie.filter(Boolean).map(
        (ct) => [...ct].map(([bt, qe]) => ({ texture: bt, floats: qe.length }))
      )
    );
    return { data: le, passes: Ae };
  }
  function Fe({ passes: Ne }) {
    let Qe = 0;
    for (const ge of Ne)
      for (const xe of ge) {
        ge.length > 1 && (r.blendFunc(r.DST_ALPHA, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, hb * Te), Pe(Qe, xe.reduce((Re, { floats: He }) => Re + He, 0))), r.blendFunc(r.ONE, r.ONE_MINUS_SRC_ALPHA), r.uniform1f(I, 0);
        for (const { texture: Re, floats: He } of xe)
          r.bindTexture(i, Re), r.uniform1f(E, h.includes(Re) ? zr : D.SIDE), Pe(Qe, He), Qe += He;
      }
  }
  function Pe(Ne, Qe) {
    let ge = Ne * 4;
    ou.forEach((xe, Re) => {
      r.vertexAttribPointer(Re, xe, r.FLOAT, !1, Hl * 4, ge), ge += xe * 4;
    }), r.drawArraysInstanced(r.TRIANGLE_STRIP, 0, 4, Qe / Hl);
  }
  const $e = r.createBuffer();
  let Ee = null;
  function Ve(Ne, Qe, ge, { width: xe, top: Re, vh: He }) {
    if (b) return;
    const rt = window.devicePixelRatio || 1;
    a.hidden = !1, me(xe, Math.max(X, He), rt), (Re < ee || Re + He > ee + X) && (ee = Re < ee ? Re : Re + He - X, a.style.transform = "translateY(" + ee + "px)"), ue(), ce = !0, r.bindBuffer(r.ARRAY_BUFFER, $e), (Ee?.near !== Ne.near || te) && (Ee = { near: Ne.near, set: tt(Ne.near, Ne.items, Ne.look, ...Ne.down) }, r.bufferData(r.ARRAY_BUFFER, Ee.set.data, r.STATIC_DRAW), D.pin(Be)), r.uniform1f(S, (Qe[0] + Re - ee) * rt), r.uniform1f(A, (Qe[1] + Re - ee) * rt), r.uniform1f(z, ge), r.clear(r.COLOR_BUFFER_BIT), r.enable(r.SCISSOR_TEST), r.scissor(0, Math.floor((ee + X - Re - He) * rt), a.width, Math.ceil(He * rt) + 1), Fe(Ee.set), r.disable(r.SCISSOR_TEST);
  }
  function et() {
    Ee = null, D.pin(/* @__PURE__ */ new Set()), r.uniform1f(S, 0), r.uniform1f(z, 0), ce = !0;
  }
  function wt() {
    b = !0, clearTimeout(F), cancelAnimationFrame(se), j.length = 0, u.clear(), D.stop(), a.remove();
  }
  return a.addEventListener("webglcontextlost", () => {
    b || (wt(), t.lost());
  }), n.prepend(a), {
    paint: Je,
    glide: Ve,
    /** The sheet is at its new size: `paint` draws it from here on. */
    rest: et,
    /** Whether a photograph's picture is here to draw. */
    has: (Ne) => u.has(Ne),
    /** The photographs near the window that are drawn `large`, or may soon be, by hash and the
     * most wanted first. */
    want: D.want,
    /** Whether what is drawn now has a photograph's larger picture. */
    clear: (Ne) => Be.has(Ne),
    /** Whether it has been fetched, is on its way, or is not to be had. */
    asked: (Ne) => d.has(Ne),
    /** Fetch what is missing. Safe to call at any time. */
    load() {
      P = 0, G ? Q() : B();
    },
    /** What is drawn no longer matches the sheet: draw it again on the next `paint`. */
    spoil() {
      ce = !0;
    },
    /** The same, but only if a picture has come that something drawn was waiting for. */
    freshen() {
      return te && (ce = !0), te;
    },
    destroy() {
      wt(), r.getExtension("WEBGL_lose_context")?.loseContext();
    }
  };
}
const Cn = 8, Qr = 18, Pr = 5, cl = 24, bb = 3, yb = 380, iu = 50, kb = 16, _f = (n, t, a) => n + (t - n) * a;
function ql(n, t, a, r, s = () => 0) {
  return Ki(n, t, a, r).map(({ rest: o, open: l }, i) => {
    const c = _f(o.y, l.y, s(i));
    return { x: a * (1 - o.s) / 2, y: c + r * (1 - o.s) / 2, w: a * o.s, h: r * o.s };
  });
}
const Is = ([n, t, a], r = 1) => `rgb(${n * 255} ${t * 255} ${a * 255} / ${r})`, cu = /* @__PURE__ */ new Map();
function xb(n, t) {
  const a = `${n} ${t}`;
  let r = cu.get(a);
  if (r) return r;
  const { rim: s, ink: o, drops: l } = Qi[n];
  r = document.createElement("canvas"), r.width = Math.round((cl * 2 + 1) * t), r.height = Math.round((Cn * 2 + Qr + 24) * t);
  const i = r.getContext("2d", { willReadFrequently: !0 });
  i.scale(t, t);
  const c = (u) => {
    i.beginPath(), i.roundRect(Cn - u, Cn - u, cl * 2 + 1 - (Cn - u) * 2, 200, Pr + u);
  };
  c(0), i.fillStyle = Is(o);
  for (const [u, d, g] of [l.slice(3), l.slice(0, 3)])
    g && (i.shadowColor = Is(o, g), i.shadowOffsetY = u * t, i.shadowBlur = d * 2 * t, i.fill());
  return i.shadowColor = "transparent", c(1), i.fillStyle = Is(s, s[3]), i.fill(), cu.set(a, r), r;
}
function Sb({ address: n, online: t, seen: a, most: r }) {
  const s = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map();
  let i = null, c = !1;
  const u = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new Set();
  let h = 0;
  function w(E) {
    E && u.add(E), h ||= requestAnimationFrame((T) => {
      h = 0;
      for (const L of d) L.draw(T);
      const D = performance.now() + bb, j = [...u].map((L) => ({ one: L, near: a(L.el) }));
      j.sort((L, G) => Number(G.near) - Number(L.near));
      for (const { one: L, near: G } of j) {
        if (!G && performance.now() > D) break;
        u.delete(L), L.draw(T);
      }
      (u.size || d.size) && w();
    });
  }
  function x(E, T) {
    s.set(E, T), s.size > r && s.delete(s.keys().next().value);
  }
  function b(E) {
    const T = o.get(E);
    o.delete(E);
    for (const D of T ?? []) D.came(E);
  }
  function m() {
    if (i || c || !t) return i;
    try {
      i = new Worker(`${Fr}/cards.js`, { name: Fr });
    } catch {
      return c = !0, null;
    }
    return i.onmessage = ({ data: E }) => {
      for (const [T, D] of E)
        D ? x(T, D) : o.has(T) && y(T), s.has(T) && b(T);
    }, i.onerror = () => {
      c = !0, i = null;
      for (const E of [...o.keys()])
        y(E), s.has(E) && b(E);
    }, i;
  }
  function y(E) {
    if (l.has(E)) return;
    const T = new Image();
    if (T.fetchPriority = "low", T.src = n(E), T.complete && T.naturalWidth) {
      x(E, T);
      return;
    }
    l.set(E, T);
    const D = (j) => {
      l.get(E) === T && (l.delete(E), j && x(E, T), b(E));
    };
    T.decode().then(() => D(!0), () => D(!1));
  }
  function S(E) {
    const T = s.get(E);
    return T ? (s.delete(E), s.set(E, T), !0) : !1;
  }
  function A(E, T, D = null) {
    let j = E.filter((G) => !S(G));
    const L = j.length && D ? m() : null;
    L || j.forEach(y), j = j.filter((G) => !s.has(G));
    for (const G of j)
      o.has(G) || o.set(G, /* @__PURE__ */ new Set()), o.get(G).add(T);
    return L && L.postMessage({ need: j, list: D() }), j;
  }
  function z(E, T) {
    const D = o.get(E);
    D?.delete(T), !(!D || D.size) && (o.delete(E), l.get(E)?.removeAttribute("src"), l.delete(E));
  }
  function I() {
    const E = document.createElement("canvas");
    E.className = "deck", E.setAttribute("aria-hidden", "true"), E.hidden = !0;
    const T = E.getContext("2d", { willReadFrequently: !0 }), D = /* @__PURE__ */ new Set();
    let j = null, L = !1, G = 0, P = 0, F = [], B = [];
    const Q = { el: E, came: ne, draw: J };
    function ne(K) {
      D.delete(K), D.size || w(Q);
    }
    function J(K, Y = !1) {
      if (!j) return;
      const { frames: ee, w: X, h: ke, look: Te, tint: ce } = j;
      let de = !1;
      B = ee.map((Pe, $e) => {
        const Ee = Math.min(1, Math.max(0, (K - P - iu - ($e + 1) * kb) / yb));
        return de ||= Ee < 1 && F[$e] !== G, _f(F[$e] ?? 0, G, 1 - (1 - Ee) ** 3);
      }), de ? d.add(Q) : d.delete(Q);
      const we = window.devicePixelRatio || 1, Be = ql(Te, ee.length, X, ke, () => 1), te = Math.ceil(Cn - Be[Be.length - 1].y), pe = Math.round((X + Cn * 2) * we), ue = Math.round((te + Qr) * we);
      (E.width !== pe || E.height !== ue) && (E.width = pe, E.height = ue, E.style.width = X + Cn * 2 + "px", E.style.height = te + Qr + "px", E.style.top = -te + "px", E.style.left = -Cn + "px");
      const me = document.documentElement.dataset.theme === "light" ? "light" : "dark", Je = L ? getComputedStyle(E).getPropertyValue("--accent") : "";
      T.setTransform(1, 0, 0, 1, 0, 0), T.clearRect(0, 0, pe, ue), T.setTransform(we, 0, 0, we, Cn * we, te * we);
      const tt = ql(Te, ee.length, X, ke, (Pe) => B[Pe]);
      for (let Pe = tt.length - 1; Pe >= 0; Pe--)
        se(tt[Pe], ee[Pe], ce, Pe + 1, me, we, Je, Y);
      if (Y) return;
      const Fe = T.createLinearGradient(0, Pr - 1, 0, Qr);
      Fe.addColorStop(0, "rgb(0 0 0 / 0)"), Fe.addColorStop(1, "rgb(0 0 0 / 1)"), T.globalCompositeOperation = "destination-out", T.fillStyle = Fe, T.fillRect(-Cn, Pr - 1, X + Cn * 2, Qr), T.globalCompositeOperation = "source-over";
    }
    function se({ x: K, y: Y, w: ee, h: X }, ke, Te, ce, de, we, Be, te) {
      const { shine: pe, dim: ue, rim: me } = Qi[de];
      if (te) {
        const Ve = (et, wt) => {
          T.beginPath(), T.roundRect(K - et, Y - et, ee + et * 2, Qr - Y + Pr * 2, Pr + et), T.fillStyle = wt, T.fill();
        };
        Ve(1, Is(me, me[3])), Ve(0, Is(Te.map((et) => et * (1 - ue * ce))));
        return;
      }
      const Je = xb(de, we), tt = Math.min(cl, ee / 2 + Cn) * we, Fe = Math.min(X, Qr - Y), Pe = (Ve, et, wt, Ne, Qe) => T.drawImage(Je, Ve, 0, et, Qe * we, wt, Y - Cn, Ne, Qe);
      Pe(0, tt, K - Cn, tt / we, Cn + Fe), Pe(cl * we, we, K - Cn + tt / we, ee + Cn * 2 - tt * 2 / we, Cn + 1), Pe(Je.width - tt, tt, K + ee + Cn - tt / we, tt / we, Cn + Fe);
      const $e = (Ve = 0) => T.roundRect(K, Y + Ve, ee, Fe + Pr, [Pr, Pr, 0, 0]);
      T.save(), T.beginPath(), $e(), T.fillStyle = Is(Te), T.fill(), T.clip();
      const Ee = s.get(ke.s);
      if (Ee) {
        const [Ve, et] = wi({ w: Ee.width, h: Ee.height }, ee, X), [wt, Ne] = [Ee.width * Ve, Ee.height * et], [Qe, ge] = [(Ee.width - wt) / 2, (Ee.height - Ne) / 2];
        T.drawImage(Ee, Qe, ge, wt, Ne * Fe / X, K, Y, ee, Fe);
      }
      T.globalAlpha = Be ? 0.5 : ue * ce, T.fillStyle = Be || "#000", T.fillRect(K, Y, ee, Fe), pe && (T.beginPath(), $e(), $e(1), T.globalAlpha = pe, T.fillStyle = "#fff", T.fill("evenodd")), T.restore();
    }
    function he() {
      for (const K of D) z(K, Q);
      D.clear();
    }
    return {
      el: E,
      /** Stand `frames` behind a cover `w` by `h`, whose average colour is `tint`. `among`
       * is for one out of the window: what its pictures may be fetched with. */
      show(K, Y, ee, X, ke, Te = null) {
        he(), j = { frames: K, w: Y, h: ee, look: X, tint: ke ?? [0.12, 0.12, 0.14] }, E.hidden = !1, g.add(Q), [G, P, F] = [0, 0, K.map(() => 0)];
        for (const ce of A(K.map(({ s: de }) => de), Q, Te)) D.add(ce);
        J(performance.now(), D.size > 0);
      },
      /** The cover is another size. */
      resize(K, Y) {
        j && (Object.assign(j, { w: K, h: Y }), J(performance.now()));
      },
      hide() {
        j && (he(), j = null, L = !1, E.hidden = !0, g.delete(Q), u.delete(Q), d.delete(Q));
      },
      /** Pointed at, or not any more. */
      open(K) {
        !j || G === Number(K) || ([F, G, P] = [B, Number(K), performance.now()], K || (P -= iu), d.add(Q), w(Q));
      },
      /** Selected, or not any more. */
      wash(K) {
        L !== K && (L = K, j && w(Q));
      },
      /** Where each card is drawn, by frame id, from the cover's top left corner. */
      boxes() {
        if (!j) return /* @__PURE__ */ new Map();
        const K = ql(j.look, j.frames.length, j.w, j.h, (Y) => B[Y]);
        return new Map(j.frames.map(({ id: Y }, ee) => [Y, K[ee]]));
      }
    };
  }
  return {
    create: I,
    /** Fetch these lists of pictures before there are decks for them, the nearest first, and
     * have those that are `close` ready to draw. What was coming the last time and is not now is
     * called off. `first` is before the covers, for a sheet that is moving.
     * @param {{ list: string[], close: boolean }[]} lists */
    ahead(E, T = !1) {
      if (!E.length && !i) return;
      const j = E.flatMap((L) => L.close ? L.list : []).slice(0, r / 2).reverse().filter((L) => !S(L)).reverse();
      m()?.postMessage({ lists: E.map(({ list: L }) => L), needs: j, waiting: [...o.keys()], first: T });
    },
    /** Resolves when all of these are in, or are not to be had. */
    ready(E) {
      return new Promise((T) => {
        const D = /* @__PURE__ */ new Set(), j = {
          came(L) {
            D.delete(L), D.size || T();
          }
        };
        for (const L of A(E, j)) D.add(L);
        D.size || T();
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
const Mb = 1.35, Eb = 1.55, Tb = 1.1, Ab = 25, Rb = 15;
function Pb({ size: n, speed: t }, a, r, s = !1) {
  const o = s ? Ab : Rb, l = r / 1e3, i = Math.log(n / a), c = (t + o * i) * l, u = Math.exp(-o * l), d = (i + c) * u, g = (t - o * c) * u;
  return Math.abs(d) < 4e-4 && Math.abs(g) < 0.01 ? { size: a, speed: 0 } : { size: a * Math.exp(d), speed: g };
}
function uu(n, t, a = null) {
  const r = t > n, s = (i, c) => r ? i / c : c / i, o = Gi.filter((i) => s(i, n) > 1);
  r || o.reverse();
  const l = o.filter((i) => s(i, n) <= (a ? Eb : Mb));
  return a ? l.find((i) => s(a(i), a(n)) >= Tb) ?? l.at(-1) ?? null : l.filter((i) => s(t, i) >= 1).at(-1) ?? l[0] ?? null;
}
const du = (n, t, a) => Math.log(n / t) / Math.log(a / t);
function zb(n, t) {
  if (!n) return 1;
  const a = Math.min(1, Math.max(0, (n < 0 ? 1 - t : t) * 1.3 - 0.3));
  return a * a * (3 - 2 * a);
}
function Ob({ middle: n, y: t, whole: a, head: r, foot: s, vh: o }) {
  return Math.min(r, Math.max(o - s - a, t - n));
}
function Lb(n, t, a, r) {
  const s = (b, m) => {
    const y = b.rows[m];
    return br(y, b.items, b.width, b.look).map(({ index: S, x: A, w: z, dy: I }) => ({
      index: S,
      x: A,
      y: y.top + I,
      w: z,
      h: y.height - I,
      top: y.top
    }));
  }, o = $n(n.rows, ...a), l = $n(t.rows, ...r);
  if (!o || !l) return [];
  const i = Math.min(n.rows[o[0]].from, t.rows[l[0]].from), c = Math.max(n.rows[o[1]].to, t.rows[l[1]].to), { ofA: u, ofB: d } = Nb(n.rows, t.rows, i, c, n.middle, a[1] - a[0]), g = [], h = ({ x: b, w: m }) => b + m <= 0 || b >= n.width, w = (b, [m, y]) => b.top + b.height >= m && b.top <= y;
  for (const [b, m] of u) {
    if (!w(n.rows[b], a) && !w(t.rows[m], r)) continue;
    const y = s(n, b), S = s(t, m), A = Math.max(y[0].index, S[0].index), z = Math.min(y[y.length - 1].index, S[S.length - 1].index), I = (E, T) => E[T - E[0].index];
    for (const E of y) {
      const { index: T } = E, D = T >= A && T <= z, j = T < A ? A : z, L = D ? I(S, T) : fu(E, I(y, j), I(S, j));
      g.push({ index: T, a: E, b: L, only: D ? 0 : -1, fade: D || h(L) ? 0 : -1 });
    }
    for (const E of S) {
      const { index: T } = E;
      if (T >= A && T <= z) continue;
      const D = T < A ? A : z, j = fu(E, I(S, D), I(y, D));
      g.push({ index: T, a: j, b: E, only: 1, fade: h(j) ? 0 : 1 });
    }
  }
  const x = (b, m, y, S, A) => {
    const [z, I] = ul(b.rows, i, c);
    for (let E = z; E <= I; E++) {
      if (S.has(E) || !w(b.rows[E], y)) continue;
      const T = Ib(b, m, S, E);
      for (const D of s(b, E)) {
        const j = T(D);
        g.push({ index: D.index, a: A < 0 ? D : j, b: A < 0 ? j : D, only: A, fade: A });
      }
    }
  };
  return x(n, t, a, u, -1), x(t, n, r, d, 1), g;
}
function ul(n, t, a) {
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
function Cb(n, t, a) {
  let [r] = ul(n, t, a), s = 0;
  for (; n[r] && n[r].from < a; r++)
    s += (Math.min(a, n[r].to) - Math.max(t, n[r].from)) * Math.log(n[r].height);
  return Math.exp(s / (a - t));
}
function Nb(n, t, a, r, s = 0, o = 1 / 0) {
  const [l, i] = ul(n, a, r), [c, u] = ul(t, a, r), d = [];
  for (let w = l, x = c; w <= i && x <= u; ) {
    const b = Math.min(n[w].to, t[x].to) - Math.max(n[w].from, t[x].from), m = Math.abs(n[w].top + n[w].height / 2 - s);
    b > 0 && d.push({ i: w, j: x, worth: b / (1 + 2 * m / o) }), n[w].to < t[x].to ? w++ : x++;
  }
  d.sort((w, x) => x.worth - w.worth);
  const g = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const { i: w, j: x } of d)
    g.has(w) || h.has(x) || (g.set(w, x), h.set(x, w));
  return { ofA: g, ofB: h };
}
function fu(n, t, a) {
  const r = a.h / t.h, o = n.x > t.x ? a.x + a.w + (n.x - t.x - t.w) * r : a.x + (n.x - t.x) * r, l = a.top;
  return { x: o, y: l + (n.y - n.top) * r, w: n.w * r, h: n.h * r, top: l };
}
function Ib(n, t, a, r) {
  const s = t.size / n.size, o = (h) => h.top + h.height / 2, l = (h) => {
    for (let w = r + h; n.rows[w] && Math.abs(w - r) < 12; w += h)
      if (a.has(w)) return { here: o(n.rows[w]), there: o(t.rows[a.get(w)]) };
    return null;
  }, i = o(n.rows[r]), c = l(-1), u = l(1), d = c ?? u ?? { here: n.middle, there: t.middle }, g = c && u ? c.there + (u.there - c.there) * (i - c.here) / (u.here - c.here) : d.there + (i - d.here) * s;
  return (h) => ({ ...h, y: h.y + g - i, top: h.top + g - i });
}
const vu = 2500, Db = 6e4, jb = 1500, hu = 2, Fb = 200, gu = 0.5, Bb = 2, Hb = 2, qb = 3e3, Ub = 4, pu = 1, Ul = 2, mu = 4, Wb = 3e7, Io = 1.2, Do = 110, Yb = 40, Kb = 2200, wu = 120, Gb = 450, Vb = 4, Xb = 80, _u = 150, Jb = 900, Zb = 4, Qb = 400, Es = 8, $b = 12, ey = 4, ty = 48, bu = 4, yu = 1, ny = 200, Rn = /* @__PURE__ */ new WeakMap();
function ay(n) {
  return Rn.get(n).photo.getBoundingClientRect();
}
function ry(n) {
  const { cards: t, photo: a, deck: r } = Rn.get(n), s = /* @__PURE__ */ new Map(), o = a.getBoundingClientRect();
  for (const [l, { x: i, y: c, w: u, h: d }] of r?.boxes() ?? [])
    s.set(l, new DOMRect(o.left + i, o.top + c, u, d));
  for (const l of t)
    l.hidden || s.set(Number(l.dataset.id), l.getBoundingClientRect());
  return s;
}
function sy(n, t, a) {
  const r = [], s = [], o = [], l = /* @__PURE__ */ new Map(), i = [], c = [], u = [];
  let d = null;
  const g = Sb({
    address: _c,
    online: _n,
    seen: (k) => it.has(Number(k.parentElement?.dataset.index)),
    most: _n ? 1200 : 400
  });
  let h = 0;
  const w = [];
  let x = 0, b = null, m = a.look ?? "plain", y = m, S = a.order ?? null, A = a.beside ?? !1, z = a.tall ?? Xs, I = Ns(z), E = 0, T = null, D = null, j = null, L = null, G = !1, P = !1, F = 0, B = 0, Q = 0, ne = a.onState || (() => {
  }), J = !0, se = 0, he = !1, K = !1, Y = null, ee = !1;
  const X = () => G || w.length > 0;
  function ke(k) {
    k.length && !r.length && (x = Math.max(x, Yn(k[0])));
    for (const R of k) (Yn(R) <= x ? r : w).push(R);
    a.folded?.(w.length ? Yn(w[0]) : null, b);
  }
  function Te(k) {
    if (F <= 0) return;
    const R = s.length, H = Ue ? Ue.began : I;
    if (h = Ko(s, r, h, F, k, m, S, A, H), s.length > R) {
      const W = s[s.length - 1];
      E = W.top + W.height + Nn;
      for (const ie of s.slice(R)) o.push(...Ll(ie, r, F, m));
    }
    de();
  }
  function ce() {
    const k = b ? b.reduce((ie, _e) => ie + (_e.t <= x ? _e.tiles : 0), 0) : D;
    if (k === null || X() || F <= 0 || h >= k) return 0;
    const R = s.length ? h / s.length : Math.max(1, F / I), H = s.length ? E / s.length : I + Nn, W = Math.round((k - h) / R * H);
    return Math.max(0, Math.min(W, Wb - E));
  }
  function de() {
    n.style.height = E + ce() + "px", t.style.top = Math.max(0, E - 1) + "px";
  }
  function we() {
    return window.scrollY - n.offsetTop;
  }
  function Be(k) {
    for (const ie of [c, i])
      for (let _e = ie.length - 1; _e >= 0; _e--)
        if (ie[_e].classList.contains("stacked") === k) return ie.splice(_e, 1)[0];
    const R = document.createElement("div");
    R.className = k ? "tile stacked" : "tile", R.tabIndex = -1;
    const H = document.createElement("div");
    H.className = "tile-photo";
    const W = document.createElement("img");
    return W.decoding = "async", W.draggable = !1, W.addEventListener("load", () => {
      Rn.get(R).thumbed = !0, Qe(R);
    }), W.addEventListener("error", () => R.classList.add("missing")), H.appendChild(W), R.appendChild(H), Rn.set(R, { img: W, photo: H, cards: [], frames: [], sharp: null, coming: null, halt: null, edge: 0, thumbed: !1, kept: !1, y: 0, w: 0, h: 0, tally: null, asked: !1, deck: null }), a.extend && a.extend(R), R;
  }
  function te(k, R, H = !1) {
    const W = Rn.get(R);
    for (const ie of [W.img, ...W.cards.map((_e) => _e.firstChild)])
      ie.complete || ie.removeAttribute("src");
    if (Ne(W), W.deck?.hide(), W.asked = W.thumbed = !1, R.classList.remove("loaded", "missing", "error", "found"), W.photo.style.backgroundImage = "", l.delete(k), mt.delete(k), W.kept = H && !R.contains(document.activeElement), W.kept) {
      c.push(R);
      return;
    }
    R.remove(), i.push(R);
  }
  function pe(k) {
    const R = Rn.get(k);
    if (!R.asked) return;
    R.cards.slice(0, R.frames.length).every((W) => W.firstChild.complete) && k.classList.add("dealt");
  }
  function ue(k, R) {
    const H = Rn.get(k);
    for (!d && !H.deck && (H.deck = g.create(), k.insertBefore(H.deck.el, H.photo)); d && H.cards.length < R; ) {
      const W = document.createElement("div");
      W.className = "print", W.hidden = !0;
      const ie = document.createElement("img");
      ie.decoding = "async", ie.draggable = !1, ie.fetchPriority = "low", ie.addEventListener("load", () => {
        W.classList.add("in"), pe(k);
      }), ie.addEventListener("error", () => pe(k)), W.appendChild(ie), k.insertBefore(W, k.firstChild), W.style.setProperty("--deep", String(H.cards.length + 1)), H.cards.push(W);
    }
    H.tally || (H.tally = document.createElement("span"), H.tally.className = "tally-chip", H.tally.textContent = "0", H.photo.appendChild(H.tally));
  }
  function me(k, R, H, W, ie, _e) {
    const Me = Rn.get(k);
    H.length && ue(k, H.length), k.classList.remove("dealt"), Me.frames = d ? H : [], Me.w = W, Me.h = ie, !d && H.length && Me.deck.show(H, W, ie, m, qe(R), _e && !ae ? null : () => ye(Number(k.dataset.index)));
    for (const Ge of Me.cards)
      Ge.hidden || (Ge.hidden = !0, Ge.className = "print");
    Me.tally && (Me.tally.firstChild.data = String(R.n));
  }
  function Je(k, R) {
    const H = Ki(m, k.frames.length, k.w, k.h);
    k.frames.forEach((W, ie) => {
      const _e = k.cards[ie];
      _e.dataset.id = String(W.id), _e.className = R ? "print" : "print prompt", _e.style.setProperty("--rest", He(H[ie].rest)), _e.style.setProperty("--open", He(H[ie].open)), _e.hidden = !1, _e.firstChild.src = _c(W.s);
    });
  }
  const tt = /* @__PURE__ */ new Set(), Fe = /* @__PURE__ */ new Map();
  let Pe = 0;
  const $e = (k, R) => a.sharp && !tt.has(k.s) && nm(k, R.w, R.h, devicePixelRatio);
  function Ee(k = we(), R = window.innerHeight) {
    if (!a.sharp || !J || Ue || d && ae >= Io) return;
    const H = d ? 0 : Math.min(R, ae * _u) * (he ? -1 : 1), W = [];
    for (const [ie, _e] of l) {
      const Me = Rn.get(_e), Ge = r[ie];
      if (!Me.edge && !$e(Ge, Me)) continue;
      const st = Me.y + Me.h / 2 - k - R / 2, at = Math.abs(st - H) - Me.h / 2, Lt = Math.max(Me.w, Me.h) * devicePixelRatio;
      Me.edge && at > R * 2 ? (Ne(Me), Qe(_e)) : es(Lt) > Me.edge && at < R && W.push({ el: _e, item: Ge, away: at, long: Lt });
    }
    W.sort((ie, _e) => ie.away - _e.away);
    for (const { el: ie, item: _e, long: Me } of W.slice(0, Vb - Pe)) Ve(ie, _e.s, Me);
  }
  async function Ve(k, R, H) {
    const W = Rn.get(k), ie = new Image();
    wt(W), W.coming = ie;
    const _e = new Promise((Me, Ge) => W.halt = Ge);
    W.edge = es(H), ie.alt = "", ie.draggable = !1, ie.src = tl(R, H), Pe++;
    try {
      const Me = ie.decode().catch((Ge) => {
        if (W.coming !== ie || _n || W.edge === es(1 / 0)) throw Ge;
        return W.edge = es(1 / 0), ie.src = tl(R), ie.decode();
      });
      await Promise.race([Me, _e]), W.coming === ie && et(W, R, ie);
    } catch {
      W.coming === ie && (W.coming = null, W.sharp || (W.edge = 0, tt.add(R)));
    }
    Qe(k), Pe--, Ee(Ae.top, Ae.vh);
  }
  function et(k, R, H) {
    k.sharp?.remove(), k.sharp = H, k.coming = null, k.img.after(H), Fe.delete(R), Fe.set(R, { img: H, edge: k.edge }), Fe.size > Xb && Fe.delete(Fe.keys().next().value);
  }
  function wt(k) {
    k.coming?.removeAttribute("src"), k.coming = null, k.halt?.();
  }
  function Ne(k) {
    k.sharp?.remove(), wt(k), k.sharp = null, k.edge = 0;
  }
  function Qe(k) {
    const R = Rn.get(k), H = r[Number(k.dataset.index)];
    if (!H || !R.thumbed) return;
    const W = !R.sharp && k.classList.contains("backed") && d?.clear(H.s) && $e(H, R);
    k.classList.toggle("loaded", !W);
  }
  let ge = null, xe = 0;
  function Re(k, R) {
    if (!d) return;
    const H = ae === 0;
    if (clearTimeout(xe), H || (xe = setTimeout(() => {
      !J || Ue || (ae = 0, Re(we(), window.innerHeight));
    }, Do)), ge && ge.tall === I && ge.still === H && ge.count === s.length && Math.abs(ge.top - k) < R / 4) return;
    ge = { top: k, tall: I, still: H, count: s.length };
    const ie = he ? -1 : 1, _e = k + R / 2 + ae * _u * ie, [Me, Ge] = he ? [bu, yu] : [yu, bu], st = $n(s, _e - R * (0.5 + Me), _e + R * (0.5 + Ge));
    if (!st) return d.want([]);
    const at = [];
    for (let cn = st[0]; cn <= st[1]; cn++) {
      const _a = s[cn], Ta = (_a.top + _a.height / 2 - _e) * ie;
      at.push({ row: _a, away: Ta < 0 ? -Ta * 2 : Ta });
    }
    at.sort((cn, _a) => cn.away - _a.away);
    const Lt = [];
    for (const { row: cn } of at)
      for (const { index: _a, w: Ta } of br(cn, r, F, m))
        (_i(Math.max(Ta, cn.height) * devicePixelRatio) || H && Lt.length < ny) && Lt.push(r[_a].s);
    d.want(Lt);
  }
  const He = ({ y: k, s: R }) => `translateY(${k.toFixed(2)}px) scale(${R.toFixed(4)})`;
  let rt = 0;
  function ht(k = we()) {
    if (clearTimeout(rt), rt = 0, m === "plain" || !J || !d) return;
    const R = window.innerHeight, H = k - R / 2, W = $n(s, H, H + R * 2);
    if (W)
      for (let ie = s[W[0]].from; ie < s[W[1]].to; ie++) {
        const _e = Rn.get(l.get(ie));
        if (!_e || _e.asked || (_e.asked = !0, !_e.frames.length)) continue;
        const Me = l.get(ie).classList.contains("backed");
        Je(_e, ae === 0 && !_e.kept && !Me && it.has(ie));
      }
  }
  let At = 0, le = 0, ae = 0, Ae = { top: 0, vh: window.innerHeight };
  function Ie({ top: k, vh: R }) {
    ae < Io ? (ht(k), Ee(k, R)) : (d || Ee(k, R), clearTimeout(rt), rt = setTimeout(() => {
      ae = 0, ht(), Ee();
    }, Do));
  }
  function ct(k, R, H, W, ie, _e) {
    let Me = l.get(k);
    const Ge = r[k];
    if (mt.delete(k)) {
      const st = Rn.get(Me);
      st.w = W, st.h = ie, st.deck?.resize(W, ie), Me.classList.contains("loaded") || u.push(k);
    }
    if (!Me) {
      const st = co(m, Ge);
      Me = Be(st.length > 0), Me.dataset.index = String(k);
      const at = Rn.get(Me).img;
      me(Me, Ge, st, W, ie, _e), at.fetchPriority = _e ? "high" : "low", Me.classList.remove("loaded", "missing"), at.src = Rs(Ge.s), at.complete && at.naturalWidth && (Rn.get(Me).thumbed = !0, Me.classList.add("loaded"));
      const Lt = d?.has(Ge.s) ?? !1;
      Me.classList.toggle("backed", Lt);
      const cn = $e(Ge, Rn.get(Me)) ? Fe.get(Ge.s) : null;
      cn && !cn.img.isConnected && cn.edge >= es(Math.max(W, ie) * devicePixelRatio) && (Rn.get(Me).edge = cn.edge, et(Rn.get(Me), Ge.s, cn.img)), Lt || u.push(k), a.fill && a.fill(Me, Ge), bt(Me), Me.isConnected || n.appendChild(Me), l.set(k, Me);
    }
    Rn.get(Me).y = H, Me.style.width = W + "px", Me.style.height = ie + "px", Me.style.transform = "translate(" + R + "px," + H + "px)";
  }
  function bt(k) {
    Rn.get(k).deck?.wash(k.dataset.selected === "on" && n.classList.contains("selecting"));
  }
  function qe(k) {
    return k.tint === void 0 && (k.tint = k.th ? a.average(k.th) : null), k.tint;
  }
  function Le(k, R) {
    R.th && (R.url === void 0 && (R.url = a.thumbHash(R.th)), R.url && (Rn.get(k).photo.style.backgroundImage = "url(" + R.url + ")"));
  }
  function ut() {
    Q = 0;
    const k = performance.now() + Ub, R = [];
    for (const W of u) {
      const ie = l.get(W);
      ie && !ie.classList.contains("loaded") && R.push(W);
    }
    R.sort((W, ie) => Number(it.has(ie)) - Number(it.has(W)));
    let H = 0;
    for (; H < R.length && performance.now() < k; ) {
      const W = R[H++];
      Le(l.get(W), r[W]);
    }
    u.length = 0;
    for (const W of R.slice(H)) u.push(W);
    u.length && (Q = requestAnimationFrame(ut));
  }
  const vt = /* @__PURE__ */ new Map(), xt = [];
  let gt = "";
  function $(k, R) {
    const H = o.length ? $n(o, k - R, k + R * 2) : null, W = H ? H.join() : "";
    if (W !== gt) {
      gt = W;
      for (const [ie, _e] of vt)
        H && ie >= H[0] && ie <= H[1] || (vt.delete(ie), _e.remove(), xt.push(_e));
      for (let ie = H?.[0] ?? 0; H && ie <= H[1]; ie++) {
        if (vt.has(ie)) continue;
        const _e = o[ie], Me = xt.pop() ?? a.makeHead();
        Me.dataset.head = String(ie), be(Me, _e), n.appendChild(Me), vt.set(ie, Me);
      }
    }
  }
  function be(k, R) {
    k.style.width = R.w + "px", k.style.height = R.height + "px", k.style.transform = "translate(" + R.x + "px," + R.top + "px)", a.fillHead(k, R, R.part ? [] : nt(R.at));
  }
  function je() {
    for (const k of vt.values())
      k.remove(), xt.push(k);
    vt.clear(), o.length = 0, gt = "";
  }
  function nt(k) {
    let R = k + 1;
    for (; R < r.length && !hi(r, R, S); ) R++;
    return r.slice(k, R);
  }
  let pt = 0;
  const mt = /* @__PURE__ */ new Set(), it = /* @__PURE__ */ new Set();
  let Mt = 0, Ce = 0;
  function ft(k, R, H) {
    cancelAnimationFrame(Mt), Mt = 0;
    const W = H ? 1 / 0 : performance.now() + Hb, ie = s[k[0]].from, _e = s[k[1]].to, Me = [];
    for (const rn of l.keys()) (rn < ie || rn >= _e) && Me.push(rn);
    const Ge = [];
    for (let rn = k[0]; rn <= k[1]; rn++) Ge.push(rn);
    const st = window.innerHeight, at = (rn) => rn.top < R + st && rn.top + rn.height > R, Lt = (rn) => at(rn) ? 0 : rn.top < R === he ? 1 : 2;
    Ge.sort((rn, Zn) => Lt(s[rn]) - Lt(s[Zn]) || (he ? Zn - rn : rn - Zn)), it.clear();
    for (const rn of Ge) {
      if (!at(s[rn])) break;
      for (let Zn = s[rn].from; Zn < s[rn].to; Zn++) it.add(Zn);
    }
    let cn = !1, _a = 0;
    const Ta = !Ze(R, st);
    for (const rn of Ge) {
      const Zn = s[rn];
      if (!(!mt.size && l.has(Zn.from) && l.has(Zn.to - 1))) {
        if (!(Ta && at(Zn)) && W < 1 / 0 && (cn = _a++ >= Bb || performance.now() > W))
          break;
        for (let Zs = Zn.from; Zs < Zn.to && Me.length; Zs++) {
          const Ro = Me.pop();
          te(Ro, l.get(Ro), !0);
        }
        Ft(Zn, at(Zn));
      }
    }
    for (const rn of c) rn.remove();
    for (i.push(...c.splice(0)); Me.length && !(cn ||= performance.now() > W); ) {
      const rn = Me.pop();
      te(rn, l.get(rn));
    }
    cn && (Mt = requestAnimationFrame(() => Rt())), u.length && !Q && (Q = requestAnimationFrame(ut));
  }
  function Ft(k, R) {
    for (const H of br(k, r, F, m))
      ct(H.index, H.x, k.top + H.dy, H.w, k.height - H.dy, R);
  }
  function Rt(k = !1) {
    if (!J || Ue) return;
    const R = window.innerHeight, H = window.scrollY, W = H - n.offsetTop, ie = performance.now();
    if (Ae = { top: W, vh: R }, H !== At) {
      he = H > 0 && H < At;
      const at = Math.max(1, ie - le);
      ae += (Math.abs(H - At) / at - ae) * (1 - Math.exp(-at / Yb)), At = se = H, le = ie;
    } else ie - le >= Do && (ae = 0);
    d?.paint({
      rows: s,
      items: r,
      width: F,
      look: m,
      top: W,
      upward: he,
      vh: R,
      whole: E,
      between: (at, Lt) => $n(s, at, Lt)
    }), Re(W, R), $(W, R);
    const _e = Ze(W, R), Me = _e ? gu : he ? Ul : pu, Ge = _e ? gu : he ? pu : Ul, st = $n(s, W - R * Me, W + R * (1 + Ge));
    if (st) {
      if (H !== pt && (pt = H, Ut = he ? Math.max(0, s[st[0]].from - Fb) : s[st[0]].from), clearTimeout(Ce), !k && ae >= Io && _e) {
        clearTimeout(rt), Ce = setTimeout(Rt, Do);
        return;
      }
      ae && Se(st, R), ft(st, W, k), Gt(st, R), ae || Se(st, R), Ie(Ae);
    }
  }
  const kt = /* @__PURE__ */ new Map();
  function Gt(k, R) {
    if (d || !a.readAhead || ae < Io) return;
    const H = he ? -1 : 1, W = Math.min(ae * Jb, R * Zb), ie = s[he ? k[0] : k[1]];
    for (let _e = (he ? k[0] : k[1]) + H; s[_e] && !(Math.abs(s[_e].top - ie.top) > W); _e += H)
      for (let Me = s[_e].from; Me < s[_e].to; Me++) {
        const { s: Ge } = r[Me];
        if (kt.has(Ge)) continue;
        const st = new Image();
        st.fetchPriority = "low", st.src = Rs(Ge), kt.set(Ge, st);
      }
    for (const [_e, Me] of kt) {
      if (kt.size <= Qb) break;
      Me.complete || Me.removeAttribute("src"), kt.delete(_e);
    }
  }
  let nn = -1;
  function ye(k) {
    const R = k - k % Es;
    return r.slice(R, R + Es).flatMap((H) => co(m, H).map(({ s: W }) => W));
  }
  function Se(k, R) {
    if (d || !a.readAhead || m === "plain") return;
    const H = he ? k[0] : k[1];
    if (H === nn) return;
    nn = H;
    const W = (at) => {
      const [Lt, cn] = $n(s, Ae.top - R * at, Ae.top + R * (1 + at)) ?? k;
      return [Math.floor(s[Lt].from / Es), Math.ceil(s[cn].to / Es)];
    }, [ie, _e] = W($b), Me = W(ey), Ge = Math.floor(s[H].from / Es), st = [];
    for (let at = ie; at < _e; at++) {
      const Lt = (at - Ge) * (he ? -1 : 1);
      st.push({ k: at, away: Lt < 0 ? -Lt * 2 : Lt, close: at >= Me[0] && at < Me[1] });
    }
    st.sort((at, Lt) => at.away - Lt.away), st.length = Math.min(st.length, ty), g.ahead(st.map(({ k: at, close: Lt }) => ({ list: ye(at * Es), close: Lt })), ae > 0);
  }
  function Ze(k, R) {
    const H = d && $n(s, k, k + R);
    if (!H) return !1;
    const W = s[H[0]].from, ie = s[H[1]].to;
    let _e = 0;
    for (let Me = W; Me < ie; Me++) d.has(r[Me].s) || _e++;
    return _e <= (ie - W) * 0.1;
  }
  function De(k = we()) {
    return F <= 0 || !J ? !1 : E - (k + window.innerHeight) < vu;
  }
  function Xe() {
    return a.readAhead && J && F > 0 && !X() && r.length < Db;
  }
  function ot() {
    Xe() ? Nt(!0) : d ? d.load() : Pt();
  }
  function Pt() {
    for (let k = 0; k < hu; k++) Jt();
  }
  let Et = Promise.resolve();
  function Nt(k = !1) {
    return P || X() || ee || (P = !0, Et = Mn(k)), Et;
  }
  function Vt(k) {
    typeof k.stacks == "number" ? (D = k.stacks, j = typeof k.total == "number" ? k.total : null, L = k.stacked ?? null) : typeof k.total == "number" && (D = k.total);
  }
  function zt(k, R) {
    T === null && (b = k.parts ?? null), ke(k.photos), T = k.next, G = T === null, Vt(k), Te(X()), d?.spoil(), Rt(), d?.load(), ne({ loading: !R, count: r.length, exhausted: X(), total: D, tiles: j, stacked: L });
  }
  async function _t() {
    const k = B, R = Y;
    let H = !1;
    ne({ loading: !0, exhausted: !1 });
    try {
      const W = await a.fetchPage(null);
      if (k !== B) return;
      const ie = [];
      Ko(ie, W.photos, 0, F, W.next === null, m, R.order, R.beside, I);
      const _e = ie.findIndex((Ge) => Ge.top > window.innerHeight - n.offsetTop), Me = W.photos.slice(0, ie[_e < 0 ? ie.length - 1 : _e]?.to ?? 0);
      if (await Bt(Me, R.pictures), k !== B) return;
      on(R.order, R.beside), zt(W, !1);
    } catch (W) {
      if (H = !0, k !== B) return;
      on(R.order, R.beside), ne({ error: String(W) });
    } finally {
      k === B && (P = !1, ne({ loading: !1, count: r.length, exhausted: X(), total: D, tiles: j, stacked: L }), !H && !X() && De() ? Nt() : H || ot());
    }
  }
  function Bt(k, R) {
    const H = k.filter(({ s: W }) => !d?.has(W)).map(({ s: W }) => {
      const ie = new Image();
      return R.push(ie), ie.fetchPriority = "high", ie.src = Rs(W), ie.decode().catch(() => {
      });
    });
    return d || H.push(g.ready(k.flatMap((W) => co(m, W).map(({ s: ie }) => ie)))), Promise.race([Promise.all(H), new Promise((W) => setTimeout(W, jb))]);
  }
  function on(k, R) {
    Y = null, Sa(), S = k, A = R;
    for (const [H, W] of Array.from(l)) te(H, W);
    g.ahead([]), nn = -1, r.length = 0, w.length = 0, x = 0, b = null, a.folded?.(null, null), s.length = 0, je(), u.length = 0, h = 0, E = 0, mn = fa = null, T = null, D = null, j = null, L = null, G = !1, n.style.height = "0px", d?.spoil(), se = 0, J && window.scrollTo(0, 0);
  }
  async function Mn(k) {
    const R = B;
    let H = !1;
    ne({ loading: !k, count: r.length, exhausted: X(), total: D, tiles: j, stacked: L });
    try {
      do {
        const W = await a.fetchPage(T);
        if (R !== B) return;
        zt(W, k);
      } while (!X() && De());
    } catch (W) {
      H = !0, R === B && ne({ error: String(W) });
    } finally {
      R === B && (P = !1, ne({ loading: !1, count: r.length, exhausted: X(), total: D, tiles: j, stacked: L }), H || ot());
    }
  }
  function fn() {
    w.length && (va(), x = Yn(w[0]), ke(w.splice(0)), Te(X()), d?.spoil(), Rt(), ne({ count: r.length, exhausted: X() }), De() ? Nt() : ot());
  }
  const Bn = /* @__PURE__ */ new Set();
  let Tn = 0, Ut = 0;
  function gn(k) {
    for (let R = 0; R < r.length; R++) {
      Ut >= r.length && (Ut = 0);
      const H = k(r[Ut]);
      if (H) return H;
      Ut++;
    }
    return null;
  }
  const $t = () => gn(({ s: k }) => Bn.has(k) || d?.has(k) ? null : k);
  function an(k) {
    const R = /* @__PURE__ */ new Set(), H = ({ s: _e }) => !R.has(_e) && !d.asked(_e), W = (_e) => H(_e) ? _e.s : null, ie = (_e) => co(m, _e).find(H)?.s;
    for (const _e of [W, ie])
      for (let Me; R.size < k && (Me = gn(_e)); ) R.add(Me);
    return [...R];
  }
  async function Jt() {
    if (!a.readAhead || a.sparing || Tn >= hu) return;
    Tn++;
    let k = 0;
    for (let R; J && !P && k < 3 && (R = $t()) !== null; ) {
      Bn.add(R);
      try {
        await (await fetch(Rs(R), { priority: "low" })).arrayBuffer(), k = 0;
      } catch {
        k++, Bn.delete(R), await new Promise((H) => setTimeout(H, 1e3));
      }
    }
    Tn--;
  }
  let Vn = 0;
  function ua() {
    J && (se = window.scrollY, !Vn && (Vn = requestAnimationFrame(() => {
      Vn = 0;
      const k = we();
      Rt(), ln && We(), De(k) && Nt();
    })));
  }
  let mn = null;
  function da() {
    const k = $n(s, we(), we() + window.innerHeight), R = [];
    if (k)
      for (const H of s.slice(k[0], k[1] + 1))
        for (let W = H.from; W < H.to; W++)
          R.push({ id: r[W].id, at: W, offset: H.top - we() });
    return R;
  }
  function or() {
    if (mn?.y === window.scrollY) return [mn.anchor];
    const k = da(), R = k.filter((H) => H.offset >= n.offsetTop);
    return R.length ? R : k;
  }
  function Xn(k, R = null) {
    Sa(), fa = ge = null;
    const H = R ?? da(), W = !d && !k && m === y;
    y = m;
    for (const [Ge, st] of Array.from(l))
      W && !st.classList.contains("backed") ? mt.add(Ge) : te(Ge, st);
    s.length = 0, je(), u.length = 0, h = 0, E = 0, d?.spoil();
    const ie = H.find((Ge) => Ge.offset >= n.offsetTop) ?? H[0];
    let _e = mn && mn.y === window.scrollY ? mn.anchor : ie;
    if (k) {
      k();
      const Ge = new Map(r.flatMap((at, Lt) => (at.m ?? [at]).map((cn) => [cn.id, Lt]))), st = H.filter((at) => Ge.has(at.id)).map((at) => ({ ...at, at: Ge.get(at.id), by: Math.abs(Ge.get(at.id) - at.at) }));
      _e = st.reduce((at, Lt) => Lt.by < at.by ? Lt : at, st[0]);
    }
    Te(X());
    const Me = _e && s.find((Ge) => Ge.to > _e.at);
    Me && window.scrollY > 0 ? (window.scrollTo(0, Me.top + n.offsetTop - _e.offset), mn = { anchor: _e, y: window.scrollY }) : mn = null, Rt(!0);
    for (const Ge of mt) te(Ge, l.get(Ge));
    a.laid?.(), De() && Nt();
  }
  let Ue = null, fa = null;
  const Mr = () => J && d !== null && Ze(we(), window.innerHeight);
  function Hr(k, R) {
    const H = k.rows.find((W) => W.to > R.at) ?? k.rows[k.rows.length - 1];
    return k.middle = R.at < 0 ? 0 : H.top + H.height / 2, k;
  }
  function qr(k) {
    const R = -xa(k), H = $n(k.rows, R, R + window.innerHeight) ?? [0, 0], { from: W } = k.rows[H[0]], { to: ie } = k.rows[H[1]];
    return (_e) => Cb(ja(_e).rows, W, ie);
  }
  function ja(k) {
    let R = Ue.views.get(k);
    if (R) return R;
    R = k === Ue.began ? { rows: s, packed: h } : { rows: [] }, R.packed ??= Ko(R.rows, r, 0, F, X(), m, S, A, k);
    const H = R.rows[R.rows.length - 1];
    return Object.assign(R, { size: k, items: r, width: F, look: m, whole: H.top + H.height + Nn }), Ue.views.set(k, Hr(R, Ue.anchor)), R;
  }
  function Ga() {
    const k = window.scrollY;
    if (!Ue && fa?.y === k) return fa.anchor;
    if (k <= 0) return { at: -1, y: n.offsetTop };
    const R = (n.offsetTop + window.innerHeight) / 2, [H] = $n(s, we() + R, we() + R), W = (_e) => Math.abs(_e.x + _e.w / 2 - F / 2), { index: ie } = br(s[H], r, F, m).reduce((_e, Me) => W(Me) < W(_e) ? Me : _e);
    return { at: ie, y: s[H].top + s[H].height / 2 - we() };
  }
  function gs(k) {
    const R = performance.now();
    if (!Ue) {
      const H = Ga(), W = n.offsetTop;
      Ue = {
        began: I,
        views: /* @__PURE__ */ new Map(),
        a: null,
        b: null,
        near: null,
        ahead: null,
        anchor: H,
        size: I,
        speed: 0,
        y: window.scrollY,
        since: 0,
        dragged: !1,
        then: R,
        head: W,
        foot: document.documentElement.scrollHeight - W - n.offsetHeight,
        signs: [],
        frame: requestAnimationFrame(Er)
      }, Ue.a = ja(I), clearTimeout(Ce), clearTimeout(rt), cancelAnimationFrame(Mt);
    }
    Ue.dragged = R - Ue.since < wu, Ue.since = R, z = k, I = Ns(k);
  }
  const xa = (k) => Ob({
    middle: k.middle,
    y: Ue.anchor.y,
    whole: k.whole,
    head: Ue.head,
    foot: X() ? Ue.foot : 1 / 0,
    vh: window.innerHeight
  });
  function Js(k) {
    const R = Ue.dragged && k - Ue.since < wu;
    let H = R ? z : I;
    if (Ue.b && !R) {
      const { a: { size: W }, b: { size: ie } } = Ue;
      if (H > Math.min(W, ie) && H < Math.max(W, ie)) {
        const _e = qr(Ue.a);
        H = du(_e(I), _e(W), _e(ie)) < 0.5 ? W : ie;
      }
    }
    for (Object.assign(Ue, Pb(Ue, H, Math.min(40, k - Ue.then), R), { then: k }); ; ) {
      if (!Ue.b) {
        const { size: ie, a: _e } = Ue;
        if (ie === _e.size) return 0;
        const Me = ie > _e.size ? Math.max(ie, H) : Math.min(ie, H), Ge = uu(_e.size, Me, R ? qr(_e) : null);
        if (Ge === null) return 0;
        Ue.b = ja(Ge);
      }
      const W = du(Ue.size, Ue.a.size, Ue.b.size);
      if (W > 0 && W < 1) return W;
      W >= 1 && (Ue.a = Ue.b), Ue.b = null;
    }
  }
  function Er() {
    const k = performance.now(), R = window.innerHeight, H = window.scrollY;
    if (Math.abs(H - Ue.y) > R) {
      Ue.anchor = Ga();
      for (const Lt of Ue.views.values()) Hr(Lt, Ue.anchor);
      Ue.near = Ue.ahead = null;
    } else H !== Ue.y && (Ue.anchor = { ...Ue.anchor, y: Ue.anchor.y - (H - Ue.y) });
    Ue.y = H;
    const W = Js(k), { a: ie } = Ue, _e = Ue.b ?? ie, Me = [ie, _e].map(xa), Ge = (Lt) => Lt?.a === ie && Lt.b === _e && Lt.spans.every(([cn, _a], Ta) => -Me[Ta] >= cn && R - Me[Ta] <= _a);
    Ge(Ue.near) ? Ue.b && lr(R) : (Ue.near = Ge(Ue.ahead) ? Ue.ahead : ps(ie, _e, R), Ue.ahead = null, ms(Ue.near, R), Ur());
    const { near: st } = Ue, at = H - Ue.head;
    n.classList.add("zooming"), d.glide(st, Me.map((Lt, cn) => Lt + st.down[cn]), W, { width: F, top: at, vh: R }), Tr(Me, W, at), !Ue.b && Ue.size === I && k - Ue.since > Gb ? ir() : Ue.frame = requestAnimationFrame(Er);
  }
  function ps(k, R, H) {
    const W = H * 0.4, ie = [k, R].map(xa).map((Ge) => [-Ge - W, H - Ge + W]), _e = Lb(k, R, ie[0], ie[1]), Me = Wr(R, 1, _e);
    return k !== R && Me.push(...Wr(k, 0, _e)), { a: k, b: R, near: _e, items: r, look: m, down: ie.map(([Ge]) => Ge), spans: ie, signs: Me };
  }
  function ms(k, R) {
    const [{ down: H }, W] = [k, R / 2 + R * 0.4], ie = [];
    for (const { index: _e, a: Me, b: Ge } of k.near)
      _i(Math.max(Me.w, Me.h, Ge.w, Ge.h) * devicePixelRatio) && ie.push({ s: r[_e].s, away: Math.abs(Ge.y + Ge.h / 2 - H[1] - W) });
    ge = null, d.want(ie.sort((_e, Me) => _e.away - Me.away).map(({ s: _e }) => _e));
  }
  function lr(k) {
    if (Ue.ahead) return;
    const { a: R, b: H } = Ue, W = H.size > R.size ? 1 / 0 : 0;
    let ie = !1;
    const _e = qr(H), Me = uu(H.size, W, (Ge) => Ue.views.has(Ge) ? _e(Ge) : ie ? W : (ie = !0, _e(Ge)));
    Me !== null && !ie && (Ue.ahead = ps(H, ja(Me), k));
  }
  function Ur() {
    for (const { el: k } of Ue.signs) k.remove();
    Ue.signs = Ue.near.signs, n.append(...Ue.signs.map(({ el: k }) => k));
  }
  function Wr(k, R, H) {
    const W = /* @__PURE__ */ new Map();
    for (const st of H)
      (R ? st.only >= 0 : st.only < 0) && W.set(st.index, st);
    const ie = [];
    if (!W.size) return ie;
    const _e = Math.max(...W.keys()), Me = Math.min(...W.keys()), Ge = k.rows.filter((st) => st.to > Me && st.from <= _e);
    for (const st of Ge.flatMap((at) => Ll(at, r, F, m))) {
      const at = W.get(st.at);
      if (!at) continue;
      const Lt = a.makeHead();
      Lt.classList.add("adrift"), be(Lt, st);
      const cn = R ? at.b : at.a;
      st.part && (Lt.style.width = st.w + "px"), ie.push({ el: Lt, box: at, right: st.x - cn.x, down: st.top - cn.top });
    }
    return ie;
  }
  function Tr(k, R, H) {
    for (const { el: W, box: ie, right: _e, down: Me } of Ue.signs) {
      const Ge = ie.a.top + k[0], st = ie.a.x + (ie.b.x - ie.a.x) * R + _e, at = Ge + (ie.b.top + k[1] - Ge) * R + Me + H;
      W.style.transform = "translate(" + st.toFixed(2) + "px," + at.toFixed(2) + "px)", ie.only && (W.style.opacity = zb(ie.only, R).toFixed(3));
    }
  }
  function Sa() {
    if (Ue) {
      cancelAnimationFrame(Ue.frame);
      for (const { el: k } of Ue.signs) k.remove();
      Ue = null, n.classList.remove("zooming"), d?.rest();
    }
  }
  function ir() {
    const { a: k, anchor: R } = Ue, H = Math.round(Ue.head - xa(k));
    if (Sa(), k.rows !== s) {
      for (const [W, ie] of Array.from(l)) te(W, ie);
      je(), u.length = 0, s.length = 0;
      for (const W of k.rows) {
        s.push(W);
        for (const ie of Ll(W, r, F, m)) o.push(ie);
      }
      h = k.packed, E = k.whole, Te(X());
    }
    if (mn = null, !J) {
      se = H;
      return;
    }
    window.scrollY !== H && window.scrollTo(0, H), At = se = window.scrollY, le = performance.now(), ae = 0, fa = { anchor: R, y: window.scrollY }, Rt(), a.laid?.(), De() && Nt();
  }
  function va() {
    Ue && (Ue.a = ja(I), ir());
  }
  async function Ar() {
    const k = ++B;
    P = !0, ne({ loading: !0 });
    const R = () => {
      if (!a.readAhead) return r.length;
      const Ge = $n(s, we(), we() + window.innerHeight * (1 + Ul));
      return Ge ? s[Ge[1]].to : 0;
    }, H = [], W = /* @__PURE__ */ new Map(), ie = () => {
      if (!ee || window.scrollY <= 0) return H.length >= R();
      const Ge = or(), st = Ge.filter((at) => W.has(at.id)).map((at) => W.get(at.id));
      return st.length * 2 > Ge.length && H.length >= Math.max(...st) + 2 * da().length;
    };
    let _e = null, Me = !1;
    try {
      do {
        const st = await a.fetchPage(_e);
        if (k !== B) return;
        _e === null && (b = st.parts ?? null);
        for (const at of st.photos) {
          if (ee) for (const Lt of at.m ?? [at]) W.set(Lt.id, H.length);
          H.push(at);
        }
        _e = st.next, Vt(st);
      } while (_e !== null && !ie());
      const Ge = ee ? or() : null;
      ee = !1, P = !1, T = _e, G = _e === null, Xn(() => {
        r.length = 0, w.length = 0, ke(H);
      }, Ge);
    } catch (Ge) {
      Me = !0, k === B && ne({ error: String(Ge) });
    } finally {
      k === B && (Me && (P = !1), ne({ loading: !1, count: r.length, exhausted: X(), total: D, tiles: j, stacked: L }), Me || ot());
    }
  }
  function Yr() {
    if (!J) return;
    const k = n.clientWidth;
    k === F || k <= 0 || (F = k, Xn());
  }
  let Kr = !1, ln = null, Ma = 0, na = null, Va = !1;
  function oe(k, R) {
    const H = n.getBoundingClientRect();
    return { x: k - H.left, y: R - H.top };
  }
  function Oe(k) {
    na || (na = document.createElement("div"), na.className = "marquee", n.appendChild(na)), na.hidden = !1, na.style.width = k.right - k.left + "px", na.style.height = k.bottom - k.top + "px", na.style.transform = "translate(" + k.left + "px," + k.top + "px)";
  }
  function We() {
    if (!ln) return;
    const { x: k, y: R } = oe(ln.cx, ln.cy);
    if (!ln.live) {
      if (Math.abs(k - ln.ax) < mu && Math.abs(R - ln.ay) < mu) return;
      ln.live = !0, a.sweepStart(ln.index === null ? null : r[ln.index], ln.index);
    }
    const H = {
      left: Math.min(ln.ax, k),
      right: Math.max(ln.ax, k),
      top: Math.min(ln.ay, R),
      bottom: Math.max(ln.ay, R)
    };
    Oe(H), a.sweepMove(Cl(s, r, F, H, m).map((W) => r[W]));
  }
  function St(k) {
    if (va(), Va = !1, !Kr || k.button !== 0 || k.shiftKey) return;
    const { x: R, y: H } = oe(k.clientX, k.clientY), ie = Cl(s, r, F, { left: R, top: H, right: R, bottom: H }, m);
    ln = {
      ax: R,
      ay: H,
      cx: k.clientX,
      cy: k.clientY,
      index: ie.length ? ie[0] : null,
      live: !1
    }, window.addEventListener("pointermove", Ot), window.addEventListener("pointerup", Zt), window.addEventListener("pointercancel", Zt);
  }
  function Ot(k) {
    ln && (ln.cx = k.clientX, ln.cy = k.clientY, !Ma && (Ma = requestAnimationFrame(() => {
      Ma = 0, We();
    })));
  }
  function Zt(k) {
    if (!ln) return;
    window.removeEventListener("pointermove", Ot), window.removeEventListener("pointerup", Zt), window.removeEventListener("pointercancel", Zt), cancelAnimationFrame(Ma), Ma = 0, ln.cx = k.clientX, ln.cy = k.clientY, We();
    const R = ln.live;
    ln = null, na && (na.hidden = !0), R && (Va = !0, a.sweepEnd());
  }
  n.addEventListener("pointerdown", St);
  function dn(k) {
    const R = k.target.closest(".tile");
    if (R || !d) return R;
    const { x: H, y: W } = oe(k.clientX, k.clientY), [ie] = Cl(s, r, F, { left: H, top: W, right: H, bottom: W }, m);
    return ie === void 0 ? null : (Rt(!0), l.get(ie) ?? null);
  }
  function Jn(k) {
    if (Va) {
      Va = !1;
      return;
    }
    const R = k.target.closest(".day");
    if (R) {
      a.head(o[Number(R.dataset.head)], k);
      return;
    }
    const H = dn(k);
    if (!H || !n.contains(H)) return;
    const W = Number(H.dataset.index), ie = r[W];
    ie && a.activate && a.activate(ie, k, H, W);
  }
  n.addEventListener("click", Jn);
  let Fa = null;
  const Gr = matchMedia("(prefers-reduced-motion: reduce)");
  function ha(k) {
    const R = Rn.get(k.target.closest(".tile"));
    for (const W of R?.cards ?? []) W.classList.remove("prompt");
    const H = k.type === "pointerover" && k.pointerType === "mouse" && !Gr.matches ? R?.deck : null;
    H !== Fa && (Fa?.open(!1), H?.open(!0), Fa = H);
  }
  n.addEventListener("pointerover", ha), n.addEventListener("pointerleave", ha);
  const xn = new MutationObserver(g.redraw);
  xn.observe(document.documentElement, { attributeFilter: ["data-theme"] });
  function En(k) {
    const R = a.menu && dn(k);
    if (!R) return;
    const H = Number(R.dataset.index);
    r[H] && a.menu(r[H], k, R, H);
  }
  n.addEventListener("contextmenu", En), window.addEventListener("scroll", ua, { passive: !0 });
  let In = 0;
  const cr = new ResizeObserver(() => {
    clearTimeout(In), In = setTimeout(Yr, 100);
  });
  cr.observe(n);
  const ws = new IntersectionObserver(
    (k) => {
      J && k.some((R) => R.isIntersecting) && Nt();
    },
    { rootMargin: "0px 0px " + vu + "px 0px" }
  );
  ws.observe(t);
  let _s = 3, bs = 0;
  function Ea() {
    !a.readAhead || a.sparing || _s-- <= 0 || (ge = null, d = _b(n, {
      next: (k) => J ? an(k) : [],
      colour: qe,
      arrived: () => {
        d.freshen() && Rt();
      },
      idle: Pt,
      lost: () => {
        d = null, Sa(), Xn(), ot(), bs = setTimeout(() => {
          Ea(), ot();
        }, qb);
      }
    }));
  }
  return F = n.clientWidth, Nt(), Ea(), {
    // Start over on a new predicate. The generation bump is what makes an
    // in-flight page from the previous one land nowhere.
    reset(k = null, R = !1) {
      B++, ee = !1;
      for (const H of Y?.pictures ?? []) H.complete || H.removeAttribute("src");
      if (a.readAhead && r.length) {
        Y = { order: k, beside: R, pictures: [] }, P = !0, Et = _t();
        return;
      }
      P = !1, on(k, R), Rt(), Nt();
    },
    // The size of the whole answer, for the endpoints that do not carry it in
    // the page envelope. Triage's is a by-product of the counts the rule bar
    // already asks for, so it arrives beside the first page rather than in
    // front of it — a second query would put 220 ms before the first paint.
    setTotal(k) {
      const R = typeof k == "number" ? k : null;
      R !== D && (D = R, de(), ne({ total: D }));
    },
    // Re-bind every mounted tile. For a change to state the tiles *display* but
    // do not own — the saved rule set — which `fill` would otherwise not be
    // asked about again until each tile happened to be recycled back into view.
    refill() {
      for (const [k, R] of vt) a.fillHead(R, o[k], nt(o[k].at));
      if (a.fill)
        for (const [k, R] of l)
          a.fill(R, r[k]), bt(R);
    },
    /** Draw the stacks another way or not at all, lay the rows out by day or not, and make
     * them another height. The reader stays where they are. */
    setLook(k, R = z, H = S, W = A) {
      Y && (Object.assign(Y, { order: H, beside: W }), [H, W] = [S, A]);
      const ie = k === m && H === S && W === A;
      if (!(ie && R === z)) {
        if (ie && (Ue || Mr())) {
          gs(R);
          return;
        }
        m = k, z = R, I = Ns(R), S = H, A = W, F = n.clientWidth, Xn(), ot();
      }
    },
    /** Hand the window to another sheet, or take it back exactly where it was left. */
    setActive(k) {
      k !== J && (J = k, va(), clearTimeout(rt), k && (window.scrollTo(0, se), Yr(), Rt(!0), K ? this.refresh() : De() ? Nt() : ot()));
    },
    /** Show the same view again as the server now answers it, without moving. */
    refresh() {
      return K = !J, K ? Promise.resolve() : (Y ? this.reset(Y.order, Y.beside) : Et = Ar(), Et);
    },
    /** The same photographs, stacked another way. The reader stays where they are. */
    regroup() {
      return ee = !0, this.refresh();
    },
    /** One item and its element, which is null when it is not on screen. */
    at(k) {
      return { item: r[k], tile: l.get(k) ?? null };
    },
    /** The index of the tile that draws a photograph, or stands for it, reading pages
     * until it turns up; -1 if it is not in this view. */
    async indexOf(k) {
      const R = (W) => W.id === k || W.m?.some((ie) => ie.id === k);
      let H = 0;
      for (; ; ) {
        for (; H < r.length; H++) if (R(r[H])) return H;
        if (w.length) {
          fn();
          continue;
        }
        if (G) return -1;
        const W = r.length;
        if (await Nt(), r.length === W) return -1;
      }
    },
    /** Ring a mounted tile for a moment, so the eye finds it. */
    flash(k) {
      Ue && (va(), Rt(!0));
      const R = l.get(k);
      R && (R.classList.add("found"), setTimeout(() => R.classList.remove("found"), Kb));
    },
    // Walk to one tile: read pages until it has a box, scroll it to the middle of the
    // window, mount it, and hand back the item with its element. `packed` and not
    // `items.length`, because a trailing partial row is held back until the next page.
    async walkTo(k) {
      for (va(); k >= h && !X(); ) {
        const ie = h;
        if (await Nt(), h === ie) break;
      }
      const R = s.find((ie) => ie.to > k);
      if (!R) return null;
      const H = Math.max(0, (window.innerHeight - R.height) / 2);
      window.scrollTo(0, Math.max(0, n.offsetTop + R.top - H)), Rt(!0);
      const W = l.get(k);
      return W ? { item: r[k], tile: W } : null;
    },
    /** Be done with a zoom that is on its way, before asking where anything is. */
    finishZoom: va,
    unfold: fn,
    // Put the keyboard back on a tile. The overlay hands focus back on the way
    // out, and after a walk that is a different tile from the one it opened on.
    focus(k) {
      l.get(k)?.focus({ preventScroll: !0 });
    },
    // Whether a press on the canvas rubber-bands. Select mode turns on and off
    // under a sheet that outlives the toggle, exactly as the tickboxes do.
    setSweeping(k) {
      Kr = k;
    },
    /** Everything from one day, by the index of any tile in it: `{from, day, items}`. Reads
     * pages until the day is whole, and has no items if that could not be done: a page
     * failed, or the sheet was changed meanwhile. */
    async dayAround(k) {
      const R = B, H = Br(r, k, S);
      let W = k;
      for (; !hi(r, W, S); ) W--;
      for (; ; ) {
        const ie = nt(W), _e = r.length;
        if (X() || W + ie.length < _e - Yi) return { from: W, day: H, items: ie };
        if (await Nt(), R !== B || r.length === _e) return { from: k, day: null, items: [] };
      }
    },
    // The items between two indices, inclusive, in the order the sheet holds
    // them — which is the order the grid is sorted in. Shift-click's range: the
    // gesture knows two tiles and this is what lies between them.
    itemsBetween(k, R) {
      return r.slice(Math.min(k, R), Math.max(k, R) + 1);
    },
    destroy() {
      B++, J = !1, n.removeEventListener("click", Jn), n.removeEventListener("pointerover", ha), n.removeEventListener("pointerleave", ha), xn.disconnect(), g.destroy(), n.removeEventListener("contextmenu", En), clearTimeout(rt), n.removeEventListener("pointerdown", St), window.removeEventListener("pointermove", Ot), window.removeEventListener("pointerup", Zt), window.removeEventListener("pointercancel", Zt), window.removeEventListener("scroll", ua), cr.disconnect(), ws.disconnect(), clearTimeout(In), clearTimeout(Ce), clearTimeout(bs), cancelAnimationFrame(Mt), cancelAnimationFrame(Q), Sa(), d?.destroy(), cancelAnimationFrame(Ma), na?.remove();
    }
  };
}
var oy = /* @__PURE__ */ M("<small> </small>"), ly = /* @__PURE__ */ M('<div class="fold svelte-14p18vi"><button> <strong> </strong></button> <span> </span> <!></div>'), iy = /* @__PURE__ */ M('<!> <div class="entry svelte-14p18vi"></div> <main><div class="sentinel"></div></main> <!>', 1);
function ku(n, t) {
  Dt(t, !0);
  let a = re(t, "key", 3, ""), r = re(t, "grouped", 3, ""), s = re(t, "total", 3, null), o = re(t, "triage", 3, !1), l = re(t, "look", 3, "plain"), i = re(t, "tall", 3, Xs), c = re(t, "active", 3, !0), u = re(t, "dated", 3, null), d = re(t, "dates", 3, "above"), g = re(t, "excludedDirs", 19, () => []), h = re(t, "selecting", 3, !1), w = re(t, "selectedKeys", 19, () => []), x = re(t, "onActivate", 3, () => {
  }), b = re(t, "onMenu", 3, null), m = re(t, "onDay", 3, () => {
  }), y = re(t, "onOverride", 3, async () => null), S = re(t, "onExcludeFolder", 3, () => {
  }), A = re(t, "onState", 3, () => {
  }), z = re(t, "onSweepStart", 3, () => {
  }), I = re(t, "onSweepMove", 3, () => {
  }), E = re(t, "onSweepEnd", 3, () => {
  }), T = /* @__PURE__ */ Z(null), D = /* @__PURE__ */ Z(null), j = /* @__PURE__ */ Z(null), L = null, G = "", P = "";
  const F = /* @__PURE__ */ q(() => new Set(w())), B = { null: "exclude", exclude: "include", include: "clear" };
  function Q($) {
    const be = $.toLowerCase().startsWith(Ws.toLowerCase()) ? $.slice(Ws.length + 1) : $;
    return be.length > 64 ? "…" + be.slice(-64) : be;
  }
  function ne($) {
    const be = document.createElement("div");
    be.className = "tile-path", $.appendChild(be);
    const je = document.createElement("button");
    je.className = "chip", je.type = "button", $.appendChild(je);
    const nt = document.createElement("button");
    nt.className = "dirchip", nt.type = "button", nt.textContent = "Exclude folder", $.appendChild(nt);
  }
  function J($, be) {
    const je = $.querySelector(".tile-path");
    je && (je.textContent = be.p ? Q(be.p) : "");
    const nt = $.querySelector(".dirchip");
    if (nt) {
      const mt = Bd(be.p ?? ""), it = mt !== "" && Ui(g(), mt);
      nt.hidden = mt === "", nt.disabled = it, nt.dataset.state = it ? "exclude" : "none", nt.title = it ? `Already excluded: ${mt}` : `Exclude everything in ${mt}, subfolders too`;
    }
    const pt = $.querySelector(".chip");
    pt && (pt.dataset.state = be.o || "none", pt.textContent = be.o === "exclude" ? "Excluded" : be.o === "include" ? "Kept" : "Exclude this file", pt.title = be.o === "exclude" ? "You excluded this file. Click to keep it" : be.o === "include" ? "You kept this file. Click to let the rules decide" : "The rules decide this file. Click to exclude it");
  }
  const se = /* @__PURE__ */ q(() => d() === "off" ? null : u()), he = /* @__PURE__ */ q(() => d() === "beside"), K = Y_();
  let Y = !0, ee = !1;
  function X() {
    if (Y && e(T).clientWidth > 0) {
      const $ = Ns(i());
      K.update(L.itemsBetween(0, 1 / 0), e(T).clientWidth, l(), ee, e(se), e(he), $), Y = !1;
    }
    return K;
  }
  const ke = ($) => c() ? X().dayAt($) : void 0;
  let Te = /* @__PURE__ */ Z(
    []
    // for the years down the edge; none until the whole view has been read
  );
  function ce() {
    Y = !0, e(se) && requestIdleCallback(() => {
      e(T) && e(se) && p(Te, X() && ee ? K.months() : []);
    });
  }
  let de = null;
  function we($) {
    const be = $.target.closest(".tile");
    if (!be || $.ctrlKey || $.altKey || $.metaKey) return;
    const je = Number(be.dataset.index);
    if ($.key === "Tab" && $.shiftKey) {
      e(j).tabIndex = -1, setTimeout(() => e(j).tabIndex = 0);
      return;
    }
    if ($.key === "Enter" || $.key === " " && h()) {
      $.preventDefault(), $.repeat || x()(L.at(je).item, be, je, $.shiftKey);
      return;
    }
    const nt = X().step(je, $.key, window.innerHeight - e(T).offsetTop, de);
    nt && ($.preventDefault(), de = nt.goal, nt.at !== je && Be(nt.at));
  }
  async function Be($) {
    te($), L.at($).tile || await L.walkTo($), L.focus($);
  }
  function te($) {
    const { top: be, height: je, lead: nt } = K.rowOf($), pt = be - nt, mt = je + nt, it = h() ? 78 : 14, Mt = pt + mt + e(T).offsetTop + it - window.innerHeight;
    window.scrollY > pt ? window.scrollTo(0, pt) : window.scrollY < Mt && window.scrollTo(0, Mt);
  }
  function pe() {
    L.finishZoom();
    const $ = X().firstBelow(window.scrollY);
    $ >= 0 && Be($);
  }
  function ue($) {
    const be = $.target.closest(".tile"), je = be && L.at(Number(be.dataset.index)).item;
    if (!je) return;
    const nt = je.d ? _r(je.d) : "No date";
    be.setAttribute("role", "button"), be.setAttribute("aria-label", je.n > 1 ? `${nt}, stack of ${je.n}` : nt);
  }
  function me() {
    e(j).tabIndex = 0, e(j).addEventListener("focus", pe), e(T).addEventListener("keydown", we), e(T).addEventListener("pointerdown", () => de = null), e(T).addEventListener("focusin", ue);
  }
  function Je($) {
    const be = document.createElement("span");
    be.className = "tick", $.appendChild(be);
  }
  function tt($, be) {
    $.dataset.selected = e(F).has(il(be)) ? "on" : "off";
  }
  function Fe() {
    const $ = document.createElement("div");
    $.className = "day", $.setAttribute("role", "heading"), $.setAttribute("aria-level", "2");
    const be = document.createElement("button");
    be.type = "button", be.className = "day-name", be.tabIndex = -1;
    const je = document.createElement("button");
    return je.type = "button", je.className = "day-all", je.tabIndex = -1, $.append(be, je), $;
  }
  function Pe($, be, je, nt) {
    const pt = Ig(be, je);
    $.replaceChildren(...["date", "weekday", "month", "year"].map((mt) => {
      const it = document.createElement("span");
      return it.className = mt, it.textContent = pt[mt], it;
    })), $.classList.toggle("first", je), $.classList.toggle("leads", nt);
  }
  let $e = /* @__PURE__ */ Z(
    null
    // the next part that is folded away
  ), Ee = /* @__PURE__ */ Z(
    []
    // of somebody's photographs: `{t, title, about, photos}`
  );
  function Ve($, be) {
    const je = e(Ee).find((mt) => mt.t === be), nt = document.createElement("strong");
    nt.textContent = je?.title ?? "";
    const pt = document.createElement("span");
    pt.textContent = je?.about ?? "", $.replaceChildren(nt, ` ${je?.photos.toLocaleString() ?? ""}`, pt), $.title = "";
  }
  function et($, { day: be, month: je, w: nt, beside: pt, leads: mt, part: it = 0 }, Mt) {
    $.classList.toggle("beside", pt === !0), $.classList.toggle("part", it > 0);
    const [Ce, ft] = $.children;
    if (Ce.disabled = it > 0, it) return Ve(Ce, it);
    pt ? Pe(Ce, be, je, mt) : Ce.replaceChildren(...Dg(be, je, nt).flatMap(([Gt, nn], ye) => {
      const Se = document.createElement("strong");
      return Se.textContent = Gt, [ye ? " · " : "", Se, nn && " " + nn];
    }));
    const Ft = be ? _r(be) : "No date";
    Ce.title = h() || !be ? "" : `See only ${Ft}`;
    const Rt = h() ? Mt.filter((Gt) => e(F).has(il(Gt))).length : 0, kt = Rt ? Rt === Mt.length ? "all" : "some" : "none";
    ft.dataset.state = kt, ft.title = kt === "all" ? "Deselect the whole day" : "Select the whole day", ft.setAttribute("aria-label", `Select the whole day, ${Ft}`), ft.setAttribute("aria-pressed", kt === "some" ? "mixed" : String(kt === "all"));
  }
  kn(() => (L = sy(e(T), e(D), {
    fetchPage: ($) => t.fetchPage($),
    thumbHash: qi,
    average: hp,
    readAhead: !o(),
    sparing: _n,
    sharp: !o(),
    // most of what triage lists has no large picture
    extend: o() ? ne : Je,
    fill: o() ? J : tt,
    look: bn(() => l()),
    tall: bn(() => i()),
    order: bn(() => e(se)),
    beside: bn(() => e(he)),
    folded: ($, be) => {
      p($e, $, !0), p(Ee, be ?? []);
    },
    makeHead: Fe,
    fillHead: et,
    head: ({ day: $, at: be, part: je }, nt) => {
      !je && nt.target.closest(".day-all, .day-name") && m()($, be);
    },
    laid: ce,
    menu: b() ? ($, be, je, nt) => {
      be.preventDefault(), b()($, je, nt, be.clientX, be.clientY);
    } : null,
    onState: ($) => {
      ee = $.exhausted ?? ee, ce(), A()($);
    },
    sweepStart: ($, be) => z()($, be),
    sweepMove: ($) => I()($),
    sweepEnd: () => E()(),
    activate: async ($, be, je, nt) => {
      if (be.target.closest(".dirchip")) {
        S()($);
        return;
      }
      if (!be.target.closest(".chip")) {
        x()($, je, nt, be.shiftKey);
        return;
      }
      const pt = B[$.o ?? "null"];
      $.o = await y()($, pt), J(je, $);
    }
  }), G = a(), P = r(), L.setSweeping(h()), L.setActive(c()), o() || me(), () => L?.destroy())), Tt(() => {
    L?.setSweeping(h());
  }), Tt(() => {
    const $ = a(), be = r(), je = s(), nt = c(), pt = l(), mt = i(), it = e(se), Mt = e(he);
    L && (L.setActive(nt), nt && (Y = !0, $ !== G ? (G = $, p(Te, []), L.setLook(pt, mt), L.reset(it, Mt)) : (L.setLook(pt, mt, it, Mt), be !== P && L.regroup()), P = be, je !== null && L.setTotal(je)));
  });
  function wt() {
    L?.finishZoom();
  }
  function Ne($) {
    return L?.walkTo($);
  }
  function Qe() {
    return L?.refresh();
  }
  function ge($) {
    return L?.at($);
  }
  function xe($) {
    L?.focus($);
  }
  async function Re($) {
    return await L?.indexOf($) ?? -1;
  }
  function He($) {
    L?.flash($);
  }
  function rt($, be) {
    return L?.itemsBetween($, be) ?? [];
  }
  async function ht($) {
    return await L?.dayAround($) ?? { from: $, day: null, items: [] };
  }
  let At = "";
  Tt(() => {
    const $ = g().join(`
`);
    !L || $ === At || (At = $, L.refill());
  });
  let le = null, ae = !1;
  Tt(() => {
    const $ = w(), be = h();
    !L || $ === le && be === ae || (le = $, ae = be, L.refill());
  });
  var Ae = {
    finishZoom: wt,
    walkTo: Ne,
    refresh: Qe,
    tileAt: ge,
    focusTile: xe,
    indexOf: Re,
    flash: He,
    itemsBetween: rt,
    dayAround: ht
  }, Ie = iy();
  Ct("resize", yn, () => Y = !0);
  var ct = Ye(Ie);
  {
    var bt = ($) => {
      {
        let be = /* @__PURE__ */ q(() => !c());
        Z_($, {
          dayAt: ke,
          get months() {
            return e(Te);
          },
          get hidden() {
            return e(be);
          }
        });
      }
    };
    U(ct, ($) => {
      e(se) && $(bt);
    });
  }
  var qe = v(ct, 2);
  Gn(qe, ($) => p(j, $), () => e(j));
  var Le = v(qe, 2);
  let ut;
  var vt = f(Le);
  Gn(vt, ($) => p(D, $), () => e(D)), Gn(Le, ($) => p(T, $), () => e(T));
  var xt = v(Le, 2);
  {
    var gt = ($) => {
      const be = /* @__PURE__ */ q(() => e(Ee).find((kt) => kt.t === e($e))), je = /* @__PURE__ */ q(() => e(Ee).filter((kt) => kt.t > e($e)));
      var nt = ly(), pt = f(nt), mt = f(pt), it = v(mt), Mt = f(it), Ce = v(pt, 2), ft = f(Ce), Ft = v(Ce, 2);
      {
        var Rt = (kt) => {
          var Gt = oy(), nn = f(Gt);
          N((ye) => C(nn, `Then ${ye ?? ""}`), [
            () => e(je).map((ye) => `${ye.photos.toLocaleString()} ${ye.title.toLowerCase()}`).join(", ")
          ]), _(kt, Gt);
        };
        U(Ft, (kt) => {
          e(je).length && kt(Rt);
        });
      }
      N(
        (kt, Gt) => {
          C(mt, `Show ${kt ?? ""} more: `), C(Mt, Gt), C(ft, e(be)?.about);
        },
        [
          () => e(be)?.photos.toLocaleString(),
          () => e(be)?.title.toLowerCase()
        ]
      ), V("click", pt, () => L.unfold()), _($, nt);
    };
    U(xt, ($) => {
      e($e) !== null && c() && $(gt);
    });
  }
  return N(() => {
    ve(qe, "hidden", !c()), ut = Ke(Le, 1, "canvas", null, ut, { selecting: h() }), ve(Le, "hidden", !c());
  }), _(n, Ie), jt(Ae);
}
Ht(["click"]);
const bf = "photos.stack", xu = { on: !0, level: null };
function cy(n) {
  let t = null;
  try {
    t = JSON.parse(n ?? "");
  } catch {
    return { ...xu };
  }
  return t === null || typeof t != "object" ? { ...xu } : {
    on: t.on !== !1,
    level: typeof t.level == "string" && t.level ? t.level : null
  };
}
function uy() {
  return cy(localStorage.getItem(bf));
}
function Su({ on: n, level: t }) {
  const a = { on: n, level: t };
  return localStorage.setItem(bf, JSON.stringify(a)), a;
}
function dy(n, t) {
  return n.level === null || t.some((a) => a.value === n.level) ? n : { ...n, level: null };
}
function Wl(n) {
  return n.on ? { stack: "on", ...n.level === null ? {} : { level: n.level } } : {};
}
var fy = /* @__PURE__ */ M('<th class="box svelte-1v3p82v"><span class="hide svelte-1v3p82v">select</span></th>'), vy = /* @__PURE__ */ M('<th class="num svelte-1v3p82v"> </th>'), hy = /* @__PURE__ */ ta('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1v3p82v"><path d="m3 8.5 3.2 3L13 4.5"></path></svg>'), gy = /* @__PURE__ */ M('<td class="box svelte-1v3p82v"><button type="button" role="checkbox" title="Tick to exclude several at once. Shift-click ticks a range."><!></button></td>'), py = /* @__PURE__ */ ta('<svg viewBox="0 0 16 16" role="img" class="svelte-1v3p82v"><path></path></svg>'), my = /* @__PURE__ */ M('<button type="button" class="pick svelte-1v3p82v"> </button>'), wy = /* @__PURE__ */ M('<td class="num svelte-1v3p82v"> </td>'), _y = /* @__PURE__ */ M('<tr><!><td class="key svelte-1v3p82v"><span><!></span> <!></td><td class="num svelte-1v3p82v"> </td><td class="num svelte-1v3p82v"> </td><!></tr>'), by = /* @__PURE__ */ M('<table class="agg svelte-1v3p82v"><thead><tr><!><th class="svelte-1v3p82v"> </th><th class="num svelte-1v3p82v">files</th><th class="num svelte-1v3p82v">size</th><!></tr></thead><tbody></tbody></table>');
function yy(n, t) {
  Dt(t, !0);
  let a = re(t, "rows", 19, () => []), r = re(t, "rules", 19, () => []), s = re(t, "root", 3, null), o = re(t, "picked", 3, null), l = re(t, "checked", 19, () => /* @__PURE__ */ new Set());
  const i = /* @__PURE__ */ q(() => t.screen.rule !== !1);
  function c(x) {
    const b = t.screen.id === 0 && r().find((m) => m.predicate === x.key)?.term;
    return b ? rl(b) : t.screen.label ? t.screen.label(x) : x.key;
  }
  const u = /* @__PURE__ */ q(() => new Map(a().map((x) => [
    x.key,
    t.screen.rule === !1 ? null : Hd(r(), t.screen.toRule(x, s()))
  ]))), d = { exclude: "Excluded by a rule", include: "Kept by a rule" };
  var g = aa(), h = Ye(g);
  {
    var w = (x) => {
      var b = by(), m = f(b), y = f(m), S = f(y);
      {
        var A = (j) => {
          var L = fy();
          _(j, L);
        };
        U(S, (j) => {
          e(i) && j(A);
        });
      }
      var z = v(S), I = f(z), E = v(z, 3);
      {
        var T = (j) => {
          var L = vy(), G = f(L);
          N(() => C(G, t.screen.heading[1])), _(j, L);
        };
        U(E, (j) => {
          t.screen.heading[1] && j(T);
        });
      }
      var D = v(m);
      yt(D, 21, a, qa, (j, L, G) => {
        const P = /* @__PURE__ */ q(() => e(u).get(e(L).key));
        var F = _y();
        let B;
        var Q = f(F);
        {
          var ne = (te) => {
            const pe = /* @__PURE__ */ q(() => l().has(e(L).key));
            var ue = gy(), me = f(ue);
            let Je;
            var tt = f(me);
            {
              var Fe = (Pe) => {
                var $e = hy();
                _(Pe, $e);
              };
              U(tt, (Pe) => {
                e(pe) && Pe(Fe);
              });
            }
            N(
              (Pe) => {
                Je = Ke(me, 1, "check svelte-1v3p82v", null, Je, { on: e(pe) }), ve(me, "aria-checked", e(pe)), ve(me, "aria-label", `Tick ${Pe ?? ""}`);
              },
              [() => c(e(L))]
            ), V("click", me, (Pe) => {
              Pe.stopPropagation(), t.oncheck(e(L), G, Pe.shiftKey);
            }), _(te, ue);
          };
          U(Q, (te) => {
            e(i) && te(ne);
          });
        }
        var J = v(Q), se = f(J), he = f(se);
        {
          var K = (te) => {
            var pe = py(), ue = f(pe);
            N(() => {
              ve(pe, "aria-label", d[e(P)]), ve(ue, "d", e(P) === "exclude" ? "m4 4 8 8M12 4l-8 8" : "m3 8.5 3.2 3L13 4.5");
            }), _(te, pe);
          };
          U(he, (te) => {
            e(P) && te(K);
          });
        }
        var Y = v(se, 2);
        {
          var ee = (te) => {
            var pe = my(), ue = f(pe);
            N(
              (me) => {
                ve(pe, "aria-pressed", o() === e(L).key), C(ue, me);
              },
              [() => c(e(L))]
            ), _(te, pe);
          }, X = (te) => {
            var pe = hn();
            N((ue) => C(pe, ue), [() => c(e(L))]), _(te, pe);
          };
          U(Y, (te) => {
            t.screen.sheet !== !1 ? te(ee) : te(X, -1);
          });
        }
        var ke = v(J), Te = f(ke), ce = v(ke), de = f(ce), we = v(ce);
        {
          var Be = (te) => {
            var pe = wy(), ue = f(pe);
            N(() => C(ue, e(L).detail ?? "")), _(te, pe);
          };
          U(we, (te) => {
            t.screen.heading[1] && te(Be);
          });
        }
        N(
          (te, pe) => {
            B = Ke(F, 1, "svelte-1v3p82v", null, B, {
              picked: o() === e(L).key,
              clickable: t.screen.sheet !== !1
            }), Ke(se, 1, `mark ${e(P) ?? "" ?? ""}`, "svelte-1v3p82v"), ve(se, "title", d[e(P)] ?? ""), C(Te, te), C(de, pe);
          },
          [() => dt(e(L).paths), () => ra(e(L).bytes)]
        ), V("click", F, () => t.onpick(e(L))), _(j, F);
      }), N(() => C(I, t.screen.heading[0] ?? "")), _(x, b);
    };
    U(h, (x) => {
      a().length && x(w);
    });
  }
  _(n, g), jt();
}
Ht(["click"]);
var ky = /* @__PURE__ */ ta('<svg class="mark svelte-1q6vvua" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.4"></circle><path d="M8 4.8v3.9M8 11.1v.1"></path></svg>'), xy = /* @__PURE__ */ M('<button class="menu svelte-1q6vvua"> </button>'), Sy = /* @__PURE__ */ M('<button class="menu round svelte-1q6vvua" aria-label="Dismiss" title="Dismiss"><svg viewBox="0 0 12 12" aria-hidden="true" class="svelte-1q6vvua"><path d="M2.5 2.5l7 7M9.5 2.5l-7 7"></path></svg></button>'), My = /* @__PURE__ */ M('<div><!> <span class="text svelte-1q6vvua"> </span> <!> <!></div>');
function Mu(n, t) {
  Dt(t, !0);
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
  kn(() => (c(), i));
  var u = My();
  let d;
  var g = f(u);
  {
    var h = (A) => {
      var z = ky();
      _(A, z);
    };
    U(g, (A) => {
      a() && A(h);
    });
  }
  var w = v(g, 2), x = f(w), b = v(w, 2);
  {
    var m = (A) => {
      var z = xy(), I = f(z);
      N(() => C(I, r().label)), V("click", z, () => {
        r().run(), s()();
      }), _(A, z);
    };
    U(b, (A) => {
      r() && A(m);
    });
  }
  var y = v(b, 2);
  {
    var S = (A) => {
      var z = Sy();
      V("click", z, () => s()()), _(A, z);
    };
    U(y, (A) => {
      a() && A(S);
    });
  }
  On(u, (A) => Ln?.(A)), N(() => {
    d = Ke(u, 1, "glass foot toast svelte-1q6vvua", null, d, { error: a() }), C(x, t.text);
  }), Ct("pointerenter", u, i), Ct("pointerleave", u, c), V("focusin", u, i), V("focusout", u, c), ka(1, u, () => Us, () => ({ duration: 180 })), ka(2, u, () => Us, () => ({ duration: 120 })), _(n, u), jt();
}
Ht(["focusin", "focusout", "click"]);
var Ey = /* @__PURE__ */ ta('<svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><path></path></svg>'), Ty = /* @__PURE__ */ M('<button class="twisty svelte-pucy57"><!></button>'), Ay = /* @__PURE__ */ M('<span class="twisty svelte-pucy57"></span>'), Ry = /* @__PURE__ */ M('<span class="name root svelte-pucy57"> </span>'), Py = /* @__PURE__ */ M('<button class="name svelte-pucy57"> </button>'), zy = /* @__PURE__ */ M('<button class="drop svelte-pucy57"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-pucy57"><circle cx="8" cy="8" r="5.8"></circle><path d="M5.2 8h5.6"></path></svg></button>'), Oy = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Could not load. Close and open the folder to try again.</div>'), Ly = /* @__PURE__ */ M('<div class="note svelte-pucy57"> </div>'), Cy = /* @__PURE__ */ M('<div class="note err svelte-pucy57">Only the largest 200 folders are shown.</div>'), Ny = /* @__PURE__ */ M('<div><span class="indent svelte-pucy57"></span> <!> <!> <span class="num svelte-pucy57"> </span> <span class="num size svelte-pucy57"> </span> <span class="end svelte-pucy57"><!></span></div> <!> <!>', 1), Iy = /* @__PURE__ */ M('<div class="tree svelte-pucy57"><div class="row head svelte-pucy57"><span class="title svelte-pucy57">Folder</span><span class="num svelte-pucy57">Files</span><span class="num size svelte-pucy57">Size</span><span class="end svelte-pucy57"></span></div> <!></div>');
function Dy(n, t) {
  Dt(t, !0);
  let a = re(t, "version", 3, 0), r = re(t, "excludedDirs", 19, () => []), s = re(t, "picked", 3, null), o = re(t, "busy", 3, !1), l = /* @__PURE__ */ Z(qt(/* @__PURE__ */ new Map())), i = /* @__PURE__ */ Z(qt(/* @__PURE__ */ new Set())), c = /* @__PURE__ */ Z(qt(/* @__PURE__ */ new Set())), u = /* @__PURE__ */ Z(qt(/* @__PURE__ */ new Set()));
  async function d(y) {
    p(c, new Set(e(c)).add(y), !0);
    const S = await t.onload(y), A = new Map(e(l)), z = new Set(e(u));
    S ? (A.set(y, S), z.delete(y)) : z.add(y), p(l, A, !0), p(u, z, !0), p(c, new Set([...e(c)].filter((I) => I !== y)), !0);
  }
  function g(y) {
    if (e(i).has(y)) {
      p(i, new Set([...e(i)].filter((S) => S !== y)), !0);
      return;
    }
    p(i, new Set(e(i)).add(y), !0), e(l).has(y) || d(y);
  }
  let h = -1;
  Tt(() => {
    const y = a();
    if (y !== h) {
      h = y, e(i).has(t.root) || p(i, new Set(e(i)).add(t.root), !0);
      for (const S of e(i)) d(S);
    }
  });
  const w = /* @__PURE__ */ q(() => {
    const y = [], S = (E, T, D, j, L, G) => {
      const P = e(l).get(E), F = e(i).has(E);
      if (y.push({
        key: E,
        name: T,
        depth: D,
        paths: j,
        bytes: L,
        deeper: G,
        expanded: F,
        here: P?.here ?? null,
        truncated: !!P?.truncated,
        loading: e(c).has(E),
        failed: e(u).has(E),
        // A folder inside an already-excluded tree needs no second rule, which
        // is the same test the tile's folder chip applies.
        excluded: Ui(r(), E)
      }), !(!F || !P))
        for (const B of P.children)
          S(B.path, B.name, D + 1, B.paths, B.bytes, B.deeper);
    }, A = e(l).get(t.root), z = A ? A.children.reduce((E, T) => E + T.paths, 0) + A.here.paths : 0, I = A ? A.children.reduce((E, T) => E + T.bytes, 0) + A.here.bytes : 0;
    return S(t.root, t.root, 0, z, I, !0), y;
  }), x = 8;
  var b = Iy(), m = v(f(b), 2);
  yt(m, 17, () => e(w), (y) => y.key, (y, S) => {
    var A = Ny(), z = Ye(A);
    let I;
    var E = f(z);
    let T;
    var D = v(E, 2);
    {
      var j = (ce) => {
        var de = Ty(), we = f(de);
        {
          var Be = (pe) => {
            var ue = hn("…");
            _(pe, ue);
          }, te = (pe) => {
            var ue = Ey(), me = f(ue);
            N(() => ve(me, "d", e(S).expanded ? "m4 6 4 4 4-4" : "m6 4 4 4-4 4")), _(pe, ue);
          };
          U(we, (pe) => {
            e(S).loading ? pe(Be) : pe(te, -1);
          });
        }
        N(() => {
          ve(de, "aria-expanded", e(S).expanded), ve(de, "aria-label", `${e(S).expanded ? "Close" : "Open"} ${e(S).name ?? ""}`), ve(de, "title", e(S).expanded ? "Close" : "Open");
        }), V("click", de, () => g(e(S).key)), _(ce, de);
      }, L = (ce) => {
        var de = Ay();
        _(ce, de);
      };
      U(D, (ce) => {
        e(S).deeper ? ce(j) : ce(L, -1);
      });
    }
    var G = v(D, 2);
    {
      var P = (ce) => {
        var de = Ry(), we = f(de);
        N(() => C(we, e(S).key)), _(ce, de);
      }, F = (ce) => {
        var de = Py(), we = f(de);
        N(() => {
          ve(de, "title", `Show the kept files in ${e(S).key ?? ""}`), C(we, e(S).name);
        }), V("click", de, () => t.onpick(e(S))), _(ce, de);
      };
      U(G, (ce) => {
        e(S).depth === 0 ? ce(P) : ce(F, -1);
      });
    }
    var B = v(G, 2), Q = f(B), ne = v(B, 2), J = f(ne), se = v(ne, 2), he = f(se);
    {
      var K = (ce) => {
        var de = zy();
        N(() => {
          de.disabled = o() || e(S).excluded, ve(de, "aria-label", `Exclude ${e(S).name ?? ""}`), ve(de, "title", e(S).excluded ? "Already excluded" : `Exclude everything in ${e(S).key}, subfolders included. Saved at once.`);
        }), V("click", de, () => t.onexclude(e(S))), _(ce, de);
      };
      U(he, (ce) => {
        e(S).depth > 0 && ce(K);
      });
    }
    var Y = v(z, 2);
    {
      var ee = (ce) => {
        var de = Oy();
        let we;
        N((Be) => we = Xt(de, "", we, Be), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
          })
        ]), _(ce, de);
      }, X = (ce) => {
        var de = Ly();
        let we;
        var Be = f(de);
        N(
          (te, pe, ue) => {
            we = Xt(de, "", we, te), C(Be, `${pe ?? ""} files directly inside · ${ue ?? ""}`);
          },
          [
            () => ({
              "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
            }),
            () => dt(e(S).here.paths),
            () => ra(e(S).here.bytes)
          ]
        ), _(ce, de);
      };
      U(Y, (ce) => {
        e(S).expanded && e(S).failed ? ce(ee) : e(S).expanded && e(S).here && e(S).here.paths > 0 && ce(X, 1);
      });
    }
    var ke = v(Y, 2);
    {
      var Te = (ce) => {
        var de = Cy();
        let we;
        N((Be) => we = Xt(de, "", we, Be), [
          () => ({
            "padding-left": `${Math.min(e(S).depth, x) * 11 + 24}px`
          })
        ]), _(ce, de);
      };
      U(ke, (ce) => {
        e(S).truncated && ce(Te);
      });
    }
    N(
      (ce, de, we) => {
        I = Ke(z, 1, "row svelte-pucy57", null, I, {
          picked: s() === e(S).key,
          gone: e(S).excluded
        }), T = Xt(E, "", T, ce), C(Q, de), C(J, we);
      },
      [
        () => ({ width: `${Math.min(e(S).depth, x) * 11}px` }),
        () => dt(e(S).paths),
        () => ra(e(S).bytes)
      ]
    ), _(y, A);
  }), _(n, b), jt();
}
Ht(["click"]);
var jy = /* @__PURE__ */ M('<button title="Back to its default">↺</button>'), Fy = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number"/> <!></div>'), By = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> </h2> <p class="note svelte-1hh0fwb"> </p> <!></section>'), Hy = /* @__PURE__ */ M('<div><span class="name svelte-1hh0fwb"> </span> <input type="range" min="0" class="svelte-1hh0fwb"/> <input class="num svelte-1hh0fwb" type="number" min="0"/> <!></div>'), qy = /* @__PURE__ */ M('<section class="svelte-1hh0fwb"><h2 class="svelte-1hh0fwb"> <span class="which svelte-1hh0fwb"> </span></h2> <p class="note svelte-1hh0fwb"> </p> <!> <div class="swatch svelte-1hh0fwb"> </div></section>'), Uy = /* @__PURE__ */ M('<li><code class="svelte-1hh0fwb"> </code> </li>'), Wy = /* @__PURE__ */ M(`<div class="body svelte-1hh0fwb"><p class="note lead svelte-1hh0fwb">A name goes amber when its value is no longer its default, and ↺ beside it puts that one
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
          back to.</p> <div class="buttons svelte-1hh0fwb"><button class="ghost svelte-1hh0fwb">Shipped</button> <button class="ghost svelte-1hh0fwb">Studio defaults</button> <button class="ghost svelte-1hh0fwb"> </button></div> <textarea readonly="" rows="16" class="svelte-1hh0fwb"></textarea></section></div>`), Yy = /* @__PURE__ */ M('<div><div class="head svelte-1hh0fwb"><strong>Glass</strong> <span class="src svelte-1hh0fwb">liquid-glass-studio</span> <button class="fold svelte-1hh0fwb"> </button></div> <!></div>');
function Ky(n, t) {
  Dt(t, !0);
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
        ["headerSide", "Sides", 0, (P) => Math.floor(P / 2), 1],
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
  let i = /* @__PURE__ */ Z(qt(bh())), c = /* @__PURE__ */ Z(!0), u = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(qt(Ci())), g = /* @__PURE__ */ Z(qt(window.innerWidth));
  const h = (P) => e(d) === "light" ? P.light : P.dark, w = (P) => P in $r ? $r : mr, x = (P) => `rgba(${P.r}, ${P.g}, ${P.b}, ${P.a})`, b = /* @__PURE__ */ q(() => JSON.stringify(e(i), null, 2));
  kn(() => {
    const P = localStorage.getItem(a);
    if (P)
      try {
        p(i, Rl(JSON.parse(P)), !0);
        return;
      } catch {
      }
    Li();
  });
  function m(P) {
    p(i, Rl({ ...e(i), ...P }), !0), localStorage.setItem(a, JSON.stringify(e(i))), p(u, !1);
  }
  function y(P) {
    p(i, Rl(P), !0), localStorage.setItem(a, JSON.stringify(e(i))), p(u, !1);
  }
  function S(P) {
    m({ [P]: w(P)[P] });
  }
  function A() {
    p(d, Ni(e(d) === "dark" ? "light" : "dark"), !0);
  }
  async function z() {
    await navigator.clipboard.writeText(e(b)), p(u, !0);
  }
  var I = Yy();
  let E;
  var T = f(I), D = v(f(T), 4), j = f(D), L = v(T, 2);
  {
    var G = (P) => {
      var F = Wy();
      {
        const Je = (Fe, Pe = Qt, $e = Qt, Ee = Qt) => {
          var Ve = jy();
          let et;
          N(() => {
            et = Ke(Ve, 1, "undo svelte-1hh0fwb", null, et, { idle: !$e() }), ve(Ve, "aria-label", `Reset ${Pe() ?? ""}`);
          }), V("click", Ve, function(...wt) {
            Ee()?.apply(this, wt);
          }), _(Fe, Ve);
        };
        var B = v(f(F), 2);
        yt(B, 17, () => r, qa, (Fe, Pe) => {
          var $e = By(), Ee = f($e), Ve = f(Ee), et = v(Ee, 2), wt = f(et), Ne = v(et, 2);
          yt(Ne, 17, () => e(Pe).rows, qa, (Qe, ge) => {
            var xe = /* @__PURE__ */ q(() => ls(e(ge), 5));
            let Re = () => e(xe)[0], He = () => e(xe)[1], rt = () => e(xe)[2], ht = () => e(xe)[3], At = () => e(xe)[4];
            const le = /* @__PURE__ */ q(() => e(i)[Re()] !== w(Re())[Re()]), ae = /* @__PURE__ */ q(() => typeof ht() == "function" ? ht()(e(g)) : ht());
            var Ae = Fy();
            let Ie;
            var ct = f(Ae), bt = f(ct), qe = v(ct, 2), Le = v(qe, 2), ut = v(Le, 2);
            Je(ut, He, () => e(le), () => () => S(Re())), N(() => {
              Ie = Ke(Ae, 1, "row svelte-1hh0fwb", null, Ie, { moved: e(le) }), C(bt, He()), ve(qe, "min", rt()), ve(qe, "max", e(ae)), ve(qe, "step", At()), ve(qe, "aria-label", He()), pr(qe, e(i)[Re()]), ve(Le, "min", rt()), ve(Le, "max", e(ae)), ve(Le, "step", At()), ve(Le, "aria-label", `${He() ?? ""} value`), pr(Le, e(i)[Re()]);
            }), V("input", qe, (vt) => m({ [Re()]: Number(vt.currentTarget.value) })), V("input", Le, (vt) => m({ [Re()]: Number(vt.currentTarget.value) })), _(Qe, Ae);
          }), N(() => {
            C(Ve, e(Pe).title), C(wt, e(Pe).note);
          }), _(Fe, $e);
        });
        var Q = v(B, 2), ne = f(Q), J = v(Q, 2), se = f(J), he = v(J, 2);
        yt(he, 17, () => _h, qa, (Fe, Pe) => {
          const $e = /* @__PURE__ */ q(() => h(e(Pe))), Ee = /* @__PURE__ */ q(() => e(i)[e($e)]), Ve = /* @__PURE__ */ q(() => e(Pe).base[e($e)]);
          var et = qy(), wt = f(et), Ne = f(wt), Qe = v(Ne), ge = f(Qe), xe = v(wt, 2), Re = f(xe), He = v(xe, 2);
          yt(He, 17, () => o, qa, (le, ae) => {
            var Ae = /* @__PURE__ */ q(() => ls(e(ae), 3));
            let Ie = () => e(Ae)[0], ct = () => e(Ae)[1], bt = () => e(Ae)[2];
            const qe = /* @__PURE__ */ q(() => e(Ee)[Ie()] !== e(Ve)[Ie()]);
            var Le = Hy();
            let ut;
            var vt = f(Le), xt = f(vt), gt = v(vt, 2), $ = v(gt, 2), be = v($, 2);
            Je(be, ct, () => e(qe), () => () => m({
              [e($e)]: { ...e(Ee), [Ie()]: e(Ve)[Ie()] }
            })), N(() => {
              ut = Ke(Le, 1, "row svelte-1hh0fwb", null, ut, { moved: e(qe) }), C(xt, ct()), ve(gt, "max", bt()), ve(gt, "step", bt() === 1 ? 0.01 : 1), ve(gt, "aria-label", `${e(d) ?? ""} ${s[e(Pe).dark].title ?? ""} ${ct() ?? ""}`), pr(gt, e(Ee)[Ie()]), ve($, "max", bt()), ve($, "step", bt() === 1 ? 0.01 : 1), ve($, "aria-label", `${e(d) ?? ""} ${s[e(Pe).dark].title ?? ""} ${ct() ?? ""} value`), pr($, e(Ee)[Ie()]);
            }), V("input", gt, (je) => m({
              [e($e)]: {
                ...e(Ee),
                [Ie()]: Number(je.currentTarget.value)
              }
            })), V("input", $, (je) => m({
              [e($e)]: {
                ...e(Ee),
                [Ie()]: Number(je.currentTarget.value)
              }
            })), _(le, Le);
          });
          var rt = v(He, 2);
          let ht;
          var At = f(rt);
          N(
            (le, ae) => {
              C(Ne, `${s[e(Pe).dark].title ?? ""} `), C(ge, e(d)), C(Re, s[e(Pe).dark].note), ht = Xt(rt, "", ht, le), C(At, ae);
            },
            [
              () => ({ background: x(e(Ee)) }),
              () => x(e(Ee))
            ]
          ), _(Fe, et);
        });
        var K = v(he, 2), Y = v(f(K), 4);
        let tt;
        var ee = f(Y), X = f(ee), ke = v(ee, 2);
        Je(ke, () => "Blur at the edge", () => e(i).blurEdge !== $r.blurEdge, () => () => S("blurEdge"));
        var Te = v(K, 2), ce = v(f(Te), 4);
        yt(ce, 21, () => l, qa, (Fe, Pe) => {
          var $e = /* @__PURE__ */ q(() => ls(e(Pe), 2));
          let Ee = () => e($e)[0], Ve = () => e($e)[1];
          var et = Uy(), wt = f(et), Ne = f(wt), Qe = v(wt);
          N(() => {
            C(Ne, Ee()), C(Qe, ` — ${Ve() ?? ""}`);
          }), _(Fe, et);
        });
        var de = v(Te, 2), we = v(f(de), 4), Be = f(we), te = v(Be, 2), pe = v(te, 2), ue = f(pe), me = v(we, 2);
        N(() => {
          C(ne, `The five colours below are per theme, and you are editing the ${e(d) ?? ""} side of each. The
        first three are the bar and the panels that drop out of it; the last two are the count
        pane on its own.`), C(se, `Edit the ${e(d) === "dark" ? "light" : "dark"} colours`), tt = Ke(Y, 1, "row toggle svelte-1hh0fwb", null, tt, { moved: e(i).blurEdge !== $r.blurEdge }), uh(X, e(i).blurEdge), C(ue, e(u) ? "Copied" : "Copy"), pr(me, e(b));
        }), V("click", J, A), V("change", X, (Fe) => m({ blurEdge: Fe.currentTarget.checked })), V("click", Be, () => y(mr)), V("click", te, () => y($r)), V("click", pe, z);
      }
      _(P, F);
    };
    U(L, (P) => {
      e(c) && P(G);
    });
  }
  N(() => {
    E = Ke(I, 1, "tuner svelte-1hh0fwb", null, E, { folded: !e(c) }), ve(D, "title", e(c) ? "Fold away" : "Open"), C(j, e(c) ? "–" : "+");
  }), Md("innerWidth", (P) => p(g, P, !0)), V("click", D, () => p(c, !e(c))), _(n, I), jt();
}
Ht(["click", "input", "change"]);
function Yl(n, t, a, r) {
  const s = n + t;
  return s < 0 || s >= a && r ? null : s;
}
function Gy(n, t) {
  const a = n.filter((o) => t.person?.includes(String(o.id))), r = [...a, ...n.filter((o) => !a.includes(o))], s = r.length === 1 || a.length === 1 ? r[0] : null;
  return { all: r, one: s, theirs: t.person?.length === 1 && Number(t.person[0]) > 0 };
}
function Vy(n, t) {
  const a = n.person ?? [], r = a.filter((s) => t.includes(s));
  return r.length === a.length ? null : r;
}
var Xy = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q">Your photos aren’t here yet</h1> <p class="svelte-1n46o8q">They appear as soon as the upload from your computer finishes. You can leave this page open.</p>', 1), Jy = /* @__PURE__ */ M('<h1 class="svelte-1n46o8q"> </h1> <button class="go svelte-1n46o8q">Try again</button>', 1), Zy = /* @__PURE__ */ M('<main class="stuck svelte-1n46o8q"><!> <button class="out svelte-1n46o8q"> </button></main>'), Qy = /* @__PURE__ */ M(`<p class="asks svelte-1n46o8q">Android needs you to allow this once. On the next screen, turn on “Allow from this source”, then come back. New
      versions of this app then install themselves.</p>`), $y = /* @__PURE__ */ M('<button><span class="n svelte-1n46o8q"> </span> </button>'), e2 = /* @__PURE__ */ M("<h2> </h2>"), t2 = /* @__PURE__ */ M('<button class="svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> All folders</button> <span class="muted svelte-1n46o8q"> </span>', 1), n2 = /* @__PURE__ */ M('<span class="muted svelte-1n46o8q">These include files already excluded.</span>'), a2 = /* @__PURE__ */ M('<button title="Takes a few seconds" class="svelte-1n46o8q"> </button> <!>', 1), r2 = /* @__PURE__ */ M('<div class="tablehead svelte-1n46o8q"><!></div>'), s2 = /* @__PURE__ */ M('<div class="muted pad svelte-1n46o8q">Loading…</div>'), o2 = /* @__PURE__ */ M("<!> <!> <!>", 1), l2 = /* @__PURE__ */ M('<aside class="side"><button class="back svelte-1n46o8q"><svg viewBox="0 0 16 16" aria-hidden="true" class="svelte-1n46o8q"><path d="M10 3 5 8l5 5"></path></svg> Photos</button> <h2>Sort out by</h2> <nav class="svelte-1n46o8q"></nav> <!> <!> <!> <!> <!></aside>'), i2 = /* @__PURE__ */ M('<div class="bulkbar svelte-1n46o8q"><strong> </strong> <span class="svelte-1n46o8q"><!></span> <button class="go svelte-1n46o8q"> </button> <button class="svelte-1n46o8q">Clear ticks</button></div>'), c2 = /* @__PURE__ */ M(`<div class="sheetbar svelte-1n46o8q"><span><!></span> <span class="hint svelte-1n46o8q">Click a thumbnail to show it in its folder. Its top left button excludes the whole
            folder, the top right one excludes or keeps just that file.</span></div>`), u2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">Nothing to look at here</h2> <p class="svelte-1n46o8q">The list on the left shows what each exclude rule takes out.</p>', 1), d2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q"> </h2> <p class="svelte-1n46o8q"> </p>', 1), f2 = /* @__PURE__ */ M('<div class="empty svelte-1n46o8q"><!></div>'), v2 = /* @__PURE__ */ M('<h1> </h1> <p class="blurb"> </p> <!> <!> <!> <!> <!>', 1), h2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos from this day</h2> <button class="svelte-1n46o8q">All photos</button>', 1), g2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos match these filters</h2> <button class="svelte-1n46o8q">Clear filters</button>', 1), p2 = /* @__PURE__ */ M('<button class="svelte-1n46o8q">Add photos</button>'), m2 = /* @__PURE__ */ M('<h2 class="svelte-1n46o8q">No photos here yet</h2> <!>', 1), w2 = /* @__PURE__ */ M('<div class="nothing svelte-1n46o8q"><!></div>'), _2 = /* @__PURE__ */ M('<!> <!> <!> <div><!> <div class="main"><!> <!> <!> <!></div></div> <!> <!> <div aria-live="polite"><!> <!></div>', 1);
function b2(n, t) {
  Dt(t, !0);
  const a = location.pathname === "/tune", r = new g1("(max-width: 640px), (max-height: 480px) and (pointer: coarse)"), s = /* @__PURE__ */ q(() => r.current ? J0 : n0);
  let o = /* @__PURE__ */ Z("grid"), l = /* @__PURE__ */ Z(0), i = /* @__PURE__ */ Z(
    null
    // screen 6's drill-down
  ), c = /* @__PURE__ */ Z(qt([])), u = /* @__PURE__ */ Z(null), d = /* @__PURE__ */ Z(null), g = /* @__PURE__ */ Z(qt(/* @__PURE__ */ new Set())), h = /* @__PURE__ */ Z(null), w = /* @__PURE__ */ Z(null), x = /* @__PURE__ */ Z(null), b = /* @__PURE__ */ Z(null), m = /* @__PURE__ */ Z(null), y = /* @__PURE__ */ Z(!1), S = /* @__PURE__ */ Z(!1), A = /* @__PURE__ */ Z(!1), z = /* @__PURE__ */ Z(!1), I = /* @__PURE__ */ Z(qt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  })), E = /* @__PURE__ */ Z(null), T = /* @__PURE__ */ Z(null), D = /* @__PURE__ */ Z(null), j = /* @__PURE__ */ Z(0);
  function L() {
    const O = new URLSearchParams(location.search).get("person");
    return !O || !/^[1-9][0-9]*$/.test(O) ? {} : (history.replaceState(null, "", location.pathname), { person: [O] });
  }
  let G = /* @__PURE__ */ Z(null), P = /* @__PURE__ */ Z(qt(L())), F = /* @__PURE__ */ Z("newest");
  const B = /* @__PURE__ */ q(() => e(F) === "newest" || e(F) === "oldest");
  let Q = /* @__PURE__ */ Z(qt(
    D1()
    // how much each style counts in Best photos, remembered too
  ));
  const ne = /* @__PURE__ */ q(() => e(G)?.mix?.sorts.includes(e(F)) ? e(G).mix.groups : null);
  let J = /* @__PURE__ */ Z(qt(
    jg()
    // "above" their days, "beside" them, or "off"
  )), se = /* @__PURE__ */ Z(qt(uy())), he = /* @__PURE__ */ Z(qt(
    Sm()
    // how large the photographs are drawn, remembered too
  )), K = /* @__PURE__ */ Z(null), Y = /* @__PURE__ */ Z(null), ee = /* @__PURE__ */ Z(null), X = /* @__PURE__ */ Z(null), ke = /* @__PURE__ */ Z(qt({
    loading: !1,
    count: 0,
    exhausted: !1,
    total: null,
    tiles: null,
    stacked: null
  }));
  const Te = /* @__PURE__ */ q(() => e(ee) ? e(X) : e(Y)), ce = /* @__PURE__ */ q(() => e(ee) ? e(ke) : e(I)), de = /* @__PURE__ */ q(() => e(o) === "grid" && !e(ee) && e(I).total === null ? e(T) : null);
  let we = /* @__PURE__ */ Z(null), Be = /* @__PURE__ */ Z(!1), te = /* @__PURE__ */ Z(qt([])), pe = /* @__PURE__ */ Z(null), ue = null;
  const me = /* @__PURE__ */ q(() => Nc[e(l)]), Je = /* @__PURE__ */ q(() => e(me).table !== !1), tt = /* @__PURE__ */ q(() => e(Je) || e(me).tree === !0), Fe = /* @__PURE__ */ q(() => e(me).sheet !== !1 && (e(d) !== null || !e(tt))), Pe = /* @__PURE__ */ q(() => ({
    sort: e(F),
    ...e(ne) && { mix: Fc(jc(e(Q), e(ne))) },
    ...Object.fromEntries(Object.entries(e(P)).filter(([, O]) => O.length > 0))
  })), $e = /* @__PURE__ */ q(() => ({ ...e(Pe), ...Wl(e(se)) })), Ee = /* @__PURE__ */ q(() => e(P).kind?.length ? { kind: e(P).kind } : {}), Ve = /* @__PURE__ */ q(() => ({ sort: "oldest", day: e(ee)?.day, ...e(Ee) })), et = /* @__PURE__ */ q(() => ({ ...e(Ve), ...Wl(e(se)) })), wt = /* @__PURE__ */ q(() => e(se).on ? "deck" : "plain"), Ne = /* @__PURE__ */ q(() => e(te).map((O) => O.key)), Qe = /* @__PURE__ */ q(() => q_(e(te))), ge = /* @__PURE__ */ q(() => mf(e(se)));
  Tt(() => {
    e(ge), bn(() => {
      p(te, [], !0), e(
        D
        // it would bring back stacks that are gone
      )?.undo && p(D, null);
    });
  }), Tt(() => {
    e($e), bn(() => {
      p(pe, null);
    });
  });
  const xe = (O) => e(o) === "grid" ? `grid:${JSON.stringify(O)}` : `triage:${e(l)}:${JSON.stringify(e(d))}`, Re = /* @__PURE__ */ q(() => xe(e(Pe))), He = /* @__PURE__ */ q(() => xe(e($e))), rt = /* @__PURE__ */ q(() => e(me).rule === !1 || e(g).size === 0 ? [] : e(c).filter((O) => e(g).has(O.key)).map((O) => e(me).toRule(O, e(i))).filter((O) => O && Hd(e(w)?.rules ?? [], O) !== "exclude")), ht = /* @__PURE__ */ q(() => (e(w)?.rules ?? []).filter((O) => O.decision === "exclude" && O.term?.column === "dir_under").map((O) => String(O.term.value).replace(/[\\/]+$/, "").toLowerCase())), At = $h();
  function le(O, fe = null) {
    const { text: ze, again: lt, soon: It } = gw(O, _n);
    if (_n && fe && lt && e(o) === "grid" && !e(ee) && e(I).total === null) {
      const vn = String(O).includes("/api/") ? "Your photos did not load" : ze;
      p(
        T,
        {
          text: vn,
          soon: It,
          retries: new Set(e(T)?.retries).add(fe)
        },
        !0
      );
      return;
    }
    const un = new Set(e(E)?.retries);
    fe && lt && un.add(fe), p(E, { text: ze, retries: un }, !0);
  }
  function ae() {
    const { retries: O } = e(E);
    p(E, null);
    for (const fe of O) fe();
  }
  function Ae() {
    for (const O of e(T).retries) O();
  }
  Tt(() => {
    if (!e(de)?.soon) return;
    const O = setInterval(() => document.hidden || Ae(), 2e4);
    return () => clearInterval(O);
  });
  async function Ie(O, fe = null) {
    try {
      return e(E)?.retries.size || p(E, null), await O();
    } catch (ze) {
      return le(ze, fe), null;
    }
  }
  function ct(O, { undo: fe = null } = {}) {
    p(D, { text: O, undo: fe }, !0);
  }
  const bt = () => e(Te)?.refresh();
  async function qe(O) {
    const fe = await O;
    return e(E)?.retries.has(bt) && p(E, null), fe;
  }
  function Le({ error: O, ...fe }) {
    return O && le(O, bt), fe;
  }
  const ut = Od(
    () => {
      p(S, !0), Ie(async () => {
        const O = e(d), fe = O?.at === "end" || O?.at === void 0 ? void 0 : 0, { stale: ze, value: lt } = await At(() => Wt.counts(O, fe));
        ze || (p(w, lt, !0), p(x, O, !0));
      }).finally(() => {
        p(S, !1);
      });
    },
    220
  );
  async function vt() {
    p(b, "loading");
    const O = await Ie(() => Wt.files());
    p(b, O, !0), p(y, !1), p(m, (/* @__PURE__ */ new Date()).toLocaleTimeString(), !0);
  }
  async function xt(O = !1) {
    if (e(o) !== "triage" || !e(Je)) {
      p(c, [], !0);
      return;
    }
    p(z, !0);
    const fe = e(me).name === "source_folder" && e(i) ? { root: e(i) } : {};
    O && (fe.live = "1");
    const ze = await Ie(() => Wt.screen(e(me).name, fe));
    p(c, ze?.rows ?? [], !0), p(z, !1);
  }
  let gt = !1;
  Tt(() => {
    e(l), e(o), bn(() => {
      p(u, null), p(d, null), p(i, null), pt(), e(o) === "triage" && (xt(), ut.now(), gt || (gt = !0, vt()));
    });
  }), Tt(() => {
    e(i), bn(() => {
      e(o) === "triage" && (pt(), xt());
    });
  });
  async function $() {
    await Ie(
      async () => {
        p(G, await Wt.facets(), !0);
      },
      $
    );
  }
  kn($), Tt(() => {
    if (!e(G)) return;
    const O = e(G).stacking?.levels ?? [];
    bn(() => {
      const fe = dy(e(se), O);
      fe !== e(se) && p(se, Su(fe), !0);
    });
  });
  function be(O, fe) {
    p(P, { ...e(P), [O]: fe }, !0);
  }
  function je(O) {
    if (e(me).sheet !== !1) {
      if (e(me).drill && !e(i)) {
        p(u, O.key, !0), p(
          d,
          {
            ...e(me).toRule(O, null),
            decision: "exclude",
            at: "end"
          },
          !0
        ), p(i, O.key, !0), ut();
        return;
      }
      p(u, O.key, !0), p(
        d,
        {
          ...e(me).toRule(O, e(i)),
          decision: "exclude",
          at: "end"
        },
        !0
      ), ut();
    }
  }
  function nt(O, fe, ze) {
    const lt = new Set(e(g)), It = !lt.has(O.key), un = ze && e(h) !== null ? e(c).findIndex((sn) => sn.key === e(h)) : -1, [vn, en] = un < 0 ? [fe, fe] : un < fe ? [un, fe] : [fe, un];
    for (let sn = vn; sn <= en; sn++)
      It ? lt.add(e(c)[sn].key) : lt.delete(e(c)[sn].key);
    p(g, lt, !0), p(h, O.key, !0);
  }
  function pt() {
    p(g, /* @__PURE__ */ new Set(), !0), p(h, null);
  }
  function mt(O) {
    p(d, O, !0), p(
      u,
      null
      // it no longer corresponds to a row
    ), ut();
  }
  function it(O = !1) {
    p(d, null), p(u, null), O && p(i, null), ut.now();
  }
  async function Mt() {
    p(
      y,
      !0
      // the distinct-content number now says so on its face
    ), Ti(j), await xt(), ut.now();
  }
  async function Ce() {
    if (!e(d)) return;
    p(A, !0);
    const O = e(d).at === "end" ? void 0 : 0, fe = await Ie(() => Wt.addRule(
      {
        column: e(d).column,
        op: e(d).op,
        value: e(d).value,
        decision: e(d).decision ?? "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      },
      O
    ));
    p(A, !1), fe && (p(d, null), p(u, null), await Mt());
  }
  async function ft() {
    const O = e(rt);
    if (!O.length) {
      pt();
      return;
    }
    p(A, !0);
    for (const fe of O)
      if (!await Ie(() => Wt.addRule({
        column: fe.column,
        op: fe.op,
        value: fe.value,
        decision: "exclude",
        note: `screen ${e(me).id} ${e(me).title}`
      }))) break;
    p(A, !1), pt(), p(d, null), p(u, null), await Mt();
  }
  async function Ft(O) {
    if (!O || Ui(e(ht), O)) return;
    p(A, !0);
    const fe = await Ie(() => Wt.addRule({
      column: "dir_under",
      op: "=",
      value: O,
      decision: "exclude",
      note: `screen ${e(me).id} ${e(me).title}`
    }));
    p(A, !1), fe && await Mt();
  }
  const Rt = (O) => Ft(Bd(O.p ?? "")), kt = (O) => Ft(O.key);
  async function Gt(O) {
    p(A, !0), await Ie(() => Wt.deleteRule(O.id)), p(A, !1), await Mt();
  }
  async function nn(O, fe) {
    p(A, !0), await Ie(() => Wt.moveRule(O.id, fe)), p(A, !1), await Mt();
  }
  async function ye() {
    await Ie(async () => {
      p(G, await Wt.facets(), !0);
    });
  }
  async function Se(O, fe) {
    const ze = await Ie(() => Wt.override(O.s, fe));
    return ze ? (p(y, !0), ut(), ze.decision) : O.o ?? null;
  }
  let Ze = /* @__PURE__ */ Z(null);
  const De = /* @__PURE__ */ q(() => !!e(Ze)?.asks);
  Tt(() => {
    if (e(De)) return qs(() => Et.notNow());
  });
  const Xe = 15e3;
  let ot = !1;
  const Pt = r.current && matchMedia("(pointer: coarse) and (hover: none)").matches, Et = _n && !tr && dw() && (Pt || navigator.serviceWorker.controller) ? fw({
    onState: (O) => p(Ze, O, !0),
    onSaid: Vt,
    views: Nt
  }) : null;
  function Nt() {
    const O = Wl(e(se)), fe = (ze) => ({
      sort: ze,
      ...e(G)?.mix?.sorts.includes(ze) && { mix: Fc(jc(e(Q), e(G).mix.groups)) }
    });
    return [
      () => oi("/api/facets"),
      ...[
        { ...fe("newest"), ...O },
        { ...fe("oldest"), ...O },
        { ...fe("best"), ...O },
        ...e(se).on ? [fe("newest")] : []
      ].map((ze) => (lt) => oi("/api/photos", on(ze, lt)))
    ];
  }
  function Vt({ signedOut: O, released: fe, changed: ze }) {
    O ? location.replace("/login") : fe && performance.now() < Xe && !e(K) && !e(we) && !e(Be) && !e(ee) && !window.scrollY ? location.reload() : ze && (ot = !0, zt());
  }
  async function zt() {
    !ot || e(K) || (ot = !1, e(ee) && e(Y)?.refresh(), e(Te)?.refresh(), p(G, await Wt.facets().catch(() => null) ?? e(G), !0));
  }
  Tt(() => {
    e(K) || bn(zt);
  });
  let _t = !1;
  Tt(() => {
    _t || !Et || !e(G) || e(I).total === null || (_t = !0, Et.start(Pt).catch(() => {
    }));
  });
  async function Bt() {
    if (tr) return location.assign("/accounts");
    const O = !!Et?.halt();
    await Ie(() => Wt.signOut(O)) === null && Et?.resume();
  }
  const on = (O, fe) => ({ limit: fe ? 1e3 : 200, ...O, ...fe || {} });
  async function Mn(O) {
    if (e(o) !== "grid") return Wt.page(e(d), O);
    const fe = e(He), ze = await qe(Wt.photos(on(e($e), O)));
    return e(te).length && fe === e(He) && p(te, B_(e(te), ze.photos.map(Ss)), !0), ze;
  }
  const fn = (O) => O.m ?? [{ id: O.id, s: O.s, w: O.w, h: O.h }];
  function Bn(O, fe, ze, lt = !1) {
    if (e(o) === "grid") {
      if (e(Be) && !e(ee)) {
        if (lt && e(pe) !== null) {
          const It = e(Y)?.itemsBetween(e(pe), ze) ?? [];
          p(te, Fl(e(te), It.map(Ss), !Ut(O)), !0);
        } else
          p(te, eu(e(te), Ss(O)), !0);
        p(pe, ze, !0);
        return;
      }
      Tn(O, fe, ze);
      return;
    }
    Ie(() => Wt.revealOrigin(O.id));
  }
  function Tn(O, fe, ze) {
    p(
      K,
      {
        name: O.k ?? null,
        frames: fn(O),
        cover: O.id,
        origin: fe && ay(fe),
        prints: fe ? ry(fe) : /* @__PURE__ */ new Map(),
        at: ze,
        // sha256s taken out while it has been open, so a reset can bring them back.
        taken: [],
        // Whether the overlay is already up, so nothing has to arrive.
        still: !1
      },
      !0
    );
  }
  const Ut = (O) => e(te).some((fe) => fe.key === il(O));
  function gn(O, fe) {
    ue = {
      from: e(te),
      adding: O === null || !Ut(O)
    }, fe !== null && p(pe, fe, !0);
  }
  function $t(O) {
    p(te, Fl(ue.from, O.map(Ss), ue.adding), !0);
  }
  function an() {
    ue = null;
  }
  function Jt() {
    p(te, [], !0), p(pe, null);
  }
  function Vn() {
    const O = e(te);
    Jt(), !(O.length < 2) && ct("Selection cleared", {
      undo: () => {
        p(Be, !0), p(te, O, !0);
      }
    });
  }
  function ua(O, fe) {
    p(Be, !0), p(te, eu(e(te), Ss(O)), !0), p(pe, fe, !0);
  }
  async function mn(O, fe = !1) {
    const ze = e(He), { from: lt, items: It } = await e(Y)?.dayAround(O) ?? { from: O, items: [] };
    !It.length || ze !== e(He) || (p(Be, !0), p(te, Fl(e(te), It.map(Ss), fe || !It.every(Ut)), !0), p(pe, lt, !0));
  }
  function da(O, fe) {
    e(Be) ? mn(fe) : O && Ot({ day: O }, fe);
  }
  const or = /* @__PURE__ */ q(() => e(K) !== null && Yl(e(K).at, -1, e(ce).count, e(ce).exhausted) !== null), Xn = /* @__PURE__ */ q(() => e(K) !== null && Yl(e(K).at, 1, e(ce).count, e(ce).exhausted) !== null), Ue = 120;
  let fa = !1, Mr = 0;
  async function Hr(O, fe = !1) {
    const ze = performance.now();
    if (!e(K) || fa || fe && ze - Mr < Ue) return;
    const lt = Yl(e(K).at, O, e(ce).count, e(ce).exhausted);
    if (lt !== null) {
      Mr = ze, fa = !0;
      try {
        const It = await e(Te)?.walkTo(lt);
        if (!It || !e(K)) return;
        Tn(It.item, It.tile, lt), e(K).still = !0;
      } finally {
        fa = !1;
      }
    }
  }
  Tt(() => {
    const O = e(K)?.at;
    if (O === void 0 || _n && !e(K).still) return;
    const fe = setTimeout(
      () => {
        for (const ze of [O + 1, O - 1]) {
          const lt = ze >= 0 && ze < e(ce).count ? e(Te)?.tileAt(ze)?.item : null;
          lt && !(_n && lt.m) && (new Image().src = tl(lt.s));
        }
      },
      200
    );
    return () => clearTimeout(fe);
  });
  async function qr() {
    const O = e(K)?.at ?? null;
    p(K, null), await Dr(), O !== null && e(Te)?.focusTile(O);
  }
  function ja(O) {
    Ie(() => Wt.revealPhoto(O.id));
  }
  let Ga = /* @__PURE__ */ Z(!1);
  const gs = (O) => xa(() => Wt.fixStack(O));
  async function xa(O) {
    if (e(Ga)) return !1;
    p(Ga, !0);
    try {
      return await Ie(async () => (await O(), !0)) ? (e(
        ee
        // hidden, so it waits until it is shown
      ) && e(Y)?.refresh(), await e(Te)?.refresh(), !0) : !1;
    } finally {
      p(Ga, !1);
    }
  }
  async function Js(O, fe) {
    const { frames: ze, cover: lt, taken: It } = e(K), un = O === "cover" ? Ow(ze, fe) : O === "remove" ? Lw(fe) : Cw(ze, It);
    if (!await gs(un)) return;
    ct(O === "reset" && ze.length === 1 ? "Put back in its stack" : ps[O]);
    const vn = O === "remove" ? ze.filter((sn) => sn.id !== fe.id) : ze, en = O === "cover" ? fe : vn.find((sn) => sn.id === lt) ?? vn[0];
    await Er(en) && (e(K).taken = O === "remove" ? [...It, fe.s] : O === "reset" ? [] : It);
  }
  async function Er(O) {
    if (!e(K)) return !1;
    const fe = O ? await e(Te)?.indexOf(O.id) ?? -1 : -1;
    if (!e(K)) return !1;
    if (fe < 0)
      return p(K, null), !1;
    const { item: ze, tile: lt } = e(Te).tileAt(fe);
    return Tn(ze, lt, fe), e(K).still = !0, !0;
  }
  const ps = {
    cover: "Cover changed",
    remove: "Taken out of the stack",
    reset: "Stack reset"
  }, ms = "out", lr = /* @__PURE__ */ q(() => e(P).kind?.includes(ms) ?? !1);
  async function Ur(O, fe) {
    if (!await xa(() => Wt.takeOut(O, fe))) return !1;
    ct(`${dt(O.length)} ${O.length === 1 ? "photo" : "photos"} ${fe ? "taken out" : "put back"}`, { undo: () => Ur(O, !fe) }), await $();
    const ze = e(G)?.dimensions.find((lt) => lt.name === "kind")?.options ?? [];
    return e(lr) && !ze.some((lt) => lt.value === ms) && be("kind", []), !0;
  }
  async function Wr() {
    await Ur(e(te).flatMap((O) => O.shas), !e(lr)) && Jt();
  }
  async function Tr(O) {
    const { frames: fe, cover: ze } = e(K);
    if (!await Ur([O.s], !e(lr))) return;
    const lt = fe.filter((It) => It.id !== O.id);
    await Er(lt.find((It) => It.id === ze) ?? lt[0]);
  }
  let Sa = /* @__PURE__ */ Z([]), ir = !1;
  const va = /* @__PURE__ */ q(() => Gy(e(te).length ? e(Sa) : [], e(P)));
  Tt(() => {
    e(te), (!_n || ss) && bn(Ar);
  });
  async function Ar() {
    if (ir) return;
    ir = !0;
    let O = null;
    try {
      for (; O !== e(te); )
        O = e(te), p(Sa, O.length ? (await Wt.whoIn(O.flatMap((fe) => fe.shas))).people : []);
    } catch {
      p(Sa, []);
    } finally {
      ir = !1;
    }
  }
  async function Yr({ id: O, name: fe }) {
    const ze = e(te).flatMap((vn) => vn.shas);
    let lt;
    if (!await xa(async () => lt = await Wt.notIn(O, ze))) return;
    Jt(), ct(`${fe} taken off ${dt(lt.photos)} ${lt.photos === 1 ? "photo" : "photos"}`, { undo: () => Kr(O, fe, ze, lt) }), await $();
    const It = e(G)?.dimensions.find((vn) => vn.name === "person")?.options ?? [], un = Vy(e(P), It.map((vn) => vn.value));
    un && be("person", un);
  }
  async function Kr(O, fe, ze, lt) {
    await xa(() => Wt.undoNotIn(lt.undo)) && (ct(`${fe} put back`), await Ie(async () => {
      let It = !1;
      for (; ; ) {
        const { people: un, matching: vn } = await Wt.whoIn(ze);
        if (!vn || un.find((en) => en.id === O)?.photos >= lt.photos) break;
        It = !0, await new Promise((en) => setTimeout(en, 1e3));
      }
      It && await e(Te)?.refresh();
    }), await $());
  }
  async function ln() {
    const [O] = e(te)[0].ids, { photos: fe } = e(Qe);
    if (!await gs(zw(e(te)))) return;
    Jt(), ct(`Stacked ${dt(fe)} photos`);
    const ze = await e(Y)?.indexOf(O) ?? -1;
    ze >= 0 && e(Y).flash(ze);
  }
  function Ma(O, fe, ze, lt, It) {
    p(we, { item: O, tile: fe, at: ze, x: lt, y: It }, !0);
  }
  function na() {
    const O = e(we)?.at ?? null;
    p(we, null), O !== null && e(Te)?.focusTile(O);
  }
  function Va({ item: O, tile: fe, at: ze }) {
    return [
      {
        label: O.m?.length > 1 ? "Open stack" : "Open",
        run: () => Tn(O, fe, ze)
      },
      ...e(ee) ? [] : [
        {
          label: "Same day",
          run: () => Ot({ photo: O.id }, ze)
        }
      ],
      ..._n ? [] : [{ label: "Show in folder", run: () => ja(O) }],
      ...e(ee) ? [] : [
        {
          label: Ut(O) ? "Deselect" : "Select",
          run: () => ua(O, ze)
        }
      ],
      ...e(Be) && !e(ee) && e(B) && e(J) !== "off" ? [{ label: "Select whole day", run: () => mn(ze, !0) }] : []
    ];
  }
  const oe = (O) => Wt.day({ photo: O, ...e(Ee) }).catch(() => null), Oe = (O) => location.pathname + (O ? `?day=${O}` : "");
  async function We(O, fe) {
    const ze = await Ie(() => Wt.day({ ...O, ...e(Ee) }), fe);
    return ze && !ze.day && ct("That photo has no date, so it is not in any day"), ze?.day ? ze : null;
  }
  let St = null;
  async function Ot(O, fe) {
    const ze = await We(O, () => Ot(O, fe));
    if (!ze || e(ee)) return;
    const lt = O.photo ?? null;
    p(K, null), St = fe, e(
      Y
      // the browser notes how far down the page is, for the way back
    )?.finishZoom(), history.pushState({ photo: lt, entered: !0 }, "", Oe(ze.day)), p(ee, { ...ze, photo: lt }, !0);
  }
  async function Zt(O) {
    const fe = await We({ day: O }, () => Zt(O));
    !fe || !e(ee) || (history.replaceState({ ...history.state, photo: null }, "", Oe(fe.day)), p(ee, { ...fe, photo: null }, !0));
  }
  function dn() {
    if (history.state?.entered) {
      history.back();
      return;
    }
    history.replaceState(null, "", Oe(null)), Jn();
  }
  async function Jn() {
    p(K, null), p(we, null), e(ee) && (p(ee, null), await Dr(), St !== null && e(Y)?.flash(St), St = null);
  }
  async function Fa() {
    const O = new URLSearchParams(location.search).get("day"), fe = O ? await We({ day: O }, Fa) : null;
    if (!fe) {
      Jn();
      return;
    }
    p(K, null), p(we, null), p(ee, { ...fe, photo: history.state?.photo ?? null }, !0);
  }
  kn(Fa), Tt(() => {
    const O = e(ee)?.photo, fe = e(X);
    !O || !fe || bn(async () => {
      const ze = await fe.indexOf(O);
      ze < 0 || e(ee)?.photo !== O || (await fe.walkTo(ze), fe.flash(ze));
    });
  });
  const Gr = (O) => qe(Wt.photos({ limit: 500, ...e(et), ...O || {} }));
  async function ha() {
    const { photos: O } = e(Qe);
    try {
      await navigator.clipboard.writeText(W_(
        {
          stacking: e(se),
          sort: e(F),
          filters: e(P)
        },
        e(te)
      )), ct(`Copied the ${O === 1 ? "id" : "ids"} of ${dt(O)} ${O === 1 ? "photo" : "photos"}`);
    } catch {
      p(
        E,
        {
          text: "Nothing was copied. Click the page, then try again.",
          retries: /* @__PURE__ */ new Set()
        },
        !0
      );
    }
  }
  function xn(O) {
    O.key !== "Escape" || e(o) !== "grid" || e(K) || e(we) || document.querySelector(".popover") || (e(ee) ? dn() : e(te).length ? Vn() : p(Be, !1));
  }
  Tt(() => {
    document.title = e(ee) ? `${_r(e(ee).day)} · Photos` : e(o) === "triage" ? "Triage · Photos" : "Photos";
  });
  var En = _2();
  Ct("popstate", yn, Fa), Ct("keydown", yn, xn, !0);
  var In = Ye(En);
  {
    var cr = (O) => {
      var fe = Zy(), ze = f(fe);
      {
        var lt = (en) => {
          var sn = Xy();
          _(en, sn);
        }, It = (en) => {
          var sn = Jy(), Qn = Ye(sn), wn = f(Qn), Aa = v(Qn, 2);
          N(() => C(wn, e(de).text)), V("click", Aa, Ae), _(en, sn);
        };
        U(ze, (en) => {
          e(de).soon ? en(lt) : en(It, -1);
        });
      }
      var un = v(ze, 2), vn = f(un);
      N(() => C(vn, tr ? "Stop viewing" : "Sign out")), V("click", un, Bt), _(O, fe);
    }, ws = (O) => {
      var fe = aa(), ze = Ye(fe);
      {
        let lt = /* @__PURE__ */ q(() => e(B) ? e(J) : null), It = /* @__PURE__ */ q(() => !_n && e(se).on && e(te).length > 1 ? ln : null), un = /* @__PURE__ */ q(() => ss ? Wr : null), vn = /* @__PURE__ */ q(() => _n ? Bt : null), en = /* @__PURE__ */ q(() => ss ? () => location.assign("/people") : null);
        Qv(ze, () => e(s), (sn, Qn) => {
          Qn(sn, {
            get facets() {
              return e(G);
            },
            get filters() {
              return e(P);
            },
            get sort() {
              return e(F);
            },
            get dates() {
              return e(lt);
            },
            get stacking() {
              return e(se);
            },
            get total() {
              return e(ce).total;
            },
            get tiles() {
              return e(ce).tiles;
            },
            get stacked() {
              return e(ce).stacked;
            },
            get loading() {
              return e(ce).loading;
            },
            get day() {
              return e(ee);
            },
            onday: Zt,
            onleaveday: dn,
            get selecting() {
              return e(Be);
            },
            get selectedTally() {
              return e(Qe);
            },
            onfilter: be,
            onsort: (wn) => p(F, wn, !0),
            get mixes() {
              return e(ne);
            },
            get mix() {
              return e(Q);
            },
            onmix: (wn) => p(Q, j1(wn), !0),
            ondates: (wn) => p(J, Fg(wn), !0),
            onstack: (wn) => p(se, Su(wn), !0),
            get size() {
              return e(he);
            },
            onzoom: (wn) => p(he, Mm(wn), !0),
            onclear: () => p(P, {}, !0),
            onselecting: (wn) => {
              p(Be, wn, !0), wn || Vn();
            },
            oncopy: ha,
            get onstackthese() {
              return e(It);
            },
            get ontakeout() {
              return e(un);
            },
            get seeingOut() {
              return e(lr);
            },
            get who() {
              return e(va);
            },
            onnot: Yr,
            get fixing() {
              return e(Ga);
            },
            ondeselect: Vn,
            ontriage: () => p(o, "triage"),
            get onsignout() {
              return e(vn);
            },
            get onpeople() {
              return e(en);
            },
            get keeping() {
              return e(Ze);
            },
            onkeep: (wn) => Et.keep(wn),
            onlookkeep: () => Et.look(),
            onallow: () => Et.allow(),
            onupdate: () => Et.update()
          });
        });
      }
      _(O, fe);
    };
    U(In, (O) => {
      e(de) ? O(cr) : e(o) === "grid" && O(ws, 1);
    });
  }
  var _s = v(In, 2);
  {
    var bs = (O) => {
      Uo(O, {
        title: "Turn on automatic updates",
        yes: "Continue",
        no: "Not now",
        onyes: () => Et.allow(),
        onno: () => Et.notNow(),
        onaway: () => Et.away(),
        children: (fe, ze) => {
          var lt = Qy();
          _(fe, lt);
        },
        $$slots: { default: !0 }
      });
    };
    U(_s, (O) => {
      e(De) && O(bs);
    });
  }
  var Ea = v(_s, 2);
  {
    var k = (O) => {
      Ky(O, {});
    };
    U(Ea, (O) => {
      a && O(k);
    });
  }
  var R = v(Ea, 2);
  let H;
  var W = f(R);
  {
    var ie = (O) => {
      var fe = l2(), ze = f(fe), lt = v(ze, 4);
      yt(lt, 21, () => Nc, qa, (An, Hn, Xa) => {
        var Sn = $y();
        let ga;
        var Ba = f(Sn), ur = f(Ba), qn = v(Ba, 1, !0);
        N(() => {
          ga = Ke(Sn, 1, "nav svelte-1n46o8q", null, ga, { on: Xa === e(l) }), ve(Sn, "aria-current", Xa === e(l) ? "page" : void 0), C(ur, e(Hn).id), C(qn, e(Hn).title);
        }), V("click", Sn, () => p(l, Xa, !0)), _(An, Sn);
      });
      var It = v(lt, 2);
      {
        var un = (An) => {
          var Hn = e2(), Xa = f(Hn);
          N(() => C(Xa, e(me).picker)), _(An, Hn);
        };
        U(It, (An) => {
          e(me).picker && An(un);
        });
      }
      var vn = v(It, 2);
      {
        var en = (An) => {
          var Hn = o2(), Xa = Ye(Hn);
          {
            var Sn = (qn) => {
              var sa = r2(), oa = f(sa);
              {
                var Ha = (Za) => {
                  var Qa = t2(), la = Ye(Qa), $a = /* @__PURE__ */ q(() => it.bind(null, !0)), Qs = v(la, 2), $s = f(Qs);
                  N(() => C($s, `in ${e(i) ?? ""}`)), V("click", la, function(...eo) {
                    e($a)?.apply(this, eo);
                  }), _(Za, Qa);
                }, Ja = (Za) => {
                  var Qa = a2(), la = Ye(Qa), $a = f(la), Qs = v(la, 2);
                  {
                    var $s = (eo) => {
                      var Sf = n2();
                      _(eo, Sf);
                    };
                    U(Qs, (eo) => {
                      e(c)[0]?.scope === "whole inventory" && eo($s);
                    });
                  }
                  N(() => C($a, e(me).relive)), V("click", la, () => xt(!0)), _(Za, Qa);
                };
                U(oa, (Za) => {
                  e(me).drill && e(i) ? Za(Ha) : Za(Ja, -1);
                });
              }
              _(qn, sa);
            };
            U(Xa, (qn) => {
              (e(me).drill && e(i) || e(me).relive) && qn(Sn);
            });
          }
          var ga = v(Xa, 2);
          {
            var Ba = (qn) => {
              var sa = s2();
              _(qn, sa);
            };
            U(ga, (qn) => {
              e(z) && qn(Ba);
            });
          }
          var ur = v(ga, 2);
          {
            let qn = /* @__PURE__ */ q(() => e(w)?.rules ?? []);
            yy(ur, {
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
                return e(qn);
              },
              get picked() {
                return e(u);
              },
              onpick: je,
              oncheck: nt
            });
          }
          _(An, Hn);
        };
        U(vn, (An) => {
          e(Je) && An(en);
        });
      }
      var sn = v(vn, 2);
      {
        var Qn = (An) => {
          Dy(An, {
            get root() {
              return Ws;
            },
            get version() {
              return e(j);
            },
            get excludedDirs() {
              return e(ht);
            },
            get picked() {
              return e(u);
            },
            get busy() {
              return e(A);
            },
            onload: (Hn) => Ie(() => Wt.tree(Hn)),
            onpick: je,
            onexclude: kt
          });
        };
        U(sn, (An) => {
          e(me).tree && An(Qn);
        });
      }
      var wn = v(sn, 2);
      {
        let An = /* @__PURE__ */ q(() => e(w)?.rules ?? []), Hn = /* @__PURE__ */ q(() => e(w)?.unmatched ?? null);
        F_(wn, {
          get rules() {
            return e(An);
          },
          get unmatched() {
            return e(Hn);
          },
          get busy() {
            return e(A);
          },
          ondelete: Gt,
          onmove: nn
        });
      }
      var Aa = v(wn, 2);
      P_(Aa, { oncomplete: ye }), V("click", ze, () => p(o, "grid")), _(O, fe);
    };
    U(W, (O) => {
      e(o) === "triage" && O(ie);
    });
  }
  var _e = v(W, 2), Me = f(_e);
  {
    var Ge = (O) => {
      var fe = v2(), ze = Ye(fe), lt = f(ze), It = v(ze, 2), un = f(It), vn = v(It, 2);
      b1(vn, {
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
        onfiles: vt
      });
      var en = v(vn, 2);
      {
        var sn = (Sn) => {
          __(Sn, {});
        };
        U(en, (Sn) => {
          e(me).name === "dimensions" && Sn(sn);
        });
      }
      var Qn = v(en, 2);
      {
        var wn = (Sn) => {
          var ga = i2(), Ba = f(ga), ur = f(Ba), qn = v(Ba, 2), sa = f(qn);
          {
            var oa = (la) => {
              var $a = hn("Already excluded.");
              _(la, $a);
            }, Ha = (la) => {
              var $a = hn();
              N(
                (Qs, $s) => C($a, `Saves ${Qs ?? ""} exclude ${e(rt).length === 1 ? "rule" : "rules"}. Delete
              a rule to undo it.${$s ?? ""}`),
                [
                  () => dt(e(rt).length),
                  () => e(rt).length < e(g).size ? ` ${dt(e(g).size - e(rt).length)} already excluded.` : ""
                ]
              ), _(la, $a);
            };
            U(sa, (la) => {
              e(rt).length ? la(Ha, -1) : la(oa);
            });
          }
          var Ja = v(qn, 2), Za = f(Ja), Qa = v(Ja, 2);
          N(
            (la, $a) => {
              C(ur, `${la ?? ""} ticked`), Ja.disabled = e(A) || !e(rt).length, C(Za, $a), Qa.disabled = e(A);
            },
            [
              () => dt(e(g).size),
              () => e(A) ? "Saving…" : `Exclude ${dt(e(rt).length)}`
            ]
          ), V("click", Ja, ft), V("click", Qa, pt), _(Sn, ga);
        };
        U(Qn, (Sn) => {
          e(g).size && Sn(wn);
        });
      }
      var Aa = v(Qn, 2);
      {
        let Sn = /* @__PURE__ */ q(() => e(x) === e(d) ? e(w) : null);
        C_(Aa, {
          get candidate() {
            return e(d);
          },
          get screen() {
            return e(me);
          },
          get saving() {
            return e(A);
          },
          get counts() {
            return e(Sn);
          },
          get busy() {
            return e(S);
          },
          onedit: mt,
          onconfirm: Ce,
          onclear: it
        });
      }
      var An = v(Aa, 2);
      {
        var Hn = (Sn) => {
          var ga = c2(), Ba = f(ga), ur = f(Ba);
          {
            var qn = (oa) => {
              var Ha = hn("No kept files match.");
              _(oa, Ha);
            }, sa = (oa) => {
              var Ha = hn();
              N((Ja) => C(Ha, `${Ja ?? ""} files${e(I).loading ? " · loading…" : ""}`), [() => dt(e(I).total ?? e(I).count)]), _(oa, Ha);
            };
            U(ur, (oa) => {
              e(I).exhausted && !e(I).count ? oa(qn) : oa(sa, -1);
            });
          }
          _(Sn, ga);
        }, Xa = (Sn) => {
          var ga = f2(), Ba = f(ga);
          {
            var ur = (sa) => {
              var oa = u2();
              _(sa, oa);
            }, qn = (sa) => {
              var oa = d2(), Ha = Ye(oa), Ja = f(Ha), Za = v(Ha, 2), Qa = f(Za);
              N(() => {
                C(Ja, `${e(me).prompt ?? ""} on the left`), C(Qa, `Its files appear here${e(me).rule === !1 ? "." : ", with what excluding them would do. Nothing is saved until you say so."}`);
              }), _(sa, oa);
            };
            U(Ba, (sa) => {
              e(me).sheet === !1 ? sa(ur) : sa(qn, -1);
            });
          }
          _(Sn, ga);
        };
        U(An, (Sn) => {
          e(Fe) ? Sn(Hn) : Sn(Xa, -1);
        });
      }
      N(() => {
        C(lt, e(me).title), C(un, e(me).blurb);
      }), _(O, fe);
    };
    U(Me, (O) => {
      e(o) === "triage" && O(Ge);
    });
  }
  var st = v(Me, 2);
  {
    var at = (O) => {
      var fe = aa(), ze = Ye(fe);
      wo(ze, () => e(o), (lt) => {
        {
          let It = /* @__PURE__ */ q(() => e(o) === "grid" ? e(ge) : ""), un = /* @__PURE__ */ q(() => e(o) === "grid" ? null : e(w)?.page_paths ?? null), vn = /* @__PURE__ */ q(() => e(o) === "triage"), en = /* @__PURE__ */ q(() => e(o) === "grid" && e(Be)), sn = /* @__PURE__ */ q(() => e(o) === "grid" ? e(wt) : "plain"), Qn = /* @__PURE__ */ q(() => e(o) === "grid" ? e(he) : void 0), wn = /* @__PURE__ */ q(() => !e(ee)), Aa = /* @__PURE__ */ q(() => e(o) === "grid" && e(B) ? e(F) : null), An = /* @__PURE__ */ q(() => e(o) === "grid" ? Ma : null);
          Gn(
            ku(lt, {
              get key() {
                return e(Re);
              },
              get grouped() {
                return e(It);
              },
              fetchPage: Mn,
              get total() {
                return e(un);
              },
              get triage() {
                return e(vn);
              },
              get excludedDirs() {
                return e(ht);
              },
              get selecting() {
                return e(en);
              },
              get selectedKeys() {
                return e(Ne);
              },
              get look() {
                return e(sn);
              },
              get tall() {
                return e(Qn);
              },
              get active() {
                return e(wn);
              },
              get dated() {
                return e(Aa);
              },
              get dates() {
                return e(J);
              },
              onDay: da,
              get onMenu() {
                return e(An);
              },
              onActivate: Bn,
              onOverride: Se,
              onExcludeFolder: Rt,
              onSweepStart: gn,
              onSweepMove: $t,
              onSweepEnd: an,
              onState: (Hn) => p(I, { ...e(I), ...Le(Hn) }, !0)
            }),
            (Hn) => p(Y, Hn, !0),
            () => e(Y)
          );
        }
      }), _(O, fe);
    };
    U(st, (O) => {
      (e(Fe) || e(o) === "grid") && O(at);
    });
  }
  var Lt = v(st, 2);
  {
    var cn = (O) => {
      var fe = w2(), ze = f(fe);
      {
        var lt = (en) => {
          var sn = h2(), Qn = v(Ye(sn), 2);
          V("click", Qn, dn), _(en, sn);
        }, It = (en) => {
          var sn = g2(), Qn = v(Ye(sn), 2);
          V("click", Qn, () => p(P, {}, !0)), _(en, sn);
        }, un = /* @__PURE__ */ q(() => Object.values(e(P)).some((en) => en.length)), vn = (en) => {
          var sn = m2(), Qn = v(Ye(sn), 2);
          {
            var wn = (Aa) => {
              var An = p2();
              V("click", An, () => location.assign("/add")), _(Aa, An);
            };
            U(Qn, (Aa) => {
              _n || Aa(wn);
            });
          }
          _(en, sn);
        };
        U(ze, (en) => {
          e(ee) ? en(lt) : e(un) ? en(It, 1) : en(vn, -1);
        });
      }
      _(O, fe);
    };
    U(Lt, (O) => {
      e(o) === "grid" && e(ce).total === 0 && !e(ce).loading && O(cn);
    });
  }
  var _a = v(Lt, 2);
  {
    var Ta = (O) => {
      {
        let fe = /* @__PURE__ */ q(() => JSON.stringify(e(Ve)));
        Gn(
          ku(O, {
            get key() {
              return e(fe);
            },
            get grouped() {
              return e(ge);
            },
            fetchPage: Gr,
            get look() {
              return e(wt);
            },
            get tall() {
              return e(he);
            },
            onMenu: Ma,
            onActivate: Bn,
            onState: (ze) => p(ke, { ...e(ke), ...Le(ze) }, !0)
          }),
          (ze) => p(X, ze, !0),
          () => e(X)
        );
      }
    };
    U(_a, (O) => {
      e(ee) && O(Ta);
    });
  }
  var rn = v(R, 2);
  {
    var Zn = (O) => {
      {
        let fe = /* @__PURE__ */ q(() => _n ? null : e(K).name), ze = /* @__PURE__ */ q(() => e(ee) ? null : (un) => Ot({ photo: un }, e(K).at)), lt = /* @__PURE__ */ q(() => _n ? null : ja), It = /* @__PURE__ */ q(() => ss ? Tr : null);
        h_(O, {
          get frames() {
            return e(K).frames;
          },
          get cover() {
            return e(K).cover;
          },
          get origin() {
            return e(K).origin;
          },
          get prints() {
            return e(K).prints;
          },
          get name() {
            return e(fe);
          },
          get still() {
            return e(K).still;
          },
          get fixing() {
            return e(Ga);
          },
          onfix: Js,
          caption: oe,
          get onsameday() {
            return e(ze);
          },
          get back() {
            return e(or);
          },
          get forward() {
            return e(Xn);
          },
          onstep: Hr,
          get onreveal() {
            return e(lt);
          },
          get ontakeout() {
            return e(It);
          },
          get seeingOut() {
            return e(lr);
          },
          onclose: qr
        });
      }
    };
    U(rn, (O) => {
      e(K) && O(Zn);
    });
  }
  var Zs = v(rn, 2);
  {
    var Ro = (O) => {
      {
        let fe = /* @__PURE__ */ q(() => Va(e(we)));
        Hi(O, {
          get x() {
            return e(we).x;
          },
          get y() {
            return e(we).y;
          },
          get items() {
            return e(fe);
          },
          onclose: na
        });
      }
    };
    U(Zs, (O) => {
      e(we) && O(Ro);
    });
  }
  var $i = v(Zs, 2);
  let ec;
  var tc = f($i);
  {
    var yf = (O) => {
      {
        let fe = /* @__PURE__ */ q(() => e(E)?.text), ze = /* @__PURE__ */ q(() => e(E)?.retries.size ? { label: "Try again", run: ae } : null);
        Mu(O, {
          error: !0,
          get text() {
            return e(fe);
          },
          get action() {
            return e(ze);
          },
          onclose: () => p(E, null)
        });
      }
    };
    U(tc, (O) => {
      e(E) && O(yf);
    });
  }
  var kf = v(tc, 2);
  {
    var xf = (O) => {
      var fe = aa(), ze = Ye(fe);
      wo(ze, () => e(D), (lt) => {
        {
          let It = /* @__PURE__ */ q(() => e(D)?.text), un = /* @__PURE__ */ q(() => e(D)?.undo ? { label: "Undo", run: e(D).undo } : null);
          Mu(lt, {
            get text() {
              return e(It);
            },
            get action() {
              return e(un);
            },
            onclose: () => p(D, null)
          });
        }
      }), _(O, fe);
    };
    U(kf, (O) => {
      e(D) && O(xf);
    });
  }
  N(() => {
    H = Ke(R, 1, "shell", null, H, { bare: e(o) === "grid" }), ec = Ke($i, 1, "status", null, ec, {
      beside: e(o) === "triage",
      above: e(o) === "grid" && (e(K) || e(Be) && !e(ee))
    });
  }), _(n, En), jt();
}
Ht(["click"]);
const jo = [
  { list: "picked", title: "Taken out by hand", about: "Photos and videos that were in the library and were taken out one by one." },
  { list: "rules", title: "Taken out by a rule", about: "Never in the library: whole folders and file types, mostly caches and icons. Claude can never look at any of them, so they start blurred here too." },
  { list: "marked", title: "Hidden from Claude", about: "Everything Claude can never look at unless it is blurred. Press one to allow it again." }
];
function Eu(n, t, a = null) {
  return a === null ? [n[t].s] : n.slice(Math.min(t, a), Math.max(t, a) + 1).map((r) => r.s);
}
function y2(n, t) {
  return t.every((a) => n.includes(a)) ? n.filter((a) => !t.includes(a)) : [.../* @__PURE__ */ new Set([...n, ...t])];
}
function Tu({ s: n, hidden: t }, { large: a = !1, show: r = !1 } = {}) {
  const s = [a && "large", t && r && "show"].filter(Boolean).join("&");
  return `/o/${n}.webp${s ? `?${s}` : ""}`;
}
function k2(n, t, a) {
  const r = new Set(t);
  return n.map((s) => r.has(s.s) && s.hidden !== a ? { ...s, hidden: a } : s);
}
const x2 = ({ w: n, h: t }) => n && t ? Math.min(2.2, Math.max(0.55, n / t)) : 1, Au = ({ k: n }) => n === "video" ? "Video" : n === "raw_image" ? "RAW" : "";
var S2 = /* @__PURE__ */ M('<span class="svelte-g686va"> </span>'), M2 = /* @__PURE__ */ M('<button class="svelte-g686va"> <!></button>'), E2 = /* @__PURE__ */ M('<button class="svelte-g686va">Select</button>'), T2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press photos to select them, then copy their IDs to ask about them. Shift-press selects everything in between.</p>'), A2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Press a photo to hide it from Claude, and again to allow it. Shift-press does the same to everything in between.</p>'), R2 = /* @__PURE__ */ M('<p class="how svelte-g686va">Hidden photos are uncensored for you until you leave this window. They stay hidden from Claude.</p>'), P2 = /* @__PURE__ */ M('<p class="failed svelte-g686va" role="alert"> </p>'), z2 = /* @__PURE__ */ M('<span class="mark svelte-g686va"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-g686va"><path d="M4 4l16 16M9.9 5.2A10 10 0 0 1 12 5c5 0 8.5 4 9.5 7a12 12 0 0 1-2.7 4M6.3 6.8A12 12 0 0 0 2.5 12c1 3 4.5 7 9.5 7a10 10 0 0 0 4.7-1.2M9.9 9.9a3 3 0 0 0 4.2 4.2"></path></svg> <!></span>'), O2 = /* @__PURE__ */ M('<span class="told svelte-g686va">Hidden from Claude</span>'), L2 = /* @__PURE__ */ M('<img alt="" loading="lazy" decoding="async" draggable="false" class="svelte-g686va"/> <!>', 1), C2 = /* @__PURE__ */ M('<span class="none svelte-g686va"> </span>'), N2 = /* @__PURE__ */ M('<span class="badge svelte-g686va"> </span>'), I2 = /* @__PURE__ */ M("<button><!> <!></button>"), D2 = /* @__PURE__ */ M('<p class="svelte-g686va">Loading…</p>'), j2 = /* @__PURE__ */ M('<p class="svelte-g686va"> </p>'), F2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong>'), B2 = /* @__PURE__ */ M('<strong class="svelte-g686va"> </strong> <button class="go svelte-g686va"> </button> <button class="svelte-g686va">Clear</button>', 1), H2 = /* @__PURE__ */ M('<div class="foot svelte-g686va" role="status"><!></div>'), q2 = /* @__PURE__ */ M('<img class="large svelte-g686va" alt=""/>'), U2 = /* @__PURE__ */ M('<!> <main class="svelte-g686va"><nav aria-label="Which photos" class="svelte-g686va"><!> <div class="tools svelte-g686va"><!> <button class="svelte-g686va"> </button></div></nav> <p class="svelte-g686va"> <!></p> <!> <!> <!> <div class="photos svelte-g686va"></div> <!> <div></div></main> <!> <!> <!>', 1);
function W2(n, t) {
  Dt(t, !0);
  const a = 350;
  let s = /* @__PURE__ */ Z((() => {
    const ge = new URLSearchParams(location.search).get("list");
    return jo.find((xe) => xe.list === ge) ?? jo[0];
  })()), o = /* @__PURE__ */ Z([]), l = /* @__PURE__ */ Z(null), i = /* @__PURE__ */ Z(null), c = /* @__PURE__ */ Z(!1), u = /* @__PURE__ */ Z(""), d = null, g = /* @__PURE__ */ Z(null), h = 0, w = /* @__PURE__ */ Z(
    null
    // the photo the pointer rests on, `{src, x, y}`
  ), x = 0, b = /* @__PURE__ */ Z(!1), m = /* @__PURE__ */ Z(!1), y = /* @__PURE__ */ Z([]), S = /* @__PURE__ */ Z(""), A = /* @__PURE__ */ Z(
    null
    // `{x, y, s}`
  );
  const z = /* @__PURE__ */ q(() => e(m) || e(s).list === "rules");
  async function I(ge = !1) {
    if (ge && (e(c) || !e(l))) return;
    const xe = ge ? h : ++h;
    p(c, !0), p(u, "");
    try {
      const Re = await Wt.out({ list: e(s).list, ...ge ? e(l) : {} });
      if (xe !== h) return;
      p(o, ge ? [...e(o), ...Re.photos] : Re.photos), p(l, Re.next), Re.counts && p(i, Re.counts);
    } catch (Re) {
      xe === h && p(u, Re.message, !0);
    } finally {
      xe === h && p(c, !1);
    }
  }
  function E(ge) {
    history.replaceState(null, "", ge === jo[0] ? "/out" : `/out?list=${ge.list}`), p(s, ge), p(o, []), p(l, null), d = null, p(y, []), P(), scrollTo(0, 0), I();
  }
  async function T(ge, xe) {
    P();
    const Re = ge.shiftKey ? d : null;
    if (e(z)) {
      p(y, y2(e(y), Eu(e(o), xe, Re))), d = xe;
      return;
    }
    const He = Re === null ? !e(o)[xe].hidden : e(o)[Re].hidden, rt = Eu(e(o), xe, Re);
    d = xe;
    try {
      const ht = await Wt.hide(rt, He);
      p(o, k2(e(o), ht.photos, ht.hidden)), p(i, { ...e(i), marked: ht.marked }), p(u, "");
    } catch (ht) {
      p(u, ht.message, !0);
    }
  }
  async function D(ge) {
    try {
      await navigator.clipboard.writeText(ge.join(`
`)), p(S, ge.length === 1 ? "ID copied" : `${dt(ge.length)} IDs copied`, !0), setTimeout(() => p(S, ""), 2e3);
    } catch (xe) {
      p(u, xe.message, !0);
    }
  }
  function j(ge) {
    p(m, ge, !0), p(y, []), d = null;
  }
  function L() {
    p(b, !1), P();
  }
  function G(ge, xe) {
    if (ge.pointerType !== "mouse" || xe.hidden && !e(b) || !xe.th) return;
    const Re = ge.currentTarget.getBoundingClientRect();
    clearTimeout(x), x = setTimeout(
      () => {
        const He = Re.right + 540 < document.documentElement.clientWidth;
        p(w, {
          src: Tu(xe, { large: !0, show: e(b) }),
          x: He ? Re.right + 10 : Math.max(10, Re.left - 530),
          y: Math.max(10, Math.min(Re.top - 80, window.innerHeight - 540))
        });
      },
      a
    );
  }
  function P() {
    clearTimeout(x), p(w, null);
  }
  kn(() => (document.title = "Triaged out", I(), P)), Tt(() => {
    if (e(o), !e(g) || !e(l)) return;
    const ge = new IntersectionObserver(([xe]) => xe.isIntersecting && I(!0), { rootMargin: "1200px" });
    return ge.observe(e(g)), () => ge.disconnect();
  });
  var F = U2();
  Ct("scroll", yn, P), Ct("blur", yn, L), Ct("visibilitychange", ad, () => document.hidden && L());
  var B = Ye(F);
  To(B, { title: "Triaged out" });
  var Q = v(B, 2), ne = f(Q), J = f(ne);
  yt(J, 17, () => jo, (ge) => ge.list, (ge, xe) => {
    var Re = M2(), He = f(Re), rt = v(He);
    {
      var ht = (At) => {
        var le = S2(), ae = f(le);
        N((Ae) => C(ae, Ae), [() => dt(e(i)[e(xe).list])]), _(At, le);
      };
      U(rt, (At) => {
        e(i) && At(ht);
      });
    }
    N(() => {
      ve(Re, "aria-pressed", e(xe) === e(s)), C(He, e(xe).title);
    }), V("click", Re, () => E(e(xe))), _(ge, Re);
  });
  var se = v(J, 2), he = f(se);
  {
    var K = (ge) => {
      var xe = E2();
      N(() => ve(xe, "aria-pressed", e(m))), V("click", xe, () => j(!e(m))), _(ge, xe);
    };
    U(he, (ge) => {
      e(s).list !== "rules" && ge(K);
    });
  }
  var Y = v(he, 2), ee = f(Y), X = v(ne, 2), ke = f(X), Te = v(ke);
  {
    var ce = (ge) => {
      var xe = hn();
      N((Re) => C(xe, `Another ${Re ?? ""} have no preview to show.`), [() => dt(e(i).no_preview)]), _(ge, xe);
    };
    U(Te, (ge) => {
      e(s).list === "rules" && e(i)?.no_preview && ge(ce);
    });
  }
  var de = v(X, 2);
  {
    var we = (ge) => {
      var xe = T2();
      _(ge, xe);
    }, Be = (ge) => {
      var xe = A2();
      _(ge, xe);
    };
    U(de, (ge) => {
      e(z) ? ge(we) : e(s).list === "picked" && ge(Be, 1);
    });
  }
  var te = v(de, 2);
  {
    var pe = (ge) => {
      var xe = R2();
      _(ge, xe);
    };
    U(te, (ge) => {
      e(b) && ge(pe);
    });
  }
  var ue = v(te, 2);
  {
    var me = (ge) => {
      var xe = P2(), Re = f(xe);
      N(() => C(Re, `That did not work: ${e(u) ?? ""}`)), _(ge, xe);
    };
    U(ue, (ge) => {
      e(u) && ge(me);
    });
  }
  var Je = v(ue, 2);
  yt(Je, 23, () => e(o), (ge) => ge.s, (ge, xe, Re) => {
    var He = I2();
    let rt, ht;
    var At = f(He);
    {
      var le = (qe) => {
        var Le = z2(), ut = v(f(Le), 2);
        {
          var vt = (xt) => {
            var gt = hn("Hidden from Claude");
            _(xt, gt);
          };
          U(ut, (xt) => {
            e(s).list !== "rules" && xt(vt);
          });
        }
        _(qe, Le);
      }, ae = (qe) => {
        var Le = L2(), ut = Ye(Le), vt = v(ut, 2);
        {
          var xt = (gt) => {
            var $ = O2();
            _(gt, $);
          };
          U(vt, (gt) => {
            e(xe).hidden && e(s).list !== "rules" && gt(xt);
          });
        }
        N((gt) => ve(ut, "src", gt), [() => Tu(e(xe), { show: e(b) })]), _(qe, Le);
      }, Ae = (qe) => {
        var Le = C2(), ut = f(Le);
        N(() => C(ut, e(xe).name ?? "No preview")), _(qe, Le);
      };
      U(At, (qe) => {
        e(xe).hidden && !e(b) ? qe(le) : e(xe).th ? qe(ae, 1) : qe(Ae, -1);
      });
    }
    var Ie = v(At, 2);
    {
      var ct = (qe) => {
        var Le = N2(), ut = f(Le);
        N((vt) => C(ut, vt), [() => Au(e(xe))]), _(qe, Le);
      }, bt = /* @__PURE__ */ q(() => Au(e(xe)));
      U(Ie, (qe) => {
        e(bt) && qe(ct);
      });
    }
    N(
      (qe, Le, ut) => {
        rt = Ke(He, 1, "photo svelte-g686va", null, rt, qe), ve(He, "aria-pressed", Le), ve(He, "aria-label", `${e(xe).name ?? "Unnamed" ?? ""}${e(xe).hidden ? ", hidden from Claude" : ""}`), ve(He, "title", e(xe).name), ht = Xt(He, "", ht, ut);
      },
      [
        () => ({
          hidden: e(xe).hidden,
          selected: e(y).includes(e(xe).s)
        }),
        () => e(z) ? e(y).includes(e(xe).s) : e(xe).hidden,
        () => ({
          "--shape": x2(e(xe)),
          "background-image": e(xe).hidden && !e(b) && e(xe).th ? `url(${qi(e(xe).th)})` : null
        })
      ]
    ), V("click", He, (qe) => T(qe, e(Re))), Ct("pointerenter", He, (qe) => G(qe, e(xe))), Ct("pointerleave", He, P), V("contextmenu", He, (qe) => {
      qe.preventDefault(), P(), p(A, { x: qe.clientX, y: qe.clientY, s: e(xe).s });
    }), _(ge, He);
  });
  var tt = v(Je, 2);
  {
    var Fe = (ge) => {
      var xe = D2();
      _(ge, xe);
    }, Pe = (ge) => {
      var xe = j2(), Re = f(xe);
      N(() => C(Re, e(s).list === "marked" ? "Nothing is hidden from Claude yet." : "Nothing here.")), _(ge, xe);
    };
    U(tt, (ge) => {
      e(c) ? ge(Fe) : !e(o).length && !e(u) && ge(Pe, 1);
    });
  }
  var $e = v(tt, 2);
  Gn($e, (ge) => p(g, ge), () => e(g));
  var Ee = v(Q, 2);
  {
    var Ve = (ge) => {
      var xe = aa(), Re = Ye(xe);
      wo(Re, () => e(A), (He) => {
        {
          let rt = /* @__PURE__ */ q(() => [
            {
              label: "Copy ID",
              run: /* @__PURE__ */ ((ht) => () => D([ht]))(e(A).s)
            }
          ]);
          Hi(He, {
            get x() {
              return e(A).x;
            },
            get y() {
              return e(A).y;
            },
            get items() {
              return e(rt);
            },
            onclose: () => p(A, null)
          });
        }
      }), _(ge, xe);
    };
    U(Ee, (ge) => {
      e(A) && ge(Ve);
    });
  }
  var et = v(Ee, 2);
  {
    var wt = (ge) => {
      var xe = H2(), Re = f(xe);
      {
        var He = (ht) => {
          var At = F2(), le = f(At);
          N(() => C(le, e(S))), _(ht, At);
        }, rt = (ht) => {
          var At = B2(), le = Ye(At), ae = f(le), Ae = v(le, 2), Ie = f(Ae), ct = v(Ae, 2);
          N(
            (bt) => {
              C(ae, `${bt ?? ""} selected`), C(Ie, `Copy ${e(y).length === 1 ? "ID" : "IDs"}`);
            },
            [() => dt(e(y).length)]
          ), V("click", Ae, () => D(e(y))), V("click", ct, () => p(y, [])), _(ht, At);
        };
        U(Re, (ht) => {
          e(S) ? ht(He) : ht(rt, -1);
        });
      }
      _(ge, xe);
    };
    U(et, (ge) => {
      (e(y).length || e(S)) && ge(wt);
    });
  }
  var Ne = v(et, 2);
  {
    var Qe = (ge) => {
      var xe = q2();
      let Re;
      N(() => {
        ve(xe, "src", e(w).src), Re = Xt(xe, "", Re, {
          left: `${e(w).x ?? ""}px`,
          top: `${e(w).y ?? ""}px`
        });
      }), _(ge, xe);
    };
    U(Ne, (ge) => {
      e(w) && ge(Qe);
    });
  }
  N(() => {
    ve(Y, "aria-pressed", e(b)), C(ee, e(b) ? "Blur hidden photos" : "Show hidden photos"), C(ke, `${e(s).about ?? ""} `);
  }), V("click", Y, () => e(b) ? L() : p(b, !0)), _(n, F), jt();
}
Ht(["click", "contextmenu"]);
var Y2 = /* @__PURE__ */ M('<button><img alt="" loading="lazy" draggable="false" class="svelte-1v0n1ex"/></button>'), K2 = /* @__PURE__ */ M('<img class="whole svelte-1v0n1ex" alt=""/>'), G2 = /* @__PURE__ */ M("<div></div> <!>", 1);
function bi(n, t) {
  Dt(t, !0);
  let a = re(t, "marked", 19, () => /* @__PURE__ */ new Set()), r = re(t, "onpress", 3, () => {
  }), s = re(t, "word", 3, "marked"), o = re(t, "good", 3, !1);
  const l = 350;
  let i = /* @__PURE__ */ Z(
    null
    // `{s, x, y}`
  ), c = 0;
  function u(m, y) {
    if (m.pointerType !== "mouse") return;
    const S = m.currentTarget.getBoundingClientRect();
    clearTimeout(c), c = setTimeout(
      () => {
        const A = S.right + 340 < document.documentElement.clientWidth;
        p(
          i,
          {
            s: y.s,
            x: A ? S.right + 10 : S.left - 330,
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
  Tt(() => () => clearTimeout(c));
  var g = G2();
  Ct("scroll", yn, d);
  var h = Ye(g);
  let w;
  yt(h, 23, () => t.faces, (m) => m.id, (m, y, S) => {
    var A = Y2();
    let z;
    var I = f(A);
    N(
      (E, T, D) => {
        ve(A, "aria-pressed", E), ve(A, "aria-label", `Face ${e(S) + 1}${T ?? ""}`), z = Ke(A, 1, "svelte-1v0n1ex", null, z, D), ve(I, "src", `/f/${e(y).id ?? ""}`);
      },
      [
        () => a().has(e(y).id),
        () => a().has(e(y).id) ? `, ${s()}` : "",
        () => ({ marked: a().has(e(y).id) })
      ]
    ), V("click", A, () => r()(e(y))), Ct("pointerenter", A, (E) => u(E, e(y))), Ct("pointerleave", A, d), _(m, A);
  });
  var x = v(h, 2);
  {
    var b = (m) => {
      var y = K2();
      let S;
      N(
        (A) => {
          ve(y, "src", A), S = Xt(y, "", S, {
            left: `${e(i).x ?? ""}px`,
            top: `${e(i).y ?? ""}px`
          });
        },
        [() => Rs(e(i).s)]
      ), _(m, y);
    };
    U(x, (m) => {
      e(i) && m(b);
    });
  }
  N(() => w = Ke(h, 1, "faces svelte-1v0n1ex", null, w, { good: o() })), _(n, g), jt();
}
Ht(["click"]);
var V2 = /* @__PURE__ */ M('<img alt="" loading="lazy" draggable="false" class="svelte-1ud09kg"/>'), X2 = /* @__PURE__ */ M('<div class="all svelte-1ud09kg"><p class="svelte-1ud09kg"> </p> <!></div>'), J2 = /* @__PURE__ */ M('<article class="svelte-1ud09kg"><div class="strip svelte-1ud09kg" aria-hidden="true"></div> <form class="svelte-1ud09kg"><input list="known" maxlength="60" autocomplete="off" spellcheck="false" class="svelte-1ud09kg"/> <button class="go svelte-1ud09kg">Save</button></form> <div class="more svelte-1ud09kg"><span> </span> <button class="plain svelte-1ud09kg"> </button> <button class="plain svelte-1ud09kg"> </button></div> <!></article>');
function Ru(n, t) {
  Dt(t, !0);
  let a = re(t, "busy", 3, !1), r = /* @__PURE__ */ Z(""), s = /* @__PURE__ */ Z(
    null
    // every face of it, once asked for
  ), o = /* @__PURE__ */ Z(qt(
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
    } catch (E) {
      t.onfail(E);
    }
  }
  function i(E) {
    E.preventDefault(), nr(e(r)) && e(o).size < (e(s)?.length ?? 1 / 0) && t.onanswer(dg(e(r), t.group, e(s) ?? [], e(o)));
  }
  var c = J2(), u = f(c);
  yt(u, 20, () => t.group.faces.slice(0, 8), (E) => E, (E, T) => {
    var D = V2();
    N(() => ve(D, "src", `/f/${T ?? ""}`)), _(E, D);
  });
  var d = v(u, 2), g = f(d), h = v(g, 2), w = v(d, 2), x = f(w), b = f(x), m = v(x, 2), y = f(m), S = v(m, 2), A = f(S), z = v(w, 2);
  {
    var I = (E) => {
      var T = X2(), D = f(T), j = f(D), L = v(D, 2);
      bi(L, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(o);
        },
        word: "left out",
        onpress: (G) => p(o, li(e(o), G.id), !0)
      }), N((G) => C(j, G), [
        () => e(o).size ? `${dt(e(o).size)} left out. The rest get the name.` : "Press any that are somebody else, then name the rest."
      ]), _(E, T);
    };
    U(z, (E) => {
      e(s) && E(I);
    });
  }
  N(
    (E, T) => {
      ve(g, "placeholder", t.group.animal ? `Which ${t.group.animal} is this?` : "Who is this?"), ve(g, "aria-label", `Name of this ${t.group.animal ?? "person" ?? ""}, in ${t.group.photos ?? ""} photos`), h.disabled = E, C(b, `${T ?? ""} ${t.group.photos === 1 ? "photo" : "photos"}`), ve(m, "aria-expanded", e(s) !== null), C(y, e(s) ? "Hide them" : "See them all"), S.disabled = a(), C(A, t.group.animal ? "Not a pet I know" : "Not someone I know");
    },
    [
      () => a() || !nr(e(r)),
      () => dt(t.group.photos)
    ]
  ), Ct("submit", d, i), vs(g, () => e(r), (E) => p(r, E)), V("click", m, l), V("click", S, () => t.onanswer({ action: "nobody", grp: t.group.grp })), _(n, c), jt();
}
Ht(["click"]);
var Z2 = /* @__PURE__ */ M('<form class="svelte-16n09hc"><input aria-label="Name" list="known" maxlength="60" autocomplete="off"/> <button>Save</button> <button type="button">Cancel</button></form>'), Q2 = /* @__PURE__ */ M('<h1 class="svelte-16n09hc"> </h1> <button> </button> <button>Rename</button> <button>Remove name</button>', 1), $2 = /* @__PURE__ */ M('<p class="svelte-16n09hc">Loading…</p>'), ek = /* @__PURE__ */ M('<p class="svelte-16n09hc"> </p>'), Pu = /* @__PURE__ */ M('<button class="svelte-16n09hc"> <span class="svelte-16n09hc"> </span></button>'), tk = /* @__PURE__ */ M('<nav aria-label="How sure" class="svelte-16n09hc"><!> <!></nav> <p class="svelte-16n09hc"> </p>', 1), zu = /* @__PURE__ */ M("<button> </button>"), nk = /* @__PURE__ */ M('<section class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), ak = /* @__PURE__ */ M('<section id="rejected" class="svelte-16n09hc"><div class="head svelte-16n09hc"><h2 class="svelte-16n09hc"> </h2> <!></div> <p class="svelte-16n09hc"> </p> <!></section>'), rk = /* @__PURE__ */ M('<form class="foot svelte-16n09hc"><strong> </strong> <button type="button" class="go svelte-16n09hc"> </button> <input placeholder="Or who it is" aria-label="Who they are" list="known" maxlength="60" autocomplete="off" class="svelte-16n09hc"/> <button class="svelte-16n09hc">Save</button> <button type="button" class="svelte-16n09hc">Clear</button></form>'), sk = /* @__PURE__ */ M('<header class="svelte-16n09hc"><!></header> <!> <!> <!> <!>', 1);
function ok(n, t) {
  Dt(t, !0);
  let a = re(t, "busy", 3, !1), r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(
    []
    // what was taken for them and is not
  ), o = /* @__PURE__ */ Z(qt(/* @__PURE__ */ new Set())), l = /* @__PURE__ */ Z(qt(
    /* @__PURE__ */ new Set()
    // of the rejected, those that are them after all
  )), i = /* @__PURE__ */ Z(""), c = /* @__PURE__ */ Z(""), u = /* @__PURE__ */ Z(!1);
  Tt(() => {
    t.version;
    const B = t.person.id;
    let Q = !0;
    return Wt.faces({ person: B }).then(
      (ne) => {
        Q && (p(r, ne.faces), p(s, ne.wrong), p(o, Ac(e(o), e(r)), !0), p(l, Ac(e(l), e(s)), !0));
      },
      (ne) => Q && t.onfail(ne)
    ), () => Q = !1;
  });
  const d = /* @__PURE__ */ q(() => vg(e(r) ?? [])), g = (B) => p(o, li(e(o), B.id), !0);
  async function h(B) {
    await t.onanswer(B) && (p(o, /* @__PURE__ */ new Set(), !0), p(i, ""));
  }
  async function w(B) {
    B.preventDefault();
    const Q = nr(e(c));
    if (!Q || Q === t.person.name) return p(u, !1);
    const ne = t.people.find((J) => J.id !== t.person.id && J.name.toLowerCase() === Q.toLowerCase());
    ne && !confirm(`${ne.name} is already here. Make ${t.person.name} and ${ne.name} one person?`) || await t.onanswer({ action: "rename", person: t.person.id, name: Q }) && p(u, !1);
  }
  function x() {
    confirm(`Remove the name ${t.person.name}? Their photos stay. The faces go back to being unnamed.`) && t.onanswer({ action: "forget", person: t.person.id });
  }
  const b = (B) => t.onanswer({ action: "yes", person: t.person.id, faces: B });
  var m = sk(), y = Ye(m), S = f(y);
  {
    var A = (B) => {
      var Q = Z2(), ne = f(Q);
      hl(ne, !0);
      var J = v(ne, 2), se = v(J, 2);
      N(() => J.disabled = a()), Ct("submit", Q, w), vs(ne, () => e(c), (he) => p(c, he)), V("click", se, () => p(u, !1)), _(B, Q);
    }, z = (B) => {
      var Q = Q2(), ne = Ye(Q), J = f(ne), se = v(ne, 2), he = f(se), K = v(se, 2), Y = v(K, 2);
      N(
        (ee) => {
          C(J, t.person.name), C(he, `See ${ee ?? ""} ${t.person.photos === 1 ? "photo" : "photos"}`), Y.disabled = a();
        },
        [() => dt(t.person.photos)]
      ), V("click", se, () => location.assign(`/?person=${t.person.id}`)), V("click", K, () => (p(c, t.person.name, !0), p(u, !0))), V("click", Y, x), _(B, Q);
    };
    U(S, (B) => {
      e(u) ? B(A) : B(z, -1);
    });
  }
  var I = v(y, 2);
  {
    var E = (B) => {
      var Q = $2();
      _(B, Q);
    }, T = (B) => {
      var Q = ek(), ne = f(Q);
      N(() => C(ne, `No faces are ${t.person.name ?? ""}’s any more.`)), _(B, Q);
    }, D = (B) => {
      var Q = tk(), ne = Ye(Q), J = f(ne);
      yt(J, 17, () => e(d), (ee) => ee.level, (ee, X) => {
        var ke = Pu(), Te = f(ke), ce = v(Te), de = f(ce);
        N(
          (we) => {
            C(Te, `${e(X).title ?? ""} `), C(de, we);
          },
          [() => dt(e(X).faces.length)]
        ), V("click", ke, () => document.getElementById(e(X).level)?.scrollIntoView({ behavior: "smooth" })), _(ee, ke);
      });
      var se = v(J, 2);
      {
        var he = (ee) => {
          var X = Pu(), ke = f(X), Te = v(ke), ce = f(Te);
          N(
            (de) => {
              C(ke, `Not ${t.person.name ?? ""} `), C(ce, de);
            },
            [() => dt(e(s).length)]
          ), V("click", X, () => document.getElementById("rejected")?.scrollIntoView({ behavior: "smooth" })), _(ee, X);
        };
        U(se, (ee) => {
          e(s).length && ee(he);
        });
      }
      var K = v(ne, 2), Y = f(K);
      N(() => C(Y, `Press the ones that are not ${t.person.name ?? ""}.`)), _(B, Q);
    };
    U(I, (B) => {
      e(r) === null ? B(E) : e(d).length ? B(D, -1) : B(T, 1);
    });
  }
  var j = v(I, 2);
  yt(j, 17, () => e(d), (B) => B.level, (B, Q) => {
    const ne = /* @__PURE__ */ q(() => e(Q).faces.filter((ce) => !e(o).has(ce.id)).map((ce) => ce.id));
    var J = nk(), se = f(J), he = f(se), K = f(he), Y = v(he, 2);
    {
      var ee = (ce) => {
        var de = zu(), we = f(de);
        N(() => {
          de.disabled = a() || !e(ne).length, C(we, e(ne).length < e(Q).faces.length ? "The unmarked ones are right" : "These are all right");
        }), V("click", de, () => b(e(ne))), _(ce, de);
      };
      U(Y, (ce) => {
        e(Q).level !== "said" && ce(ee);
      });
    }
    var X = v(se, 2), ke = f(X), Te = v(X, 2);
    bi(Te, {
      get faces() {
        return e(Q).faces;
      },
      get marked() {
        return e(o);
      },
      word: "not them",
      onpress: g
    }), N(() => {
      ve(J, "id", e(Q).level), C(K, e(Q).title), C(ke, e(Q).about);
    }), _(B, J);
  });
  var L = v(j, 2);
  {
    var G = (B) => {
      var Q = ak(), ne = f(Q), J = f(ne), se = f(J), he = v(J, 2);
      {
        var K = (ke) => {
          var Te = zu(), ce = f(Te);
          N(
            (de) => {
              Te.disabled = a(), C(ce, `${de ?? ""} ${t.person.name ?? ""}`);
            },
            [
              () => e(l).size === 1 ? "This one is" : `These ${dt(e(l).size)} are`
            ]
          ), V("click", Te, () => b([...e(l)])), _(ke, Te);
        };
        U(he, (ke) => {
          e(l).size && ke(K);
        });
      }
      var Y = v(ne, 2), ee = f(Y), X = v(Y, 2);
      bi(X, {
        get faces() {
          return e(s);
        },
        get marked() {
          return e(l);
        },
        word: "them after all",
        good: !0,
        onpress: (ke) => p(l, li(e(l), ke.id), !0)
      }), N(() => {
        C(se, `Not ${t.person.name ?? ""}`), C(ee, `Taken for ${t.person.name ?? ""} until you said otherwise. Press any that are ${t.person.name ?? ""} after all.`);
      }), _(B, Q);
    };
    U(L, (B) => {
      e(s).length && B(G);
    });
  }
  var P = v(L, 2);
  {
    var F = (B) => {
      var Q = rk(), ne = f(Q), J = f(ne), se = v(ne, 2), he = f(se), K = v(se, 2), Y = v(K, 2), ee = v(Y, 2);
      N(
        (X, ke) => {
          C(J, X), se.disabled = a(), C(he, `Not ${t.person.name ?? ""}`), Y.disabled = ke;
        },
        [
          () => dt(e(o).size),
          () => a() || !nr(e(i))
        ]
      ), Ct("submit", Q, (X) => {
        X.preventDefault(), nr(e(i)) && h({
          action: "name",
          name: nr(e(i)),
          faces: [...e(o)]
        });
      }), V("click", se, () => h({
        action: "not",
        person: t.person.id,
        faces: [...e(o)]
      })), vs(K, () => e(i), (X) => p(i, X)), V("click", ee, () => p(o, /* @__PURE__ */ new Set(), !0)), _(B, Q);
    };
    U(P, (B) => {
      e(o).size && B(F);
    });
  }
  _(n, m), jt();
}
Ht(["click"]);
var lk = /* @__PURE__ */ M("<option></option>"), ik = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert"> </p>'), ck = /* @__PURE__ */ M('<p class="failed svelte-1rro77u" role="alert">Matching the other faces failed. The names you gave are kept.</p>'), uk = /* @__PURE__ */ M('<p class="svelte-1rro77u">Loading…</p>'), dk = /* @__PURE__ */ M('<p class="svelte-1rro77u">The faces are not here yet. The next backup of the library brings them.</p>'), fk = /* @__PURE__ */ M('<p class="svelte-1rro77u">No faces have been looked for yet. Close the library, then run</p> <p class="svelte-1rro77u"><code>python -m photolib.faces</code></p>', 1), vk = /* @__PURE__ */ M('<button class="back svelte-1rro77u"><svg viewBox="0 0 24 24" aria-hidden="true" class="svelte-1rro77u"><path d="M14.5 5 7.5 12l7 7"></path></svg>Everyone</button> <!>', 1), hk = /* @__PURE__ */ M('<img alt="" draggable="false" class="svelte-1rro77u"/>'), gk = /* @__PURE__ */ M('<span class="blank svelte-1rro77u"></span>'), pk = /* @__PURE__ */ M('<span class="unsure svelte-1rro77u"> </span>'), mk = /* @__PURE__ */ M('<button class="svelte-1rro77u"><!> <strong class="svelte-1rro77u"> </strong> <span class="svelte-1rro77u"> </span> <!></button>'), wk = /* @__PURE__ */ M('<section class="named svelte-1rro77u" aria-label="Named"></section>'), _k = /* @__PURE__ */ M('<div class="end svelte-1rro77u"><button> </button></div>'), bk = /* @__PURE__ */ M('<section class="pets svelte-1rro77u"><h1 class="svelte-1rro77u">Pets</h1> <p class="svelte-1rro77u">Animals are harder to tell apart than people, so look these over before naming one.</p> <!> <!></section>'), yk = /* @__PURE__ */ M("<button>Show more</button>"), kk = /* @__PURE__ */ M("<button> </button>"), xk = /* @__PURE__ */ M('<!> <!> <section><h1 class="svelte-1rro77u"> </h1> <p class="svelte-1rro77u"><!> <!></p> <!> <div class="end svelte-1rro77u"><!> <!></div></section>', 1), Sk = /* @__PURE__ */ M('<!> <datalist id="known"></datalist> <main class="svelte-1rro77u"><!> <!> <!></main>', 1);
function Mk(n, t) {
  Dt(t, !0);
  const a = 4;
  let r = /* @__PURE__ */ Z(null), s = /* @__PURE__ */ Z(""), o = /* @__PURE__ */ Z(!1), l = /* @__PURE__ */ Z(0), i = /* @__PURE__ */ Z(qt(Number(new URLSearchParams(location.search).get("who")) || null)), c = /* @__PURE__ */ Z(qt(Tc)), u = /* @__PURE__ */ Z(!1), d = /* @__PURE__ */ Z(!1);
  const g = /* @__PURE__ */ q(() => e(r)?.people.find((J) => J.id === e(i)) ?? null), h = /* @__PURE__ */ q(() => ug(e(r)?.groups ?? [])), w = /* @__PURE__ */ q(() => e(u) ? [...e(h).likely, ...e(h).others] : e(h).likely), x = (J) => p(s, J.message, !0);
  let b = 0;
  async function m() {
    clearTimeout(b);
    try {
      p(r, await Wt.people()), Ti(l);
    } catch (J) {
      x(J);
    }
    e(r)?.matching && (b = setTimeout(m, 1200));
  }
  async function y(J) {
    if (e(o)) return !1;
    p(o, !0), p(s, "");
    try {
      const { person: se } = await Wt.name(J);
      return await m(), J.action === "rename" && S(se, !0), !0;
    } catch (se) {
      return x(se), !1;
    } finally {
      p(o, !1);
    }
  }
  function S(J, se = !1) {
    const he = J ? `/people?who=${J}` : "/people";
    se ? history.replaceState(null, "", he) : history.pushState(null, "", he), p(i, J, !0), scrollTo(0, 0);
  }
  kn(() => {
    m();
    const J = ({ data: se }) => se.signedOut && location.replace("/login");
    return navigator.serviceWorker?.addEventListener("message", J), () => {
      clearTimeout(b), navigator.serviceWorker?.removeEventListener("message", J);
    };
  }), Tt(() => {
    document.title = e(g) ? `${e(g).name} · People` : "People";
  });
  var A = Sk();
  Ct("popstate", yn, () => p(i, Number(new URLSearchParams(location.search).get("who")) || null, !0));
  var z = Ye(A);
  To(z, { title: "People" });
  var I = v(z, 2);
  yt(I, 21, () => e(r)?.people ?? [], (J) => J.id, (J, se) => {
    var he = lk(), K = {};
    N(() => {
      K !== (K = e(se).name) && (he.value = (he.__value = e(se).name) ?? "");
    }), _(J, he);
  });
  var E = v(I, 2), T = f(E);
  {
    var D = (J) => {
      var se = ik(), he = f(se);
      N(() => C(he, `That did not work: ${e(s) ?? ""}`)), _(J, se);
    };
    U(T, (J) => {
      e(s) && J(D);
    });
  }
  var j = v(T, 2);
  {
    var L = (J) => {
      var se = ck();
      _(J, se);
    };
    U(j, (J) => {
      e(r)?.failed && J(L);
    });
  }
  var G = v(j, 2);
  {
    var P = (J) => {
      var se = aa(), he = Ye(se);
      {
        var K = (Y) => {
          var ee = uk();
          _(Y, ee);
        };
        U(he, (Y) => {
          e(s) || Y(K);
        });
      }
      _(J, se);
    }, F = (J) => {
      var se = dk();
      _(J, se);
    }, B = (J) => {
      var se = fk();
      _(J, se);
    }, Q = (J) => {
      var se = vk(), he = Ye(se), K = v(he, 2);
      wo(K, () => e(g).id, (Y) => {
        ok(Y, {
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
          onfail: x
        });
      }), V("click", he, () => S(null)), _(J, se);
    }, ne = (J) => {
      var se = xk(), he = Ye(se);
      {
        var K = (Ee) => {
          var Ve = wk();
          yt(Ve, 21, () => e(r).people, (et) => et.id, (et, wt) => {
            var Ne = mk(), Qe = f(Ne);
            {
              var ge = (ae) => {
                var Ae = hk();
                N(() => ve(Ae, "src", `/f/${e(wt).face ?? ""}`)), _(ae, Ae);
              }, xe = (ae) => {
                var Ae = gk();
                _(ae, Ae);
              };
              U(Qe, (ae) => {
                e(wt).face ? ae(ge) : ae(xe, -1);
              });
            }
            var Re = v(Qe, 2), He = f(Re), rt = v(Re, 2), ht = f(rt), At = v(rt, 2);
            {
              var le = (ae) => {
                var Ae = pk(), Ie = f(Ae);
                N((ct) => C(Ie, `${ct ?? ""} to check`), [() => dt(e(wt).unsure)]), _(ae, Ae);
              };
              U(At, (ae) => {
                e(wt).unsure && ae(le);
              });
            }
            N(
              (ae) => {
                C(He, e(wt).name), C(ht, `${ae ?? ""} ${e(wt).photos === 1 ? "photo" : "photos"}`);
              },
              [() => dt(e(wt).photos)]
            ), V("click", Ne, () => S(e(wt).id)), _(et, Ne);
          }), _(Ee, Ve);
        };
        U(he, (Ee) => {
          e(r).people.length && Ee(K);
        });
      }
      var Y = v(he, 2);
      {
        var ee = (Ee) => {
          var Ve = bk(), et = v(f(Ve), 4);
          yt(et, 17, () => e(h).pets.slice(0, e(d) ? void 0 : a), (Qe) => Qe.grp, (Qe, ge) => {
            Ru(Qe, {
              get group() {
                return e(ge);
              },
              get busy() {
                return e(o);
              },
              onanswer: y,
              onfail: x
            });
          });
          var wt = v(et, 2);
          {
            var Ne = (Qe) => {
              var ge = _k(), xe = f(ge), Re = f(xe);
              N((He) => C(Re, `Show all ${He ?? ""}`), [() => dt(e(h).pets.length)]), V("click", xe, () => p(d, !0)), _(Qe, ge);
            };
            U(wt, (Qe) => {
              e(h).pets.length > a && !e(d) && Qe(Ne);
            });
          }
          _(Ee, Ve);
        };
        U(Y, (Ee) => {
          e(h).pets.length && Ee(ee);
        });
      }
      var X = v(Y, 2), ke = f(X), Te = f(ke), ce = v(ke, 2), de = f(ce);
      {
        var we = (Ee) => {
          var Ve = hn("Finding more photos of the people you named…");
          _(Ee, Ve);
        }, Be = (Ee) => {
          var Ve = hn();
          N((et) => C(Ve, `${et ?? ""} ${e(h).likely.length === 1 ? "person" : "people"} you seem to know. Two groups can be the same person: give both the same name.`), [() => dt(e(h).likely.length)]), _(Ee, Ve);
        }, te = (Ee) => {
          var Ve = hn("Everybody you seem to know has a name.");
          _(Ee, Ve);
        };
        U(de, (Ee) => {
          e(r).matching ? Ee(we) : e(h).likely.length ? Ee(Be, 1) : Ee(te, -1);
        });
      }
      var pe = v(de, 2);
      {
        var ue = (Ee) => {
          var Ve = hn("More photos of whoever you name here are found at home, after the next Apply to grid and backup there.");
          _(Ee, Ve);
        };
        U(pe, (Ee) => {
          _n && Ee(ue);
        });
      }
      var me = v(ce, 2);
      yt(me, 17, () => e(w).slice(0, e(c)), (Ee) => Ee.grp, (Ee, Ve) => {
        Ru(Ee, {
          get group() {
            return e(Ve);
          },
          get busy() {
            return e(o);
          },
          onanswer: y,
          onfail: x
        });
      });
      var Je = v(me, 2), tt = f(Je);
      {
        var Fe = (Ee) => {
          var Ve = yk();
          V("click", Ve, () => p(c, e(c) + Tc)), _(Ee, Ve);
        };
        U(tt, (Ee) => {
          e(w).length > e(c) && Ee(Fe);
        });
      }
      var Pe = v(tt, 2);
      {
        var $e = (Ee) => {
          var Ve = kk(), et = f(Ve);
          N((wt) => C(et, `Include ${wt ?? ""} who look like strangers`), [() => dt(e(h).others.length)]), V("click", Ve, () => p(u, !0)), _(Ee, Ve);
        };
        U(Pe, (Ee) => {
          e(h).others.length && !e(u) && Ee($e);
        });
      }
      N(() => C(Te, e(r).people.length ? "Who else is here" : "Who is here")), _(J, se);
    };
    U(G, (J) => {
      e(r) === null ? J(P) : !e(r).ready && _n ? J(F, 1) : e(r).ready ? e(g) ? J(Q, 3) : J(ne, -1) : J(B, 2);
    });
  }
  _(n, A), jt();
}
Ht(["click"]);
const Ek = 6e4;
async function Tk() {
  return (await fetch("/api/here", { cache: "no-store" }).catch(() => null))?.status === 401;
}
function Ak(n) {
  return new Promise((t) => {
    const { port1: a, port2: r } = new MessageChannel();
    a.onmessage = t, setTimeout(t, 5e3), n.postMessage({ ask: "check" }, [r]);
  });
}
function Rk() {
  async function n() {
    if (document.hidden || !navigator.onLine || !await Tk()) return;
    const t = navigator.serviceWorker?.controller;
    t && await Ak(t), location.replace("/login");
  }
  setInterval(n, Ek), document.addEventListener("visibilitychange", n), window.addEventListener("online", n);
}
Ch();
Li();
document.documentElement.dataset.hosted !== void 0 && Rk();
const Pk = { "/accounts": Pg, "/add": d1, "/people": Mk, "/out": W2 };
Yv(Pk[location.pathname] ?? b2, { target: document.getElementById("app") });
